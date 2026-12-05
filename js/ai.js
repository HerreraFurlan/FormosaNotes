/**
 * =====================================================
 * AppChino — ai.js
 * Integración con Gemini API para análisis de oraciones
 * en el Constructor y Simulación de Examen Personalizable
 * con compresión de contexto en 2 capas (Foco vs. Soporte).
 * Conectado a APP_CONFIG (js/config.js).
 * =====================================================
 */

// Helper to check active language for AI interactions
const isAILangEnglish = () => {
    return (typeof I18N !== 'undefined' && typeof I18N.getLanguage === 'function')
        ? I18N.getLanguage() === 'en'
        : (typeof localStorage !== 'undefined' && localStorage.getItem('appchino_lang') === 'en');
};

const getAILangName = () => {
    const isEn = isAILangEnglish();
    if (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.languages?.available) {
        const code = isEn ? 'en' : 'es';
        return APP_CONFIG.languages.available[code]?.aiLangName || (isEn ? 'English' : 'español');
    }
    return isEn ? 'English' : 'español';
};

const GEMINI_API_KEY_STORAGE = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.apiKeyStorageKey)
    ? APP_CONFIG.ai.apiKeyStorageKey
    : 'appchino_gemini_key';

/**
 * Gets the stored Gemini API Key
 */
const getGeminiApiKey = () => {
    return localStorage.getItem(GEMINI_API_KEY_STORAGE);
};

/**
 * Sets the Gemini API Key
 */
const setGeminiApiKey = (key) => {
    if (key) {
        localStorage.setItem(GEMINI_API_KEY_STORAGE, key);
    } else {
        localStorage.removeItem(GEMINI_API_KEY_STORAGE);
    }
};

let clientCachedModel = null;

const getCandidateModels = () => {
    if (typeof APP_CONFIG !== 'undefined' && Array.isArray(APP_CONFIG.ai?.models) && APP_CONFIG.ai.models.length > 0) {
        return APP_CONFIG.ai.models;
    }
    return [
        'gemini-3.5-flash-lite',
        'gemini-4-neon',
        'gemini-2.5-flash',
        'gemini-2.5-flash-lite',
        'gemini-2.0-flash'
    ];
};

/**
 * Adapts generationConfig.thinkingConfig to the target Gemini model family:
 * - gemini-4-* / gemini-3-*: thinkingLevel (LOW|MEDIUM|HIGH|XHIGH)
 * - gemini-2.5-*: thinkingBudget (integer)
 * - gemini-2.0-* and older: strip thinkingConfig
 */
const adaptBodyForModel = (body, modelName) => {
    const cloned = JSON.parse(JSON.stringify(body || {}));
    if (cloned.generationConfig && cloned.generationConfig.thinkingConfig) {
        const tc = cloned.generationConfig.thinkingConfig;
        const m = String(modelName || '').toLowerCase();
        if (m.startsWith('gemini-4') || m.startsWith('gemini-3')) {
            const lvl = String(tc.thinkingLevel || 'LOW').toUpperCase();
            const validLevels = ['LOW', 'MEDIUM', 'HIGH', 'XHIGH'];
            cloned.generationConfig.thinkingConfig = {
                thinkingLevel: validLevels.includes(lvl) ? lvl : 'LOW'
            };
        } else if (m.startsWith('gemini-2.5')) {
            const budget = typeof tc.thinkingBudget === 'number' ? tc.thinkingBudget : 0;
            cloned.generationConfig.thinkingConfig = { thinkingBudget: budget };
        } else {
            delete cloned.generationConfig.thinkingConfig;
        }
    }
    return cloned;
};

/**
 * Extracts text from a Gemini response and explicitly detects MAX_TOKENS truncation.
 */
const extractGeminiCandidateText = (data) => {
    const first = data?.candidates?.[0];
    if (!first) {
        throw new Error("Respuesta inválida o vacía de Gemini.");
    }
    if (first.finishReason === 'MAX_TOKENS') {
        throw new Error("TRUNCATED_OUTPUT: La respuesta de Gemini alcanzó el límite de tokens.");
    }
    const parts = first.content?.parts || [];
    const text = parts.map(p => p.text || '').filter(Boolean).join('\n').trim();
    if (!text) {
        throw new Error("Respuesta inválida o vacía de Gemini.");
    }
    return text;
};

/**
 * Builds the pedagogical system instruction for Taiwan Traditional Mandarin (TOCFL standard).
 * @param {'es'|'en'} [langCode]
 * @returns {object} Gemini systemInstruction object
 */
const buildTaiwanSystemInstruction = (langCode = isAILangEnglish() ? 'en' : 'es') => {
    const text = langCode === 'en'
        ? `You are a senior professor of Taiwanese Traditional Mandarin (繁體中文 - Taiwan Ministry of Education standard) specialized in the TOCFL proficiency framework.
Pedagogical & Linguistic Rules:
1. ALWAYS write Chinese strictly in Traditional Characters used in Taiwan (e.g., 臺灣/台灣, 裡, 麵, 點, 買, 學, 語, 請問). Never use Simplified Chinese characters.
2. ALWAYS use authentic Taiwanese Mandarin vocabulary, grammar, and phrasing (e.g., 捷運, 計程車, 公車, 機車, 便利商店, 手機, 塊 for currency, 禮拜/星期) rather than Mainland China terms.
3. Provide accurate Hanyu Pinyin with standard tone diacritics (e.g., nǐ hǎo, wǒmen, yí ge / yī gè).
4. Keep all meta-explanations, translations, and feedback in clear, concise English without nested double quotes inside JSON string values.`
        : `Eres un profesor titular de Chino Mandarín Tradicional de Taiwán (繁體中文 - estándar del Ministerio de Educación de Taiwán), especialista en el marco oficial TOCFL.
Reglas Pedagógicas y Lingüísticas:
1. Escribe el chino SIEMPRE en caracteres tradicionales estándar de Taiwán (ej. 臺灣/台灣, 裡, 麵, 點, 買, 學, 語, 請問). Prohibido usar caracteres simplificados.
2. Utiliza SIEMPRE léxico, gramática y modismos propios de Taiwán (ej. 捷運, 計程車, 公車, 機車, 便利商店, 手機, 塊 para moneda, 禮拜/星期) en lugar de términos de China continental.
3. Escribe el Hanyu Pinyin con marcas tonales diacríticas precisas (ej. nǐ hǎo, wǒmen).
4. Redacta todas las explicaciones, traducciones y retroalimentación en español claro y conciso, sin usar comillas dobles anidadas dentro de valores de texto JSON.`;

    return {
        parts: [{ text }]
    };
};

/**
 * Centralized caller for Gemini API.
 * Uses /api/gemini (serverless proxy on Vercel) if available to protect API key,
 * falling back to client-side localStorage key if running locally or standalone.
 * 
 * @param {object} body - Request payload with contents, systemInstruction and generationConfig
 * @param {string} [model] - Target Gemini model name
 * @returns {Promise<string>} The raw text response from the first candidate
 */
const callGeminiAPI = async (body, model) => {
    const candidates = getCandidateModels();
    const localKey = getGeminiApiKey();
    const isLocalFile = window.location.protocol === 'file:';
    const targetModel = clientCachedModel || model || candidates[0];

    // 1. If not running directly from a file:// URL, try the /api/gemini proxy first
    if (!isLocalFile) {
        try {
            const proxyHeaders = { 'Content-Type': 'application/json' };
            if (localKey) {
                proxyHeaders['x-gemini-key'] = localKey;
            }

            const response = await fetch(`/api/gemini?model=${encodeURIComponent(targetModel)}`, {
                method: 'POST',
                headers: proxyHeaders,
                body: JSON.stringify(body)
            });

            if (response.ok) {
                const data = await response.json();
                return extractGeminiCandidateText(data);
            }

            const errData = await response.json().catch(() => ({}));
            const errMsg = typeof errData.error === 'object'
                ? (errData.error.message || JSON.stringify(errData.error))
                : (errData.error || `Error en la API de Gemini: ${response.status}`);

            if (!localKey) {
                throw new Error(errMsg);
            }
            console.warn("Proxy /api/gemini devolvió error, intentando con clave local:", errMsg);
        } catch (err) {
            if (!localKey) {
                throw err;
            }
            console.warn("Fallo en proxy /api/gemini, usando clave local:", err.message);
        }
    }

    // 2. Client-side direct fallback using localKey from localStorage
    if (!localKey) {
        throw new Error(
            isAILangEnglish()
                ? "No Gemini API key configured. Set GEMINI_API_KEY in Vercel or enter your key in Settings."
                : "No hay clave de API configurada. Configura la variable GEMINI_API_KEY en Vercel o ingresa tu clave en Configuración."
        );
    }

    let initialModel = clientCachedModel || targetModel;
    const clientQueue = [initialModel, ...candidates.filter(m => m !== initialModel)];

    for (const currentModel of clientQueue) {
        try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${currentModel}:generateContent?key=${localKey}`;
            const adaptedBody = adaptBodyForModel(body, currentModel);
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(adaptedBody)
            });

            const data = await response.json();
            if (response.ok) {
                const text = extractGeminiCandidateText(data);
                clientCachedModel = currentModel;
                return text;
            }

            const errMsg = data.error?.message || (typeof data.error === 'string' ? data.error : JSON.stringify(data.error || ''));
            const match = errMsg.match(/use\s+models\/([\w\.\-]+)/i);
            if (match && match[1] && !clientQueue.includes(match[1])) {
                clientQueue.splice(clientQueue.indexOf(currentModel) + 1, 0, match[1]);
            }

            const isModelError = response.status === 404 || 
                                 errMsg.toLowerCase().includes('not found') || 
                                 errMsg.toLowerCase().includes('no longer available') ||
                                 errMsg.toLowerCase().includes('update your code');

            if (!isModelError) {
                throw new Error(errMsg);
            }
        } catch (err) {
            if (!err.message.includes('not found') && !err.message.includes('available') && !err.message.includes('update your code')) {
                throw err;
            }
        }
    }

    throw new Error("No se pudo conectar con ningún modelo de Gemini disponible.");
};

/**
 * Strict, lightweight JSON parser for structured Gemini outputs.
 * Strips optional markdown fences and parses directly without brittle regex repair hacks.
 *
 * @param {string} text - Raw output from LLM
 * @returns {object|Array} Parsed JSON value
 */
const safeParseJSON = (text) => {
    if (!text || typeof text !== 'string') {
        throw new Error('Empty or non-string JSON response from Gemini.');
    }

    let clean = text.trim();

    // 1. Strip markdown fences if present
    const fenceMatch = clean.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (fenceMatch) {
        clean = fenceMatch[1].trim();
    } else if (clean.startsWith('```')) {
        clean = clean.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
    }

    // 2. Direct strict JSON.parse
    try {
        return JSON.parse(clean);
    } catch (_) {
        // 3. Extract outermost JSON structure only if wrapped in prose
        const firstBrace = clean.indexOf('{');
        const firstBracket = clean.indexOf('[');
        let startIdx = -1;
        if (firstBrace !== -1 && firstBracket !== -1) {
            startIdx = Math.min(firstBrace, firstBracket);
        } else if (firstBrace !== -1) {
            startIdx = firstBrace;
        } else if (firstBracket !== -1) {
            startIdx = firstBracket;
        }

        const lastBrace = clean.lastIndexOf('}');
        const lastBracket = clean.lastIndexOf(']');
        const endIdx = Math.max(lastBrace, lastBracket);

        if (startIdx !== -1 && endIdx > startIdx) {
            return JSON.parse(clean.substring(startIdx, endIdx + 1));
        }
        throw new Error('Invalid JSON structure returned by Gemini.');
    }
};

