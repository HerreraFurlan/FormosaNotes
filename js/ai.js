/**
 * =====================================================
 * AppChino — ai.js
 * Integración con Gemini API para análisis de oraciones
 * en el Constructor y Simulación de Examen Personalizable
 * con compresión de contexto en 2 capas (Foco vs. Soporte).
 * Conectado a APP_CONFIG (js/config.js).
 * =====================================================
 */

// Modular i18n helpers for AI user-facing strings and target language name
const tAI = (key, params) => (typeof I18N !== 'undefined' && typeof I18N.t === 'function')
    ? I18N.t('ai.' + key, params)
    : key;

const getAITargetLangName = (langCode) => (typeof I18N !== 'undefined' && typeof I18N.getAILangName === 'function')
    ? I18N.getAILangName(langCode)
    : 'español';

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
        throw new Error(tAI('errors.invalidEmptyResponse'));
    }
    if (first.finishReason === 'MAX_TOKENS') {
        throw new Error(tAI('errors.truncatedOutput'));
    }
    const parts = first.content?.parts || [];
    const text = parts.map(p => p.text || '').filter(Boolean).join('\n').trim();
    if (!text) {
        throw new Error(tAI('errors.invalidEmptyResponse'));
    }
    return text;
};

/**
 * Builds the pedagogical system instruction for Taiwan Traditional Mandarin (TOCFL standard).
 * @param {string} [langCode]
 * @returns {object} Gemini systemInstruction object
 */
const buildTaiwanSystemInstruction = (langCode) => {
    const targetLang = getAITargetLangName(langCode);
    const text = `You are a senior professor of Taiwanese Traditional Mandarin (繁體中文 - Taiwan Ministry of Education standard) specialized in the TOCFL proficiency framework.
Pedagogical & Linguistic Rules:
1. ALWAYS write Chinese strictly in Traditional Characters used in Taiwan (e.g., 臺灣/台灣, 裡, 麵, 點, 買, 學, 語, 請問). Never use Simplified Chinese characters.
2. ALWAYS use authentic Taiwanese Mandarin vocabulary, grammar, and phrasing (e.g., 捷運, 計程車, 公車, 機車, 便利商店, 手機, 塊 for currency, 禮拜/星期) rather than Mainland China terms.
3. Provide accurate Hanyu Pinyin with standard tone diacritics (e.g., nǐ hǎo, wǒmen, yí ge / yī gè).
4. Write all meta-explanations, translations, questions, and feedback strictly in clear, concise ${targetLang}, without nested double quotes inside JSON string values.`;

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
                : (errData.error || tAI('errors.apiStatusError', { status: response.status }));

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
        throw new Error(tAI('errors.noApiKey'));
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

    throw new Error(tAI('errors.noAvailableModel'));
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
                explicacion: explicacion || (correcta ? tAI('sentenceCheck.fallbackCorrect') : tAI('sentenceCheck.fallbackNeedsReview')),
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
    const targetLang = getAITargetLangName();

    const prompt = `Evaluate the following sentence constructed by a student of Taiwanese Traditional Mandarin (Level 3 Semantic & Contextual Fallback):
Sentence: "${sentence}"

Evaluation Checklist (Taiwan TOCFL / 詞類表 standard):
1. Canonical SVO Slots: [Topic/Subject] -> [Time] -> [Company (跟)] -> [Location (在)] -> [Modal/Neg (Vaux/Adv)] -> [Verb/State (V/Vs)] -> [Object].
2. State Verbs (Vs / Vst) & Separable Verbs (V-sep 離合詞): Ensure Vs use degree adverbs (很) instead of 是, and V-sep (e.g. 唱歌, 上網, 游泳, 照相) handle inner objects properly.
3. Measure Words (M 量詞) & Aspect/Modal Particles (Ptc 助詞: 了, 過, 的, 得, 嗎, 呢, 吧): Check semantic coherence, Taiwanese usage, and aspect placement.

Rules for response fields:
- "correcta": true if grammatically and semantically natural in Taiwan; false if it needs adjustment.
- "explicacion": Maximum 2 concise pedagogical sentences strictly in ${targetLang} explaining semantic naturalness or the exact rule (Vs, V-sep, M, Ptc, or slot order). Do NOT use double quotes inside the string.
- "correccion": The best natural version in Traditional Chinese (identical to input if already perfect).
- "pinyin": Hanyu Pinyin with tone marks for "correccion".
- "traduccion": Natural translation of the sentence strictly in ${targetLang}.`;

    const body = {
        systemInstruction: buildTaiwanSystemInstruction(),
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
                explicacion: tAI('sentenceCheck.fallbackError'),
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
        focusVocabLine: focusStr || '(No focus words)',
        supportVocabLine: supportHz.length > 0 ? supportHz.join(' ') : '(None additional; use only focus vocabulary)'
    };
};