const parseSentenceCheckFallback = (rawText, defaultSentence = '') => {
    if (!rawText || typeof rawText !== 'string') return null;
    try {
        const text = rawText.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();

        const correctaMatch = text.match(/"correcta"\s*:\s*(true|false)/i);
        const correcta = correctaMatch ? correctaMatch[1].toLowerCase() === 'true' : false;

        const extractField = (fieldName) => {
            const regex = new RegExp(`"${fieldName}"\\s*:\\s*"([^"\\r\\n]+)"`, 'i');
            const match = text.match(regex);
            if (match) return match[1].trim();
            return '';
        };

        const explicacion = extractField('explicacion');
        const correccion = extractField('correccion');
        const pinyin = extractField('pinyin');
        const traduccion = extractField('traduccion');

        if (explicacion || correccion) {
            return {
                correcta,
                explicacion: explicacion || (correcta ? 'La oración es sintácticamente correcta.' : 'Requiere revisión o ajuste.'),
                correccion: correccion || defaultSentence,
                pinyin: pinyin || '',
                traduccion: traduccion || ''
            };
        }
    } catch (e) {
        console.warn("parseSentenceCheckFallback error:", e);
    }
    return null;
};

/**
 * 1. ANALIZADOR DE ORACIONES (Constructor)
 * Evalúa sintaxis (S + Tiempo + Lugar + V + O), uso de clasificadores, partículas,
 * adverbios (很, 都, 也, 不, 沒) y naturalidad en el mandarín de Taiwán.
 * 
 * @param {string} sentence - The traditional Chinese sentence to check
 * @returns {Promise<Object>} The parsed JSON result
 */
const checkSentenceWithGemini = async (sentence) => {
    const isEn = isAILangEnglish();
    const langName = getAILangName();

    const prompt = isEn
        ? `Evaluate the following sentence constructed by a student of Taiwanese Traditional Mandarin (Level 3 Semantic & Contextual Fallback):
Sentence: "${sentence}"

Evaluation Checklist (Taiwan TOCFL / 詞類表 standard):
1. Canonical SVO Slots: [Topic/Subject] -> [Time] -> [Company (跟)] -> [Location (在)] -> [Modal/Neg (Vaux/Adv)] -> [Verb/State (V/Vs)] -> [Object].
2. State Verbs (Vs / Vst) & Separable Verbs (V-sep 離合詞): Ensure Vs use degree adverbs (很) instead of 是, and V-sep (e.g. 唱歌, 上網, 游泳, 照相) handle inner objects properly.
3. Measure Words (M 量詞) & Aspect/Modal Particles (Ptc 助詞: 了, 過, 的, 得, 嗎, 呢, 吧): Check semantic coherence, Taiwanese usage, and aspect placement.

Rules for response fields:
- "correcta": true if grammatically and semantically natural in Taiwan; false if it needs adjustment.
- "explicacion": Maximum 2 concise pedagogical sentences in English explaining semantic naturalness or the exact rule (Vs, V-sep, M, Ptc, or slot order). Do NOT use double quotes inside the string.
- "correccion": The best natural version in Traditional Chinese (identical to input if already perfect).
- "pinyin": Hanyu Pinyin with tone marks for "correccion".
- "traduccion": Natural English translation of the sentence.`
        : `Evalúa la siguiente oración construida por un estudiante de Mandarín Tradicional de Taiwán (Nivel 3: Validación Semántica y Contextual):
Oración: "${sentence}"

Criterios de evaluación (Estándar oficial TOCFL / 詞類表):
1. Slots Canónicos SVO: [Tópico/Sujeto] -> [Tiempo] -> [Compañía (跟)] -> [Lugar (在)] -> [Modal/Neg (Vaux/Adv)] -> [Verbo/Estado (V/Vs)] -> [Objeto].
2. Verbos de Estado (Vs / Vst) y Verbos Separables (V-sep 離合詞): Verifica que los Vs usen adverbio de grado (很) en vez de 是, y que los V-sep (唱歌, 上網, 游泳, 照相) manejen bien su objeto interno.
3. Clasificadores (M 量詞) y Partículas (Ptc 助詞: 了, 過, 的, 得, 嗎, 呢, 吧): Verifica coherencia semántica, colocación aspectual y naturalidad en Taiwán.

Reglas de los campos de respuesta:
- "correcta": true si es gramatical y semánticamente natural en Taiwán; false si requiere ajuste.
- "explicacion": Máximo 2 oraciones pedagógicas concisas en ${langName} explicando la naturalidad semántica o la regla exacta (Vs, V-sep, M, Ptc u orden de slots). PROHIBIDO usar comillas dobles dentro del texto.
- "correccion": La versión más natural en chino tradicional (igual a la original si ya es perfecta).
- "pinyin": Pinyin con marcas tonales de la versión corregida.
- "traduccion": Traducción natural al ${langName}.`;

    const body = {
        systemInstruction: buildTaiwanSystemInstruction(isEn ? 'en' : 'es'),
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    correcta: { type: "BOOLEAN" },
                    explicacion: { type: "STRING" },
                    correccion: { type: "STRING" },
                    pinyin: { type: "STRING" },
                    traduccion: { type: "STRING" }
                },
                required: ["correcta", "explicacion", "correccion", "pinyin", "traduccion"]
            },
            temperature: (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.temperatures?.sentenceCheck) || 0.1,
            maxOutputTokens: (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.maxTokens?.sentenceCheck) || 1024
        }
    };

    try {
        const candidate = await callGeminiAPI(body);
        let parsed = null;
        try {
            parsed = safeParseJSON(candidate);
        } catch (parseErr) {
            console.warn("safeParseJSON falló, usando extractor directo:", parseErr);
            parsed = parseSentenceCheckFallback(candidate, sentence);
            if (!parsed) throw parseErr;
        }

        if (!parsed || typeof parsed !== 'object') {
            parsed = parseSentenceCheckFallback(candidate, sentence) || {
                correcta: false,
                explicacion: isEn ? 'Could not evaluate the sentence in detail.' : 'No se pudo evaluar detalladamente la oración.',
                correccion: sentence,
                pinyin: '',
                traduccion: ''
            };
        }

        return parsed;
    } catch (error) {
        console.error("Error checking sentence:", error);
        throw error;
    }
};

// =========================================================================
// 2. COMPRESIÓN ULTRA-EFICIENTE DE CONTEXTO PARA EXAMEN (2 CAPAS)
//    - Reduce en ~75% el uso de tokens de entrada
//    - Incluye el 100% del vocabulario y estructuras sin truncar nada
//    - Separa claramente FOCO DE EVALUACIÓN vs. SOPORTE PERMITIDO
// =========================================================================

/**
 * Construye una representación compacta en 2 niveles del vocabulario:
 * - Nivel FOCO: Agrupado por categoría POS (`N: 火車,高鐵 | V: 坐,參觀...`) -> ~40-90 tokens
 * - Nivel SOPORTE: Línea continua de Hanzi separados por espacio -> ~180-250 tokens para todo el diccionario previo
 */
const buildCompactVocabularyContext = (focusWords = [], supportWords = []) => {
    const focusByPos = {};
    const focusSet = new Set();

    focusWords.forEach(w => {
        const hz = (w?.tradicional || '').trim();
        if (!hz) return;
        focusSet.add(hz);
        const pos = w.posSymbol || w.verbSubtype || w.categoria || 'N';
        if (!focusByPos[pos]) focusByPos[pos] = [];
        if (!focusByPos[pos].includes(hz)) {
            focusByPos[pos].push(hz);
        }
    });

    const focusStr = Object.entries(focusByPos)
        .map(([pos, list]) => `${pos}: ${list.join(',')}`)
        .join(' | ');

    const supportHz = [];
    const seenSupport = new Set();
    supportWords.forEach(w => {
        const hz = (w?.tradicional || '').trim();
        if (!hz || focusSet.has(hz) || seenSupport.has(hz)) return;
        seenSupport.add(hz);
        supportHz.push(hz);
    });

    return {
        focusVocabLine: focusStr || '(Sin palabras foco)',
        supportVocabLine: supportHz.length > 0 ? supportHz.join(' ') : '(Ninguno adicional; usa solo el vocabulario foco)'
    };
};

/**
 * Construye una representación compacta en 2 niveles de las estructuras gramaticales
 * OMITIENDO los párrafos largos de `notas` (~4,500 tokens ahorrados):
 * - Nivel FOCO: `[L8] Nombre | Fórmula | 1 Ejemplo corto`
 * - Nivel SOPORTE: `L1: Fórmula 1 ; Fórmula 2`
 */
const buildCompactStructuresContext = (focusStructures = [], supportStructures = []) => {
    const isEn = isAILangEnglish();
    const focusIds = new Set();
    const focusLines = focusStructures.map(s => {
        if (s.id) focusIds.add(s.id);
        const lTag = s.leccion ? `[L${s.leccion}] ` : '';
        const name = (s.nombre || (isEn ? 'Structure' : 'Estructura'))
            .replace(/^[I|V|X]+\.?[A-Z]?\s*·\s*/, '')
            .replace(/"/g, "'")
            .trim();
        const cleanFormula = (s.formula || '').replace(/"/g, "'").trim();
        const firstEx = (s.ejemplo_tradicional || '').split('/')[0].trim();
        return `- ${lTag}${name} => ${isEn ? 'Formula' : 'Fórmula'}: ${cleanFormula}${firstEx ? ` (${isEn ? 'Ex' : 'Ej'}: ${firstEx})` : ''}`;
    });

    const supportByLesson = {};
    supportStructures.forEach(s => {
        if (s.id && focusIds.has(s.id)) return;
        const lKey = s.leccion ? `L${s.leccion}` : 'Base';
        if (!supportByLesson[lKey]) supportByLesson[lKey] = [];
        if (s.formula) {
            const shortFormula = s.formula.split('|')[0].replace(/"/g, "'").trim();
            supportByLesson[lKey].push(shortFormula);
        }
    });

    const supportLines = Object.entries(supportByLesson)
        .map(([lKey, list]) => `${lKey}: ${list.join(' ; ')}`)
        .join('\n');

    return {
        focusStructsBlock: focusLines.length > 0
            ? focusLines.join('\n')
            : (isEn ? '- Basic SVO structures (S + Time + Location + V + O)' : '- Estructuras básicas SVO (S + Tiempo + Lugar + V + O)'),
        supportStructsBlock: supportLines || (isEn ? '(Only focus structures)' : '(Solo estructuras foco)')
    };
};

/**
 * Muestrea vocabulario con diversidad de categorías POS (round-robin)
 * para limitar el presupuesto de tokens de entrada sin perder cobertura gramatical.
 */
const sampleWordsWithPosDiversity = (words = [], maxCount = 35) => {
    const valid = words.filter(w => w && (w.tradicional || '').trim());
    if (valid.length <= maxCount) return valid;

    const buckets = new Map();
    valid.forEach(w => {
        const pos = w.posSymbol || w.verbSubtype || w.categoria || 'N';
        if (!buckets.has(pos)) buckets.set(pos, []);
        buckets.get(pos).push(w);
    });

    // Barajar internamente cada categoría
    buckets.forEach(list => {
        for (let i = list.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [list[i], list[j]] = [list[j], list[i]];
        }
    });

    const sampled = [];
    const seen = new Set();
    const keys = Array.from(buckets.keys());
    let idx = 0;
    while (sampled.length < maxCount) {
        let addedInPass = false;
        for (const k of keys) {
            const list = buckets.get(k);
            if (idx < list.length) {
                const item = list[idx];
                const hz = item.tradicional.trim();
                if (!seen.has(hz)) {
                    seen.add(hz);
                    sampled.push(item);
                    if (sampled.length >= maxCount) break;
                }
                addedInPass = true;
            }
        }
        if (!addedInPass) break;
        idx++;
    }
    return sampled;
};

/**
 * Construye un contexto presupuestado (sampled) para micro-llamadas del examen.
 * Reduce ~65–75% los tokens de entrada frente al volcado completo del diccionario.
 */
const buildSampledExamContext = ({
    focusWords = [],
    supportWords = [],
    focusStructures = [],
    supportStructures = [],
    includeSupportStructures = false
} = {}) => {
    const budget = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.exam?.contextBudget) || {
        maxFocusWords: 35,
        maxSupportWords: 40,
        maxSupportStructures: 12
    };

    const sampledFocus = sampleWordsWithPosDiversity(focusWords, budget.maxFocusWords);
    const sampledSupport = sampleWordsWithPosDiversity(supportWords, budget.maxSupportWords);
    const sampledSupportStructs = includeSupportStructures
        ? supportStructures.slice(0, budget.maxSupportStructures)
        : [];

    const { focusVocabLine, supportVocabLine } = buildCompactVocabularyContext(sampledFocus, sampledSupport);
    const { focusStructsBlock, supportStructsBlock } = buildCompactStructuresContext(focusStructures, sampledSupportStructs);

    return {
        focusVocabLine,
        supportVocabLine,
        focusStructsBlock,
        supportStructsBlock: includeSupportStructures ? supportStructsBlock : ''
    };
};

/**
 * Reglas pedagógicas de dificultad para micro-generadores de examen:
 * - basico: Examen de repaso (directo, literal, distractores claros)
 * - estandar: Examen de clase (estructuras combinadas, errores comunes)
 * - avanzado: Examen TOCFL (natural, inferencia/contraste, distractores plausibles)
 */
const getExamDifficultySpec = (difficulty = 'estandar', isEn = isAILangEnglish()) => {
    const map = isEn
        ? {
            basico: {
                label: 'EASY — Review Exam (direct, clear, literal)',
                sentenceLen: '6–10 Traditional Chinese characters (1 simple direct clause)',
                storyLen: '70–100 Traditional Chinese characters (short linear passage)',
                listeningRule: 'Short direct statements or simple 2-turn dialogues asking about explicit facts.',
                distractorRule: 'Make the 2 wrong options clearly distinct from the right answer.',
                readingRule: 'Ask direct, literal questions about explicit facts stated in the text.'
            },
            estandar: {
                label: 'MEDIUM — Classroom Exam (standard Taiwan course level)',
                sentenceLen: '10–16 Traditional Chinese characters (combining time/place/verb)',
                storyLen: '110–150 Traditional Chinese characters (natural everyday Taiwan story)',
                listeningRule: 'Natural 2–3 turn everyday dialogues testing actions, time, or place.',
                distractorRule: 'Use plausible classroom-level grammar/vocabulary distractors.',
                readingRule: 'Test direct comprehension, sequence, and simple cause/detail.'
            },
            avanzado: {
                label: 'HARD — Official TOCFL Exam (authentic Taiwan proficiency style)',
                sentenceLen: '16–25 Traditional Chinese characters (compound clauses, contrast or nuance)',
                storyLen: '160–220 Traditional Chinese characters (detailed TOCFL-style passage)',
                listeningRule: 'Authentic TOCFL 2–3 turn dialogues with contrast, negation, or plan changes; test speaker intent/conclusion.',
                distractorRule: 'Use subtle TOCFL-style distractors (word order, 了/過/的, measure words, near-synonyms).',
                readingRule: 'Test inference, speaker intent, paraphrased facts, or negation/contrast (TOCFL style).'
            }
        }
        : {
            basico: {
                label: 'FÁCIL — Examen de Repaso (directo, claro y literal)',
                sentenceLen: '6–10 caracteres chinos (1 cláusula simple y directa)',
                storyLen: '70–100 caracteres chinos (relato breve y lineal)',
                listeningRule: 'Enunciados breves o diálogos simples de 2 turnos preguntando un dato explícito.',
                distractorRule: 'Haz los 2 distractores claramente distintos de la respuesta correcta.',
                readingRule: 'Preguntas literales y directas sobre datos explícitos del texto.'
            },
            estandar: {
                label: 'MEDIA — Examen de Clase (nivel oficial de curso en Taiwán)',
                sentenceLen: '10–16 caracteres chinos (combinando tiempo/lugar/verbo)',
                storyLen: '110–150 caracteres chinos (relato cotidiano natural en Taiwán)',
                listeningRule: 'Diálogos cotidianos de 2–3 turnos evaluando acción, tiempo o lugar.',
                distractorRule: 'Usa distractores basados en errores gramaticales o léxicos frecuentes de clase.',
                readingRule: 'Evalúa comprensión directa, secuencia y detalles clave del relato.'
            },
            avanzado: {
                label: 'DIFÍCIL — Examen TOCFL (estilo certificación oficial de Taiwán)',
                sentenceLen: '16–25 caracteres chinos (cláusulas compuestas, contraste o matiz)',
                storyLen: '160–220 caracteres chinos (texto detallado estilo TOCFL)',
                listeningRule: 'Diálogos naturales estilo TOCFL de 2–3 turnos con contraste, negación o cambio de plan; evalúa intención/conclusión.',
                distractorRule: 'Usa distractores sutiles estilo TOCFL (orden de slots, 了/過/的, clasificadores, matices).',
                readingRule: 'Evalúa inferencia, intención, paráfrasis o contraste/negación (estilo TOCFL).'
            }
        };
    return map[difficulty] || map.estandar;
};

/**
 * Helper común para ejecutar una micro-llamada estructurada del examen con 1 reintento limpio.
 */
const runExamMicroCall = async ({ prompt, responseSchema, validate, maxOutputTokens, temperature }) => {
    const isEn = isAILangEnglish();
    const thinkingCfg = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.thinking?.examAreaGen) || {
        thinkingLevel: 'LOW',
        thinkingBudget: 0
    };
    const body = {
        systemInstruction: buildTaiwanSystemInstruction(isEn ? 'en' : 'es'),
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema,
            thinkingConfig: thinkingCfg,
            temperature: temperature ?? ((typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.temperatures?.examGen) || 0.3),
            maxOutputTokens: maxOutputTokens ?? ((typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.maxTokens?.examAreaGen) || 2048)
        }
    };

    let lastError = null;
    for (let attempt = 1; attempt <= 2; attempt++) {
        try {
            const rawText = await callGeminiAPI(body);
            const parsed = safeParseJSON(rawText);
            return validate(parsed);
        } catch (err) {
            lastError = err;
            console.warn(`Micro-llamada de examen falló (intento ${attempt}/2):`, err.message);
            if (attempt < 2) {
                await new Promise(resolve => setTimeout(resolve, 450));
            }
        }
    }
    throw lastError;
};