/**
 * Construye una representación compacta en 2 niveles de las estructuras gramaticales
 * OMITIENDO los párrafos largos de `notas` (~4,500 tokens ahorrados):
 * - Nivel FOCO: `[L8] Nombre | Fórmula | 1 Ejemplo corto`
 * - Nivel SOPORTE: `L1: Fórmula 1 ; Fórmula 2`
 */
const buildCompactStructuresContext = (focusStructures = [], supportStructures = []) => {
    const focusIds = new Set();
    const focusLines = focusStructures.map(s => {
        if (s.id) focusIds.add(s.id);
        const lTag = s.leccion ? `[L${s.leccion}] ` : '';
        const name = (s.nombre || 'Structure')
            .replace(/^[I|V|X]+\.?[A-Z]?\s*·\s*/, '')
            .replace(/"/g, "'")
            .trim();
        const cleanFormula = (s.formula || '').replace(/"/g, "'").trim();
        const firstEx = (s.ejemplo_tradicional || '').split('/')[0].trim();
        return `- ${lTag}${name} => Formula: ${cleanFormula}${firstEx ? ` (Ex: ${firstEx})` : ''}`;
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
            : '- Basic SVO structures (S + Time + Location + V + O)',
        supportStructsBlock: supportLines || '(Only focus structures)'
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
 * 3. EVALUADOR OPCIONAL BAJO DEMANDA DE PRODUCCIÓN AUTÉNTICA (writingPrompts)
 * - Pre-filtra localmente respuestas vacías o sin caracteres chinos (0 tokens).
 * - Ejecuta 1 sola micro-llamada a Gemini únicamente cuando el usuario pulsa el botón opcional.
 *
 * @param {Array<object>} writingSubmissions - [{ id, escenario, pregunta, palabras_obligatorias, estructura_objetivo, respuestas_modelo, respuesta_usuario }]
 * @returns {Promise<{ evaluaciones: Array<object>, resumen_general: string }>}
 */
const evaluateExamAIAnswers = async (writingSubmissions = []) => {
    const targetLang = getAITargetLangName();
    const hasHanzi = (str) => /[\u4e00-\u9fff]/.test(String(str || ''));
    const list = Array.isArray(writingSubmissions) ? writingSubmissions : [];

    const resultMap = new Map();
    const pendingItems = [];

    // 1. Pre-filtrado local (0 tokens para respuestas vacías o sin Hanzi)
    list.forEach(s => {
        const ans = String(s?.respuesta_usuario || '').trim();
        const reqWords = Array.isArray(s?.palabras_obligatorias) ? s.palabras_obligatorias.filter(Boolean) : [];
        const models = Array.isArray(s?.respuestas_modelo) ? s.respuestas_modelo : [];
        const ref = models[0] || '';
        if (!ans || !hasHanzi(ans)) {
            resultMap.set(s.id, {
                id: s.id,
                es_correcta: false,
                uso_palabras_obligatorias: false,
                puntaje: 0,
                comentario: !ans
                    ? tAI('examEval.noAnswer')
                    : tAI('examEval.mustBeTraditionalChinese'),
                correccion_sugerida: ref
            });
        } else {
            pendingItems.push({
                id: s.id,
                scenario: typeof s.escenario === 'string' ? s.escenario : (s.escenario?.es || s.escenario?.en || ''),
                q: s.pregunta || '',
                req: reqWords,
                grammar: s.estructura_objetivo || '',
                ans,
                ref
            });
        }
    });

    if (pendingItems.length === 0) {
        return {
            evaluaciones: list.map(s => resultMap.get(s.id)),
            resumen_general: tAI('examEval.noResponsesSubmitted')
        };
    }

    // 2. Única micro-llamada compacta para todas las respuestas escritas
    const thinkingCfg = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.thinking?.examEval) || {
        thinkingLevel: 'LOW',
        thinkingBudget: 0
    };

    const compactPayload = pendingItems.map((item, idx) => ({
        idx,
        q: item.q,
        req: item.req,
        grammar: item.grammar,
        ans: item.ans
    }));

    const prompt = `Grade these Taiwanese Traditional Chinese authentic writing answers. Write all feedback ("msg") and "summary" strictly in ${targetLang}, concise (1 sentence, no double quotes inside strings).
RUBRIC:
- 1.0: Natural, grammatically accurate, answers the prompt, and uses all required words ("req", usedReq=true).
- 0.5: Understandable but misses a required word or has a minor grammar slip.
- 0.0: Off-topic or unintelligible.
ITEMS:
${JSON.stringify(compactPayload)}`;

    const body = {
        systemInstruction: buildTaiwanSystemInstruction(),
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    evals: {
                        type: "ARRAY",
                        items: {
                            type: "OBJECT",
                            properties: {
                                idx: { type: "INTEGER" },
                                ok: { type: "BOOLEAN" },
                                usedReq: { type: "BOOLEAN" },
                                pts: { type: "NUMBER" },
                                msg: { type: "STRING" },
                                fix: { type: "STRING" }
                            },
                            required: ["idx", "ok", "usedReq", "pts", "msg", "fix"]
                        }
                    },
                    summary: { type: "STRING" }
                },
                required: ["evals", "summary"]
            },
            thinkingConfig: thinkingCfg,
            temperature: (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.temperatures?.examEval) || 0.1,
            maxOutputTokens: (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ai?.maxTokens?.examEval) || 2048
        }
    };

    const rawText = await callGeminiAPI(body);
    const parsed = safeParseJSON(rawText);
    if (!parsed || !Array.isArray(parsed.evals)) {
        throw new Error(tAI('errors.incompleteEvalResponse'));
    }

    parsed.evals.forEach(ev => {
        const orig = pendingItems[ev.idx];
        if (!orig) return;
        const score = typeof ev.pts === 'number' ? Math.max(0, Math.min(1, ev.pts)) : (ev.ok ? 1 : 0);
        const allReqPresent = orig.req.every(w => orig.ans.includes(w));
        resultMap.set(orig.id, {
            id: orig.id,
            es_correcta: Boolean(ev.ok),
            uso_palabras_obligatorias: Boolean(ev.usedReq) && allReqPresent,
            puntaje: score,
            comentario: String(ev.msg || '').trim(),
            correccion_sugerida: String(ev.fix || orig.ref || '').trim()
        });
    });

    return {
        evaluaciones: list.map(s => resultMap.get(s.id) || {
            id: s.id,
            es_correcta: false,
            uso_palabras_obligatorias: false,
            puntaje: 0,
            comentario: tAI('examEval.couldNotGradeItem'),
            correccion_sugerida: (s.respuestas_modelo && s.respuestas_modelo[0]) || ''
        }),
        resumen_general: String(parsed.summary || '').trim() || tAI('examEval.defaultSummary')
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
    const targetLang = getAITargetLangName();
    const { focusVocabLine, supportVocabLine } = buildCompactVocabularyContext(focusWords, supportWords);
    const { focusStructsBlock } = buildCompactStructuresContext(focusStructures, []);
    const recentBlock = recentQuestions.length > 0
        ? `\nAvoid repeating these recent questions: ${recentQuestions.slice(-5).join(' | ')}`
        : '';

    const prompt = `You are a friendly Mandarin teacher in Taiwan asking a student a quick, natural everyday classroom question (8 to 16 Traditional Chinese characters) to train fast spoken reflexes.
RULES:
1. Use ONLY words and grammar from the student's selected lessons (${selectedLessons.join(', ') || 'all'}).
2. Make it a direct, conversational question the student can answer in 1 short sentence (e.g. weekend plans, food, transport, hobbies, class routine).
3. Strictly Traditional Chinese (Taiwan) for "pregunta", accurate Hanyu Pinyin with tone marks for "pinyin", and natural translation strictly in ${targetLang} for "traduccion". No double quotes inside JSON strings.${recentBlock}

[FOCUS_VOCABULARY]: ${focusVocabLine}
[SUPPORT_VOCABULARY]: ${supportVocabLine}
[STRUCTURES]:
${focusStructsBlock}`;

    const body = {
        systemInstruction: buildTaiwanSystemInstruction(),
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
        throw new Error(tAI('errors.quickOralGenerateFailed'));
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
    const targetLang = getAITargetLangName();
    const reactionSec = reactionMs > 0 ? (reactionMs / 1000).toFixed(1) : '?';

    const prompt = `Evaluate a student's quick spoken response in a Taiwanese Mandarin class (Time-Attack oral drill).
Teacher's question: "${question}"
Student's response: "${userResponse}"
Reaction time: ${reactionSec}s (target: ${targetSeconds}s)

PEDAGOGICAL PRIORITY:
- Prioritize COMMUNICATIVE FLUENCY, naturalness, and clarity over sentence length! A short, natural 4-8 character Taiwanese reply is GREAT.
- Remember the input may come from Speech-to-Text (minor punctuation or homophone slips should be noted kindly).

Fields:
- "veredicto": "natural" (natural & clear), "comprensible" (understood with minor grammar/wording slip), or "ajustar" (unclear or off-topic).
- "feedback": 1 to 2 concise, encouraging sentences strictly in ${targetLang} focusing on spoken naturalness. No double quotes inside JSON strings.
- "respuesta_natural": 1 short, idiomatic Taiwanese Mandarin reply (5 to 14 chars).
- "pinyin_natural": Hanyu Pinyin with tone marks for "respuesta_natural".`;

    const body = {
        systemInstruction: buildTaiwanSystemInstruction(),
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
        throw new Error(tAI('errors.quickOralEvaluateFailed'));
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
    const sampledFocus = sampleWordsWithPosDiversity(focusWords, 30);
    const sampledSupport = sampleWordsWithPosDiversity(supportWords, 35);
    const { focusVocabLine, supportVocabLine } = buildCompactVocabularyContext(sampledFocus, sampledSupport);
    const { focusStructsBlock } = buildCompactStructuresContext(focusStructures.slice(0, 8), []);

    const title = scenario.title || scenario.titleEn || scenario.titleEs || 'Everyday chat in Taiwan';
    const role = scenario.aiRole || scenario.aiRoleEn || scenario.aiRoleEs || 'Friendly local in Taiwan';
    const goal = scenario.goal || scenario.goalEn || scenario.goalEs || 'Have a quick natural exchange.';

    return `You are roleplaying a quick, natural spoken conversation in Taiwanese Traditional Mandarin (繁體中文 - Taiwan).
SCENARIO: ${title}
YOUR ROLE: ${role}
GOAL: ${goal}
STUDENT LEVEL: Lessons ${selectedLessons.join(', ') || 'All'}.

STRICT CONVERSATION RULES:
1. Speak ONLY in Taiwanese Traditional Mandarin (繁體中文, Taiwan phrasing like 捷運, 便利商店, 塊, 禮拜). Never switch to non-Chinese languages and never output Pinyin.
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
    const targetLang = getAITargetLangName();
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
Also provide "hint": 1 very short reply idea strictly in ${targetLang} (max 8 words, no double quotes) to help the student if they get stuck (empty string if "done": true).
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
        throw new Error(tAI('errors.conversationContinueFailed'));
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
    const targetLang = getAITargetLangName();

    const userLines = transcript.filter(m => m.role === 'user' && (m.text || '').trim());
    if (userLines.length === 0) {
        return {
            veredicto: 'ajustar',
            resumen: tAI('conversation.noResponsesCaptured'),
            mejoras: []
        };
    }

    const compactChat = transcript
        .slice(-14)
        .map(m => `${m.role === 'ai' ? 'AI' : 'USER'}: ${m.text}`)
        .join('\n');

    const title = scenario.title || scenario.titleEn || scenario.titleEs || '';
    const prompt = `Review this quick Taiwanese Mandarin roleplay conversation ("${title}").
Prioritize COMMUNICATIVE FLUENCY and natural Taiwanese phrasing. Write all feedback ("resumen" and "nota") strictly in ${targetLang}, concise and encouraging (no double quotes inside JSON strings).
TRANSCRIPT:
${compactChat}

Return:
- "veredicto": "natural" | "comprensible" | "ajustar"
- "resumen": 1-2 short encouraging sentences strictly in ${targetLang}.
- "mejoras": 0 to 2 concrete improvements from USER's lines (each with "dijiste", "natural" in Traditional Chinese, and "nota" in 1 short sentence strictly in ${targetLang}).`;

    const body = {
        systemInstruction: buildTaiwanSystemInstruction(),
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
        throw new Error(tAI('errors.conversationSummarizeFailed'));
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