/**
 * 3A. MICRO-GENERADOR: COMPRENSIÓN AUDITIVA (Fase 0 — TOCFL)
 */
const generateExamListeningArea = async (configPayload = {}) => {
    const {
        focusWords = [],
        supportWords = [],
        focusStructures = [],
        selectedLessons = [8],
        questionCount = 5,
        difficulty = 'estandar'
    } = configPayload;

    const isEn = isAILangEnglish();
    const diffSpec = getExamDifficultySpec(difficulty, isEn);
    const { focusVocabLine, supportVocabLine, focusStructsBlock } = buildSampledExamContext({
        focusWords,
        supportWords,
        focusStructures,
        includeSupportStructures: false
    });

    const prompt = isEn
        ? `Create ${questionCount} Listening Comprehension items in Taiwanese Traditional Chinese (Lessons ${selectedLessons.join(', ')}).
LEVEL: ${diffSpec.label} (${diffSpec.sentenceLen} per turn). 100% Traditional Chinese, NO Pinyin/English.
STYLE: ${diffSpec.listeningRule} ${diffSpec.distractorRule}
Mix mini-dialogues ("tipo": "dialogo", 2-3 turns alternating "female"/"male") and short statements ("tipo": "enunciado", 1 turn).
Each item needs: "pregunta" (concise question in Chinese), "opciones" (exactly 3 Chinese options), and "ans" (integer 0, 1, or 2 = index of the correct option).
Use ONLY these words/patterns:
[FOCUS]: ${focusVocabLine}
[SUPPORT]: ${supportVocabLine}
[STRUCTURES]:
${focusStructsBlock}`
        : `Crea ${questionCount} reactivos de Comprensión Auditiva en Chino Tradicional de Taiwán (Lecciones ${selectedLessons.join(', ')}).
NIVEL: ${diffSpec.label} (${diffSpec.sentenceLen} por turno). 100% caracteres tradicionales, SIN pinyin ni español.
ESTILO: ${diffSpec.listeningRule} ${diffSpec.distractorRule}
Combina mini-diálogos ("tipo": "dialogo", 2-3 turnos alternando "female"/"male") y enunciados cortos ("tipo": "enunciado", 1 turno).
Cada reactivo requiere: "pregunta" (concisa en chino), "opciones" (exactamente 3 opciones en chino) y "ans" (entero 0, 1 o 2 = índice de la opción correcta).
Usa EXCLUSIVAMENTE este vocabulario y estructuras:
[FOCO]: ${focusVocabLine}
[SOPORTE]: ${supportVocabLine}
[ESTRUCTURAS]:
${focusStructsBlock}`;

    const responseSchema = {
        type: "OBJECT",
        properties: {
            items: {
                type: "ARRAY",
                items: {
                    type: "OBJECT",
                    properties: {
                        tipo: { type: "STRING" },
                        turnos: {
                            type: "ARRAY",
                            items: {
                                type: "OBJECT",
                                properties: {
                                    hablante: { type: "STRING" },
                                    genero: { type: "STRING" },
                                    texto: { type: "STRING" }
                                },
                                required: ["hablante", "genero", "texto"]
                            }
                        },
                        pregunta: { type: "STRING" },
                        opciones: { type: "ARRAY", items: { type: "STRING" } },
                        ans: { type: "INTEGER" }
                    },
                    required: ["tipo", "turnos", "pregunta", "opciones", "ans"]
                }
            }
        },
        required: ["items"]
    };

    const maxTokens = questionCount >= 8 ? 3072 : 2048;

    return runExamMicroCall({
        prompt,
        responseSchema,
        maxOutputTokens: maxTokens,
        validate: (parsed) => {
            if (!parsed || !Array.isArray(parsed.items) || parsed.items.length === 0) {
                throw new Error('Listening area returned empty items.');
            }
            const validItems = parsed.items
                .filter(it =>
                    it &&
                    Array.isArray(it.turnos) && it.turnos.length > 0 &&
                    typeof it.pregunta === 'string' && it.pregunta.trim() &&
                    Array.isArray(it.opciones) && it.opciones.length >= 3
                )
                .slice(0, questionCount)
                .map((it, idx) => {
                    const opts = it.opciones.slice(0, 3).map(o => String(o).trim());
                    const ansIdx = Number.isInteger(it.ans) && it.ans >= 0 && it.ans < opts.length ? it.ans : 0;
                    return {
                        id: idx + 1,
                        tipo: it.tipo === 'enunciado' ? 'enunciado' : 'dialogo',
                        turnos: it.turnos.map(t => ({
                            hablante: t.hablante || 'A',
                            genero: t.genero === 'male' ? 'male' : 'female',
                            texto: String(t.texto || '').trim()
                        })).filter(t => t.texto),
                        pregunta: it.pregunta.trim(),
                        opciones: opts,
                        respuesta_correcta: opts[ansIdx]
                    };
                });

            if (validItems.length === 0) {
                throw new Error('Listening items failed structural validation.');
            }
            return validItems;
        }
    });
};

/**
 * 3B. MICRO-GENERADOR: GRAMÁTICA (Fase 4 MCQ + Fase 3 solo como fallback si faltan ejemplos locales)
 */
const generateExamGrammarArea = async (configPayload = {}) => {
    const {
        focusWords = [],
        supportWords = [],
        focusStructures = [],
        supportStructures = [],
        selectedLessons = [8],
        questionCount = 5,
        needPhase3Count = 0,
        difficulty = 'estandar'
    } = configPayload;

    const isEn = isAILangEnglish();
    const diffSpec = getExamDifficultySpec(difficulty, isEn);
    const { focusVocabLine, supportVocabLine, focusStructsBlock, supportStructsBlock } = buildSampledExamContext({
        focusWords,
        supportWords,
        focusStructures,
        supportStructures,
        includeSupportStructures: true
    });

    const p3Instruction = needPhase3Count > 0
        ? (isEn
            ? `\n- "fase3": exactly ${needPhase3Count} fill-in-the-blank sentences (${diffSpec.sentenceLen}) where 1 word from [FOCUS] is replaced by "[ ___ ]" ("oracion", "palabra_faltante").`
            : `\n- "fase3": exactamente ${needPhase3Count} oraciones (${diffSpec.sentenceLen}) donde falta 1 palabra de [FOCO] representada por "[ ___ ]" ("oracion", "palabra_faltante").`)
        : '';

    const prompt = isEn
        ? `Create Grammar exam items in Taiwanese Traditional Chinese (Lessons ${selectedLessons.join(', ')}).
LEVEL: ${diffSpec.label} (${diffSpec.sentenceLen}). 100% Traditional Chinese, NO Pinyin/English.
DISTRACTORS: ${diffSpec.distractorRule}
- "fase4": exactly ${questionCount} sentences with "[ ___ ]" directly testing [FOCUS_STRUCTURES]. Each has "oracion", "opciones" (exactly 3 options; only 1 grammatically valid), and "ans" (integer 0, 1, or 2 = index of the valid option).${p3Instruction}
Use ONLY these words/patterns:
[FOCUS]: ${focusVocabLine}
[SUPPORT]: ${supportVocabLine}
[FOCUS_STRUCTURES]:
${focusStructsBlock}
[SUPPORT_STRUCTURES]:
${supportStructsBlock}`
        : `Crea reactivos de Gramática en Chino Tradicional de Taiwán (Lecciones ${selectedLessons.join(', ')}).
NIVEL: ${diffSpec.label} (${diffSpec.sentenceLen}). 100% caracteres tradicionales, SIN pinyin ni español.
DISTRACTORES: ${diffSpec.distractorRule}
- "fase4": exactamente ${questionCount} oraciones con "[ ___ ]" que evalúen [ESTRUCTURAS_FOCO]. Cada una tiene "oracion", "opciones" (exactamente 3 opciones; solo 1 gramaticalmente válida) y "ans" (entero 0, 1 o 2 = índice de la opción correcta).${p3Instruction}
Usa EXCLUSIVAMENTE este vocabulario y estructuras:
[FOCO]: ${focusVocabLine}
[SOPORTE]: ${supportVocabLine}
[ESTRUCTURAS_FOCO]:
${focusStructsBlock}
[ESTRUCTURAS_SOPORTE]:
${supportStructsBlock}`;

    const properties = {
        fase4: {
            type: "ARRAY",
            items: {
                type: "OBJECT",
                properties: {
                    oracion: { type: "STRING" },
                    opciones: { type: "ARRAY", items: { type: "STRING" } },
                    ans: { type: "INTEGER" }
                },
                required: ["oracion", "opciones", "ans"]
            }
        }
    };
    const required = ["fase4"];

    if (needPhase3Count > 0) {
        properties.fase3 = {
            type: "ARRAY",
            items: {
                type: "OBJECT",
                properties: {
                    oracion: { type: "STRING" },
                    palabra_faltante: { type: "STRING" }
                },
                required: ["oracion", "palabra_faltante"]
            }
        };
        required.push("fase3");
    }

    return runExamMicroCall({
        prompt,
        responseSchema: { type: "OBJECT", properties, required },
        maxOutputTokens: questionCount >= 12 ? 3584 : (questionCount >= 8 ? 2560 : 1792),
        validate: (parsed) => {
            if (!parsed || !Array.isArray(parsed.fase4) || parsed.fase4.length === 0) {
                throw new Error('Grammar area returned empty fase4.');
            }
            const fase4 = parsed.fase4
                .filter(it => it && typeof it.oracion === 'string' && Array.isArray(it.opciones) && it.opciones.length >= 3)
                .slice(0, questionCount)
                .map((it, idx) => {
                    const opts = it.opciones.slice(0, 3).map(o => String(o).trim());
                    const ansIdx = Number.isInteger(it.ans) && it.ans >= 0 && it.ans < opts.length ? it.ans : 0;
                    return {
                        id: idx + 1,
                        oracion: it.oracion.trim(),
                        opciones: opts,
                        opcion_correcta: opts[ansIdx]
                    };
                });

            if (fase4.length === 0) {
                throw new Error('Grammar fase4 failed structural validation.');
            }

            const fase3 = needPhase3Count > 0 && Array.isArray(parsed.fase3)
                ? parsed.fase3
                    .filter(it => it && typeof it.oracion === 'string' && typeof it.palabra_faltante === 'string' && it.palabra_faltante.trim())
                    .slice(0, needPhase3Count)
                    .map((it, idx) => ({
                        id: idx + 1,
                        oracion: it.oracion.trim(),
                        palabra_faltante: it.palabra_faltante.trim()
                    }))
                : [];

            return { fase3, fase4 };
        }
    });
};

/**
 * 3C. MICRO-GENERADOR: REDACCIÓN (Fases 5 y 6)
 */
const generateExamWritingArea = async (configPayload = {}) => {
    const {
        focusWords = [],
        supportWords = [],
        focusStructures = [],
        selectedLessons = [8],
        questionCount = 5,
        difficulty = 'estandar',
        directivesBank = []
    } = configPayload;

    const isEn = isAILangEnglish();
    const diffSpec = getExamDifficultySpec(difficulty, isEn);
    const { focusVocabLine, supportVocabLine, focusStructsBlock } = buildSampledExamContext({
        focusWords,
        supportWords,
        focusStructures,
        includeSupportStructures: false
    });

    const directivesText = directivesBank.map((d, idx) =>
        `#${idx + 1}: 「${String(d.valor || d || '').replace(/"/g, "'")}」`
    ).join('\n');

    const prompt = isEn
        ? `Create Writing exam prompts in Taiwanese Traditional Chinese (Lessons ${selectedLessons.join(', ')}).
LEVEL: ${diffSpec.label} (${diffSpec.sentenceLen}). 100% Traditional Chinese, NO Pinyin/English.
- "fase5": exactly ${questionCount} everyday Taiwan scenarios ("escenario"), a question ("pregunta"), and a concise valid "ejemplo_respuesta".
- "fase6": exactly ${directivesBank.length} guided-writing prompts matching these MANDATORY WORDS IN EXACT ORDER:
${directivesText}
For each word return "pregunta" (a natural question prompting the student to answer in a full sentence using that word) and "ejemplo_respuesta".
Use ONLY these words/patterns:
[FOCUS]: ${focusVocabLine}
[SUPPORT]: ${supportVocabLine}
[STRUCTURES]:
${focusStructsBlock}`
        : `Crea reactivos de Redacción en Chino Tradicional de Taiwán (Lecciones ${selectedLessons.join(', ')}).
NIVEL: ${diffSpec.label} (${diffSpec.sentenceLen}). 100% caracteres tradicionales, SIN pinyin ni español.
- "fase5": exactamente ${questionCount} escenarios cotidianos en Taiwán ("escenario"), una "pregunta" y un "ejemplo_respuesta" conciso.
- "fase6": exactamente ${directivesBank.length} reactivos que correspondan EN ORDEN EXACTO a estas PALABRAS OBLIGATORIAS:
${directivesText}
Para cada palabra devuelve "pregunta" (una pregunta natural que invite a responder en una oración completa usando esa palabra) y "ejemplo_respuesta".
Usa EXCLUSIVAMENTE este vocabulario y estructuras:
[FOCO]: ${focusVocabLine}
[SOPORTE]: ${supportVocabLine}
[ESTRUCTURAS]:
${focusStructsBlock}`;

    const responseSchema = {
        type: "OBJECT",
        properties: {
            fase5: {
                type: "ARRAY",
                items: {
                    type: "OBJECT",
                    properties: {
                        escenario: { type: "STRING" },
                        pregunta: { type: "STRING" },
                        ejemplo_respuesta: { type: "STRING" }
                    },
                    required: ["escenario", "pregunta", "ejemplo_respuesta"]
                }
            },
            fase6: {
                type: "ARRAY",
                items: {
                    type: "OBJECT",
                    properties: {
                        pregunta: { type: "STRING" },
                        ejemplo_respuesta: { type: "STRING" }
                    },
                    required: ["pregunta", "ejemplo_respuesta"]
                }
            }
        },
        required: ["fase5", "fase6"]
    };

    return runExamMicroCall({
        prompt,
        responseSchema,
        maxOutputTokens: questionCount >= 10 ? 3072 : 1792,
        validate: (parsed) => {
            if (!parsed || !Array.isArray(parsed.fase5) || !Array.isArray(parsed.fase6)) {
                throw new Error('Writing area returned incomplete fase5/fase6.');
            }
            const fase5 = parsed.fase5
                .filter(it => it && typeof it.pregunta === 'string' && it.pregunta.trim())
                .slice(0, questionCount)
                .map((it, idx) => ({
                    id: idx + 1,
                    escenario: String(it.escenario || '').trim(),
                    pregunta: it.pregunta.trim(),
                    ejemplo_respuesta: String(it.ejemplo_respuesta || '').trim()
                }));

            const fase6Preguntas = parsed.fase6
                .filter(it => it && typeof it.pregunta === 'string' && it.pregunta.trim())
                .slice(0, directivesBank.length || questionCount)
                .map((it, idx) => ({
                    id: idx + 1,
                    caracter_asignado: directivesBank[idx]?.valor || '',
                    pregunta: it.pregunta.trim(),
                    ejemplo_respuesta: String(it.ejemplo_respuesta || '').trim()
                }));

            if (fase5.length === 0 && fase6Preguntas.length === 0) {
                throw new Error('Writing items failed structural validation.');
            }

            return {
                fase5,
                fase6: {
                    banco_caracteres: directivesBank.map(d => d.valor),
                    preguntas: fase6Preguntas
                }
            };
        }
    });
};

/**
 * 3D. MICRO-GENERADOR: COMPRENSIÓN LECTORA — VERDADERO / FALSO (Fase 7)
 */
const generateExamReadingVFArea = async (configPayload = {}) => {
    const {
        focusWords = [],
        supportWords = [],
        focusStructures = [],
        selectedLessons = [8],
        questionCount = 5,
        difficulty = 'estandar'
    } = configPayload;

    const isEn = isAILangEnglish();
    const diffSpec = getExamDifficultySpec(difficulty, isEn);
    const { focusVocabLine, supportVocabLine, focusStructsBlock } = buildSampledExamContext({
        focusWords,
        supportWords,
        focusStructures,
        includeSupportStructures: false
    });

    const prompt = isEn
        ? `Create a Reading Comprehension (True/False ONLY) exam section in Taiwanese Traditional Chinese (Lessons ${selectedLessons.join(', ')}).
LEVEL: ${diffSpec.label}. 100% Traditional Chinese, NO Pinyin/English, NO textbook character names.
STYLE: ${diffSpec.readingRule}
- "historia": cohesive Taiwan story (${diffSpec.storyLen}) heavily integrating [FOCUS] and [STRUCTURES].
- "vf": exactly ${questionCount} True/False statements about the story ("afirmacion", "es_verdadera"), balanced between true and false.
Use ONLY these words/patterns:
[FOCUS]: ${focusVocabLine}
[SUPPORT]: ${supportVocabLine}
[STRUCTURES]:
${focusStructsBlock}`
        : `Crea una sección de Comprensión Lectora (SOLO Verdadero/Falso) en Chino Tradicional de Taiwán (Lecciones ${selectedLessons.join(', ')}).
NIVEL: ${diffSpec.label}. 100% caracteres tradicionales, SIN pinyin ni español, SIN nombres de libros de texto.
ESTILO: ${diffSpec.readingRule}
- "historia": relato coherente en Taiwán (${diffSpec.storyLen}) integrando [FOCO] y [ESTRUCTURAS].
- "vf": exactamente ${questionCount} afirmaciones Verdadero/Falso sobre la historia ("afirmacion", "es_verdadera"), equilibradas entre verdaderas y falsas.
Usa EXCLUSIVAMENTE este vocabulario y estructuras:
[FOCO]: ${focusVocabLine}
[SOPORTE]: ${supportVocabLine}
[ESTRUCTURAS]:
${focusStructsBlock}`;

    const responseSchema = {
        type: "OBJECT",
        properties: {
            historia: { type: "STRING" },
            vf: {
                type: "ARRAY",
                items: {
                    type: "OBJECT",
                    properties: {
                        afirmacion: { type: "STRING" },
                        es_verdadera: { type: "BOOLEAN" }
                    },
                    required: ["afirmacion", "es_verdadera"]
                }
            }
        },
        required: ["historia", "vf"]
    };

    return runExamMicroCall({
        prompt,
        responseSchema,
        maxOutputTokens: questionCount >= 8 ? 2560 : 1792,
        validate: (parsed) => {
            if (!parsed || typeof parsed.historia !== 'string' || !parsed.historia.trim()) {
                throw new Error('Reading VF area returned empty story.');
            }
            const verdadero_falso = (Array.isArray(parsed.vf) ? parsed.vf : [])
                .filter(it => it && typeof it.afirmacion === 'string' && it.afirmacion.trim())
                .slice(0, questionCount)
                .map((it, idx) => ({
                    id: idx + 1,
                    afirmacion: it.afirmacion.trim(),
                    es_verdadera: Boolean(it.es_verdadera)
                }));

            if (verdadero_falso.length === 0) {
                throw new Error('Reading VF questions failed structural validation.');
            }

            return {
                historia: parsed.historia.trim(),
                verdadero_falso
            };
        }
    });
};

/**
 * 3E. MICRO-GENERADOR: COMPRENSIÓN LECTORA — OPCIÓN MÚLTIPLE (Fase 8, historia nueva)
 */
const generateExamReadingMCQArea = async (configPayload = {}) => {
    const {
        focusWords = [],
        supportWords = [],
        focusStructures = [],
        selectedLessons = [8],
        questionCount = 5,
        difficulty = 'estandar',
        avoidStoryHint = ''
    } = configPayload;

    const isEn = isAILangEnglish();
    const diffSpec = getExamDifficultySpec(difficulty, isEn);
    const { focusVocabLine, supportVocabLine, focusStructsBlock } = buildSampledExamContext({
        focusWords,
        supportWords,
        focusStructures,
        includeSupportStructures: false
    });

    const avoidNote = avoidStoryHint
        ? (isEn
            ? `\nIMPORTANT: Write a COMPLETELY DIFFERENT topic, characters, and plot from this earlier story: 「${avoidStoryHint.slice(0, 40)}」.`
            : `\nIMPORTANTE: Escribe una historia con tema, personajes y trama COMPLETAMENTE DISTINTOS a esta historia previa: 「${avoidStoryHint.slice(0, 40)}」.`)
        : '';

    const prompt = isEn
        ? `Create a Reading Comprehension (Multiple Choice ONLY) exam section in Taiwanese Traditional Chinese (Lessons ${selectedLessons.join(', ')}).
LEVEL: ${diffSpec.label}. 100% Traditional Chinese, NO Pinyin/English, NO textbook character names.
STYLE: ${diffSpec.readingRule} ${diffSpec.distractorRule}${avoidNote}
- "historia": a NEW cohesive Taiwan story (${diffSpec.storyLen}) heavily integrating [FOCUS] and [STRUCTURES].
- "mcq": exactly ${questionCount} multiple-choice questions ("pregunta", "opciones" with exactly 3 options, "ans" integer 0, 1, or 2 = index of correct option).
Use ONLY these words/patterns:
[FOCUS]: ${focusVocabLine}
[SUPPORT]: ${supportVocabLine}
[STRUCTURES]:
${focusStructsBlock}`
        : `Crea una sección de Comprensión Lectora (SOLO Opción Múltiple) en Chino Tradicional de Taiwán (Lecciones ${selectedLessons.join(', ')}).
NIVEL: ${diffSpec.label}. 100% caracteres tradicionales, SIN pinyin ni español, SIN nombres de libros de texto.
ESTILO: ${diffSpec.readingRule} ${diffSpec.distractorRule}${avoidNote}
- "historia": una historia NUEVA y coherente en Taiwán (${diffSpec.storyLen}) integrando [FOCO] y [ESTRUCTURAS].
- "mcq": exactamente ${questionCount} preguntas de opción múltiple ("pregunta", "opciones" con exactamente 3 opciones, "ans" entero 0, 1 o 2 = índice de la opción correcta).
Usa EXCLUSIVAMENTE este vocabulario y estructuras:
[FOCO]: ${focusVocabLine}
[SOPORTE]: ${supportVocabLine}
[ESTRUCTURAS]:
${focusStructsBlock}`;

    const responseSchema = {
        type: "OBJECT",
        properties: {
            historia: { type: "STRING" },
            mcq: {
                type: "ARRAY",
                items: {
                    type: "OBJECT",
                    properties: {
                        pregunta: { type: "STRING" },
                        opciones: { type: "ARRAY", items: { type: "STRING" } },
                        ans: { type: "INTEGER" }
                    },
                    required: ["pregunta", "opciones", "ans"]
                }
            }
        },
        required: ["historia", "mcq"]
    };

    return runExamMicroCall({
        prompt,
        responseSchema,
        maxOutputTokens: questionCount >= 8 ? 2560 : 1792,
        validate: (parsed) => {
            if (!parsed || typeof parsed.historia !== 'string' || !parsed.historia.trim()) {
                throw new Error('Reading MCQ area returned empty story.');
            }
            const opcion_multiple = (Array.isArray(parsed.mcq) ? parsed.mcq : [])
                .filter(it => it && typeof it.pregunta === 'string' && Array.isArray(it.opciones) && it.opciones.length >= 3)
                .slice(0, questionCount)
                .map((it, idx) => {
                    const opts = it.opciones.slice(0, 3).map(o => String(o).trim());
                    const ansIdx = Number.isInteger(it.ans) && it.ans >= 0 && it.ans < opts.length ? it.ans : 0;
                    return {
                        id: idx + 1,
                        pregunta: it.pregunta.trim(),
                        opciones: opts,
                        respuesta_correcta: opts[ansIdx]
                    };
                });

            if (opcion_multiple.length === 0) {
                throw new Error('Reading MCQ questions failed structural validation.');
            }

            return {
                historia: parsed.historia.trim(),
                opcion_multiple
            };
        }
    });
};

/**
 * Dispatcher modular por área ('escucha' | 'gramatica' | 'redaccion' | 'lectura_vf' | 'lectura_mcq').
 */
const generateExamArea = async (areaKey, configPayload) => {
    switch (areaKey) {
        case 'escucha':
            return { fase1: await generateExamListeningArea(configPayload) };
        case 'gramatica':
            return await generateExamGrammarArea(configPayload);
        case 'redaccion':
            return await generateExamWritingArea(configPayload);
        case 'lectura_vf':
            return { fase7: await generateExamReadingVFArea(configPayload) };
        case 'lectura_mcq':
            return { fase8: await generateExamReadingMCQArea(configPayload) };
        default:
            return {};
    }
};

/**
 * Wrapper de compatibilidad retroactiva que ejecuta las áreas activas en paralelo.
 */
const generateExamAIData = async (configPayload = {}) => {
    const areas = configPayload.areas || {};
    const result = {
        fase1: [],
        fase3: [],
        fase4: [],
        fase5: [],
        fase6: { banco_caracteres: (configPayload.directivesBank || []).map(d => d.valor || d), preguntas: [] },
        fase7: { historia: '', verdadero_falso: [] },
        fase8: { historia: '', opcion_multiple: [] }
    };

    const tasks = [];
    if (areas.escucha) tasks.push(generateExamListeningArea(configPayload).then(f1 => { result.fase1 = f1; }));
    if (areas.gramatica) tasks.push(generateExamGrammarArea({ ...configPayload, needPhase3Count: configPayload.needPhase3Count ?? 0 }).then(g => { result.fase3 = g.fase3; result.fase4 = g.fase4; }));
    if (areas.redaccion) tasks.push(generateExamWritingArea(configPayload).then(w => { result.fase5 = w.fase5; result.fase6 = w.fase6; }));
    if (areas.lectura) {
        tasks.push(generateExamReadingVFArea(configPayload).then(r7 => { result.fase7 = r7; }));
        tasks.push(generateExamReadingMCQArea(configPayload).then(r8 => { result.fase8 = r8; }));
    }

    await Promise.all(tasks);
    return result;
};

/**
 * 4. EVALUADOR OPTIMIZADO DE RESPUESTAS ABIERTAS DEL EXAMEN (Fases 5 y 6)
 * - Pre-filtra en local respuestas vacías o sin caracteres chinos (0 tokens).
 * - Divide en lotes de máximo 8 reactivos para evitar truncamientos en exámenes largos.
 * - Elimina campos no renderizados (pinyin_correccion, traduccion_correccion) ahorrando ~35% de salida.
 */
const evaluateExamAIAnswers = async (phase5Submissions = [], phase6Submissions = []) => {
    const isEn = isAILangEnglish();
    const langName = getAILangName();
    const hasHanzi = (str) => /[\u4e00-\u9fff]/.test(String(str || ''));

    const p5Map = new Map();
    const p6Map = new Map();
    const pendingItems = [];

    // 1. Pre-filtrado local (0 tokens para respuestas vacías o sin Hanzi)
    phase5Submissions.forEach(s => {
        const ans = String(s.respuesta_usuario || '').trim();
        if (!ans || !hasHanzi(ans)) {
            p5Map.set(s.id, {
                id: s.id,
                es_correcta: false,
                puntaje: 0,
                comentario: !ans
                    ? (isEn ? 'No answer provided.' : 'No se ingresó respuesta.')
                    : (isEn ? 'Answer must be written in Traditional Chinese.' : 'La respuesta debe escribirse en chino tradicional.'),
                correccion_sugerida: s.ejemplo_respuesta || ''
            });
        } else {
            pendingItems.push({ phase: 5, id: s.id, q: s.pregunta, ans, ref: s.ejemplo_respuesta || '' });
        }
    });

    phase6Submissions.forEach(s => {
        const ans = String(s.respuesta_usuario || '').trim();
        if (!ans || !hasHanzi(ans)) {
            p6Map.set(s.id, {
                id: s.id,
                es_correcta: false,
                uso_caracter_banco: false,
                puntaje: 0,
                comentario: !ans
                    ? (isEn ? 'No answer provided.' : 'No se ingresó respuesta.')
                    : (isEn ? 'Answer must be written in Traditional Chinese.' : 'La respuesta debe escribirse en chino tradicional.'),
                correccion_sugerida: s.ejemplo_respuesta || ''
            });
        } else {
            pendingItems.push({ phase: 6, id: s.id, dir: s.caracter_asignado, q: s.pregunta, ans, ref: s.ejemplo_respuesta || '' });
        }
    });

    // Si todo se calificó localmente, 0 llamadas a la API
    if (pendingItems.length === 0) {
        return {
            fase5_evaluacion: phase5Submissions.map(s => p5Map.get(s.id)),
            fase6_evaluacion: phase6Submissions.map(s => p6Map.get(s.id)),
            resumen_general: isEn
                ? 'No Chinese written responses were submitted for grading.'
                : 'No se enviaron respuestas escritas en chino para evaluar.'
        };
    }

    // 2. Dividir en lotes de máximo 8 reactivos para garantizar JSON compacto y completo
    const BATCH_SIZE = 8;
    const batches = [];
    for (let i = 0; i < pendingItems.length; i += BATCH_SIZE) {
        batches.push(pendingItems.slice(i, i + BATCH_SIZE));
    }

    const thinkingCfg = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.thinking?.examEval) || {
        thinkingLevel: 'LOW',
        thinkingBudget: 0
    };

    const evaluateBatch = async (batch, includeSummary) => {
        const compactPayload = batch.map((item, idx) => ({
            idx,
            p: item.phase,
            ...(item.dir ? { dir: item.dir } : {}),
            q: item.q,
            ans: item.ans
        }));

        const prompt = isEn
            ? `Grade these Taiwanese Traditional Chinese open-ended exam answers. Feedback in ${langName}, concise (1 sentence, no double quotes).
RUBRIC:
- p=5 (free response): 1.0 (coherent & accurate grammar), 0.5 (understandable with minor slip), 0.0 (off-topic/unintelligible).
- p=6 (must use required word "dir"): 1.0 (accurate & properly uses word "dir", usedDir=true), 0.5 (missing word "dir" or minor grammar slip), 0.0 (unintelligible).
ITEMS:
${JSON.stringify(compactPayload)}`
            : `Califica estas respuestas abiertas en Chino Tradicional de Taiwán. Comentarios en ${langName}, concisos (1 oración, sin comillas dobles).
RÚBRICA:
- p=5 (respuesta libre): 1.0 (coherente y gramática correcta), 0.5 (comprensible con error menor), 0.0 (fuera de tema/ininteligible).
- p=6 (debe usar la palabra obligatoria "dir"): 1.0 (correcta y usa bien la palabra "dir", usedDir=true), 0.5 (omite la palabra "dir" o error menor), 0.0 (ininteligible).
REACTIVOS:
${JSON.stringify(compactPayload)}`;

        const properties = {
            evals: {
                type: "ARRAY",
                items: {
                    type: "OBJECT",
                    properties: {
                        idx: { type: "INTEGER" },
                        ok: { type: "BOOLEAN" },
                        usedDir: { type: "BOOLEAN" },
                        pts: { type: "NUMBER" },
                        msg: { type: "STRING" },
                        fix: { type: "STRING" }
                    },
                    required: ["idx", "ok", "pts", "msg", "fix"]
                }
            }
        };
        const required = ["evals"];
        if (includeSummary) {
            properties.summary = { type: "STRING" };
            required.push("summary");
        }

        const body = {
            systemInstruction: buildTaiwanSystemInstruction(isEn ? 'en' : 'es'),
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: { type: "OBJECT", properties, required },
                thinkingConfig: thinkingCfg,
                temperature: (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.temperatures?.examEval) || 0.1,
                maxOutputTokens: (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.maxTokens?.examEval) || 2048
            }
        };

        const rawText = await callGeminiAPI(body);
        const parsed = safeParseJSON(rawText);
        if (!parsed || !Array.isArray(parsed.evals)) {
            throw new Error("Respuesta incompleta de evaluación por Gemini.");
        }
        return { batch, evals: parsed.evals, summary: parsed.summary || '' };
    };

    const batchResults = await Promise.all(
        batches.map((b, idx) => evaluateBatch(b, idx === 0))
    );

    let resumenGeneral = '';
    batchResults.forEach(({ batch, evals, summary }) => {
        if (summary && !resumenGeneral) resumenGeneral = summary;
        evals.forEach(ev => {
            const orig = batch[ev.idx];
            if (!orig) return;
            const score = typeof ev.pts === 'number' ? Math.max(0, Math.min(1, ev.pts)) : (ev.ok ? 1 : 0);
            const normalized = {
                id: orig.id,
                es_correcta: Boolean(ev.ok),
                puntaje: score,
                comentario: String(ev.msg || '').trim(),
                correccion_sugerida: String(ev.fix || orig.ref || '').trim()
            };
            if (orig.phase === 5) {
                p5Map.set(orig.id, normalized);
            } else {
                p6Map.set(orig.id, {
                    ...normalized,
                    uso_caracter_banco: Boolean(ev.usedDir)
                });
            }
        });
    });

    return {
        fase5_evaluacion: phase5Submissions.map(s => p5Map.get(s.id) || {
            id: s.id,
            es_correcta: false,
            puntaje: 0,
            comentario: isEn ? 'Could not grade this item.' : 'No se pudo evaluar este reactivo.',
            correccion_sugerida: s.ejemplo_respuesta || ''
        }),
        fase6_evaluacion: phase6Submissions.map(s => p6Map.get(s.id) || {
            id: s.id,
            es_correcta: false,
            uso_caracter_banco: false,
            puntaje: 0,
            comentario: isEn ? 'Could not grade this item.' : 'No se pudo evaluar este reactivo.',
            correccion_sugerida: s.ejemplo_respuesta || ''
        }),
        resumen_general: resumenGeneral || (isEn ? 'Writing section graded.' : 'Sección de redacción evaluada.')
    };
};

/**
 * 5. GENERADOR DE PREGUNTA RÁPIDA DE CLASE (Time-Attack Oral)
 * Genera una pregunta oral cotidiana en mandarín de Taiwán usando estrictamente
 * las lecciones seleccionadas, evitando repetir preguntas recientes.
 */
const generateQuickOralPrompt = async ({
    focusWords = [],
    supportWords = [],
    focusStructures = [],
    selectedLessons = [],
    recentQuestions = []
} = {}) => {
    const isEn = isAILangEnglish();
    const { focusVocabLine, supportVocabLine } = buildCompactVocabularyContext(focusWords, supportWords);
    const { focusStructsBlock } = buildCompactStructuresContext(focusStructures, []);
    const recentBlock = recentQuestions.length > 0
        ? (isEn ? `\nAvoid repeating these recent questions: ${recentQuestions.slice(-5).join(' | ')}` : `\nEvita repetir estas preguntas recientes: ${recentQuestions.slice(-5).join(' | ')}`)
        : '';

    const prompt = isEn
        ? `You are a friendly Mandarin teacher in Taiwan asking a student a quick, natural everyday classroom question (8 to 16 Traditional Chinese characters) to train fast spoken reflexes.
RULES:
1. Use ONLY words and grammar from the student's selected lessons (${selectedLessons.join(', ') || 'all'}).
2. Make it a direct, conversational question the student can answer in 1 short sentence (e.g. weekend plans, food, transport, hobbies, class routine).
3. Strictly Traditional Chinese (Taiwan). No double quotes inside JSON strings.${recentBlock}

[FOCUS_VOCABULARY]: ${focusVocabLine}
[SUPPORT_VOCABULARY]: ${supportVocabLine}
[STRUCTURES]:
${focusStructsBlock}`
        : `Eres un profesor amigable de mandarín en Taiwán haciendo una pregunta oral rápida y cotidiana en clase (8 a 16 caracteres tradicionales) para entrenar reflejos de respuesta bajo presión.
REGLAS:
1. Usa EXCLUSIVAMENTE vocabulario y gramática de las lecciones seleccionadas (${selectedLessons.join(', ') || 'todas'}).
2. Formula una pregunta directa y natural que el estudiante pueda responder en 1 oración corta (planes de fin de semana, comida, transporte, pasatiempos, rutina).
3. Solo chino tradicional de Taiwán. Prohibido usar comillas dobles dentro de valores JSON.${recentBlock}

[VOCABULARIO_FOCO]: ${focusVocabLine}
[VOCABULARIO_SOPORTE]: ${supportVocabLine}
[ESTRUCTURAS]:
${focusStructsBlock}`;

    const body = {
        systemInstruction: buildTaiwanSystemInstruction(isEn ? 'en' : 'es'),
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    pregunta: { type: "STRING" },
                    pinyin: { type: "STRING" },
                    traduccion: { type: "STRING" }
                },
                required: ["pregunta", "pinyin", "traduccion"]
            },
            temperature: 0.65,
            maxOutputTokens: 512
        }
    };

    const candidate = await callGeminiAPI(body);
    const parsed = safeParseJSON(candidate);
    if (!parsed || !parsed.pregunta) {
        throw new Error(isEn ? 'Could not generate quick oral question.' : 'No se pudo generar la pregunta rápida.');
    }
    return parsed;
};

/**
 * 6. EVALUADOR DE RESPUESTA ORAL RÁPIDA (Fluidez Comunicativa > Longitud)
 */
const evaluateQuickOralResponse = async ({
    question = '',
    userResponse = '',
    reactionMs = 0,
    targetSeconds = 8
} = {}) => {
    const isEn = isAILangEnglish();
    const langName = getAILangName();
    const reactionSec = reactionMs > 0 ? (reactionMs / 1000).toFixed(1) : '?';

    const prompt = isEn
        ? `Evaluate a student's quick spoken response in a Taiwanese Mandarin class (Time-Attack oral drill).
Teacher's question: "${question}"
Student's response: "${userResponse}"
Reaction time: ${reactionSec}s (target: ${targetSeconds}s)

PEDAGOGICAL PRIORITY:
- Prioritize COMMUNICATIVE FLUENCY, naturalness, and clarity over sentence length! A short, natural 4-8 character Taiwanese reply is GREAT.
- Remember the input may come from Speech-to-Text (minor punctuation or homophone slips should be noted kindly).

Fields:
- "veredicto": "natural" (natural & clear), "comprensible" (understood with minor grammar/wording slip), or "ajustar" (unclear or off-topic).
- "feedback": 1 to 2 concise, encouraging sentences in English focusing on spoken naturalness. No double quotes inside JSON strings.
- "respuesta_natural": 1 short, idiomatic Taiwanese Mandarin reply (5 to 14 chars).
- "pinyin_natural": Hanyu Pinyin with tone marks for "respuesta_natural".`
        : `Evalúa la respuesta oral rápida de un estudiante en una clase de mandarín en Taiwán (reto Time-Attack).
Pregunta del profesor: "${question}"
Respuesta del estudiante: "${userResponse}"
Tiempo de reacción: ${reactionSec}s (objetivo: ${targetSeconds}s)

PRIORIDAD PEDAGÓGICA:
- Prioriza la FLUIDEZ COMUNICATIVA, naturalidad y agilidad por encima de la longitud. Una respuesta corta y natural de 4 a 8 caracteres es EXCELENTE.
- Ten en cuenta que la entrada puede venir de reconocimiento de voz (ignora falta de puntuación y menciona con tacto si hubo un homófono).

Campos:
- "veredicto": "natural" (natural y clara), "comprensible" (se entiende con un detalle menor), o "ajustar" (confusa o no responde la pregunta).
- "feedback": 1 a 2 oraciones breves y motivadoras en ${langName} enfocadas en fluidez oral. Sin comillas dobles dentro de valores JSON.
- "respuesta_natural": 1 respuesta corta y coloquial de Taiwán (5 a 14 caracteres).
- "pinyin_natural": Pinyin con marcas tonales de "respuesta_natural".`;

    const body = {
        systemInstruction: buildTaiwanSystemInstruction(isEn ? 'en' : 'es'),
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    veredicto: { type: "STRING" },
                    feedback: { type: "STRING" },
                    respuesta_natural: { type: "STRING" },
                    pinyin_natural: { type: "STRING" }
                },
                required: ["veredicto", "feedback", "respuesta_natural", "pinyin_natural"]
            },
            temperature: 0.2,
            maxOutputTokens: 768
        }
    };

    const candidate = await callGeminiAPI(body);
    const parsed = safeParseJSON(candidate);
    if (!parsed || !parsed.veredicto) {
        throw new Error(isEn ? 'Could not evaluate response.' : 'No se pudo evaluar la respuesta.');
    }
    return parsed;
};

/**
 * 7. CONVERSACIÓN RÁPIDA ALEATORIA (Gemini Live API + Fallback Turn-by-Turn)
 * Construye un systemInstruction compacto (~30 palabras foco + ~35 soporte) para mantener
 * una charla natural y breve en Chino Tradicional de Taiwán sin romper el personaje.
 */
const buildConversationSystemPrompt = ({
    scenario = {},
    focusWords = [],
    supportWords = [],
    focusStructures = [],
    selectedLessons = []
} = {}) => {
    const isEn = isAILangEnglish();
    const sampledFocus = sampleWordsWithPosDiversity(focusWords, 30);
    const sampledSupport = sampleWordsWithPosDiversity(supportWords, 35);
    const { focusVocabLine, supportVocabLine } = buildCompactVocabularyContext(sampledFocus, sampledSupport);
    const { focusStructsBlock } = buildCompactStructuresContext(focusStructures.slice(0, 8), []);

    const title = isEn ? (scenario.titleEn || scenario.titleEs || 'Everyday chat in Taiwan') : (scenario.titleEs || 'Charla cotidiana en Taiwán');
    const role = isEn ? (scenario.aiRoleEn || scenario.aiRoleEs || 'Friendly local in Taiwan') : (scenario.aiRoleEs || 'Amigo local en Taiwán');
    const goal = isEn ? (scenario.goalEn || scenario.goalEs || 'Have a quick natural exchange.') : (scenario.goalEs || 'Mantener una charla breve y natural.');

    return `You are roleplaying a quick, natural spoken conversation in Taiwanese Traditional Mandarin (繁體中文 - Taiwan).
SCENARIO: ${title}
YOUR ROLE: ${role}
GOAL: ${goal}
STUDENT LEVEL: Lessons ${selectedLessons.join(', ') || 'All'}.

STRICT CONVERSATION RULES:
1. Speak ONLY in Taiwanese Traditional Mandarin (繁體中文, Taiwan phrasing like 捷運, 便利商店, 塊, 禮拜). Never switch to Spanish/English and never output Pinyin.
2. Keep EVERY reply super short and spoken: 1 to 2 natural sentences (8 to 24 characters max), ending with a gentle follow-up question to keep the flow alive.
3. Stay 100% in character. Do NOT stop to lecture grammar during the conversation; if the user makes a small slip, respond naturally and keep talking.
4. Prefer words and patterns from the student's lessons below so it stays comprehensible:
[FOCUS]: ${focusVocabLine}
[SUPPORT]: ${supportVocabLine}
[PATTERNS]:
${focusStructsBlock}`;
};

/**
 * Turno individual de conversación rápida (Fallback Turn-by-Turn con gemini-3.5-flash-lite).
 * Usa ventana deslizante (últimos 6 turnos) y devuelve { reply, hint, done }.
 */
const continueQuickConversationTurn = async ({
    scenario = {},
    focusWords = [],
    supportWords = [],
    focusStructures = [],
    selectedLessons = [],
    history = [],
    maxTurns = 4
} = {}) => {
    const isEn = isAILangEnglish();
    const langName = getAILangName();
    const sysPrompt = buildConversationSystemPrompt({
        scenario,
        focusWords,
        supportWords,
        focusStructures,
        selectedLessons
    });

    const userTurnsDone = history.filter(m => m.role === 'user').length;
    const isOpening = history.length === 0;
    const shouldClose = userTurnsDone >= maxTurns;

    const recentTranscript = history
        .slice(-6)
        .map(m => `${m.role === 'ai' ? 'AI' : 'USER'}: ${m.text}`)
        .join('\n');

    const turnInstruction = isOpening
        ? `Start the conversation in character with 1 friendly greeting + 1 short opening question (10–22 Traditional Chinese chars). Set "done": false.`
        : shouldClose
            ? `This is the FINAL turn. Respond warmly to USER's last line and say a brief natural goodbye (10–22 Traditional Chinese chars). Set "done": true.`
            : `Continue naturally in character (turn ${userTurnsDone}/${maxTurns}). Reply in 1–2 short spoken sentences (10–24 Traditional Chinese chars) with a natural follow-up. Set "done": false.`;

    const prompt = `${turnInstruction}
Also provide "hint": 1 very short reply idea in ${langName} (max 8 words, no double quotes) to help the student if they get stuck (empty string if "done": true).
${recentTranscript ? `\nRECENT CHAT:\n${recentTranscript}` : ''}`;

    const body = {
        systemInstruction: { parts: [{ text: sysPrompt }] },
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    reply: { type: "STRING" },
                    hint: { type: "STRING" },
                    done: { type: "BOOLEAN" }
                },
                required: ["reply", "hint", "done"]
            },
            thinkingConfig: { thinkingLevel: 'LOW', thinkingBudget: 0 },
            temperature: 0.45,
            maxOutputTokens: 320
        }
    };

    const raw = await callGeminiAPI(body);
    const parsed = safeParseJSON(raw);
    if (!parsed || typeof parsed.reply !== 'string' || !parsed.reply.trim()) {
        throw new Error(isEn ? 'Could not continue conversation.' : 'No se pudo continuar la conversación.');
    }
    return {
        reply: parsed.reply.trim(),
        hint: String(parsed.hint || '').trim(),
        done: Boolean(parsed.done) || shouldClose
    };
};

/**
 * Evaluación única y compacta al finalizar la conversación (Live API o Turn-by-Turn).
 * Pre-filtra en local si el usuario no dijo nada (0 tokens).
 */
const evaluateQuickConversation = async ({
    scenario = {},
    transcript = []
} = {}) => {
    const isEn = isAILangEnglish();
    const langName = getAILangName();

    const userLines = transcript.filter(m => m.role === 'user' && (m.text || '').trim());
    if (userLines.length === 0) {
        return {
            veredicto: 'ajustar',
            resumen: isEn
                ? 'No spoken or typed responses were captured during this chat. Try again and say at least one short sentence!'
                : 'No se registraron respuestas durante la charla. ¡Intenta nuevamente y di al menos una oración corta!',
            mejoras: []
        };
    }

    const compactChat = transcript
        .slice(-14)
        .map(m => `${m.role === 'ai' ? 'AI' : 'USER'}: ${m.text}`)
        .join('\n');

    const title = isEn ? (scenario.titleEn || scenario.titleEs || '') : (scenario.titleEs || '');
    const prompt = isEn
        ? `Review this quick Taiwanese Mandarin roleplay conversation ("${title}").
Prioritize COMMUNICATIVE FLUENCY and natural Taiwanese phrasing. Keep feedback concise and encouraging in English (no double quotes inside JSON strings).
TRANSCRIPT:
${compactChat}

Return:
- "veredicto": "natural" | "comprensible" | "ajustar"
- "resumen": 1-2 short encouraging sentences in English.
- "mejoras": 0 to 2 concrete improvements from USER's lines (each with "dijiste", "natural" in Traditional Chinese, and "nota" in 1 short sentence).`
        : `Evalúa esta conversación rápida en Mandarín Tradicional de Taiwán ("${title}").
Prioriza la FLUIDEZ COMUNICATIVA y la naturalidad en Taiwán. Redacta todo en ${langName} de forma breve y motivadora (sin comillas dobles dentro de JSON).
TRANSCRIPCIÓN:
${compactChat}

Devuelve:
- "veredicto": "natural" | "comprensible" | "ajustar"
- "resumen": 1-2 oraciones breves y motivadoras en ${langName}.
- "mejoras": de 0 a 2 mejoras concretas sobre lo que dijo USER (cada una con "dijiste", "natural" en chino tradicional, y "nota" en 1 oración corta).`;

    const body = {
        systemInstruction: buildTaiwanSystemInstruction(isEn ? 'en' : 'es'),
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    veredicto: { type: "STRING" },
                    resumen: { type: "STRING" },
                    mejoras: {
                        type: "ARRAY",
                        items: {
                            type: "OBJECT",
                            properties: {
                                dijiste: { type: "STRING" },
                                natural: { type: "STRING" },
                                nota: { type: "STRING" }
                            },
                            required: ["dijiste", "natural", "nota"]
                        }
                    }
                },
                required: ["veredicto", "resumen", "mejoras"]
            },
            thinkingConfig: { thinkingLevel: 'LOW', thinkingBudget: 0 },
            temperature: 0.2,
            maxOutputTokens: 768
        }
    };

    const raw = await callGeminiAPI(body);
    const parsed = safeParseJSON(raw);
    if (!parsed || !parsed.veredicto) {
        throw new Error(isEn ? 'Could not summarize conversation.' : 'No se pudo generar el resumen.');
    }
    return {
        veredicto: parsed.veredicto,
        resumen: String(parsed.resumen || '').trim(),
        mejoras: Array.isArray(parsed.mejoras) ? parsed.mejoras.slice(0, 2) : []
    };
};

if (typeof window !== 'undefined') {
    window.generateQuickOralPrompt = generateQuickOralPrompt;
    window.evaluateQuickOralResponse = evaluateQuickOralResponse;
    window.buildConversationSystemPrompt = buildConversationSystemPrompt;
    window.continueQuickConversationTurn = continueQuickConversationTurn;
    window.evaluateQuickConversation = evaluateQuickConversation;
}
