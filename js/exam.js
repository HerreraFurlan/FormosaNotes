/**
 * =====================================================
 * AppChino — exam.js
 * Modo Examen Personalizable en 8 Fases (1..8) + Enfoque por Lección (Bilingüe ES / EN)
 *
 * - 8 Fases:
 *     1. Comprensión Auditiva (IA · TOCFL)
 *     2. Escribir Pinyin (Local · 0 tokens)
 *     3. Completar Frases — Drag & Drop con banco de palabras (Local-First · 0 tokens)
 *     4. Selección Múltiple Gramatical (IA)
 *     5. Respuesta Libre Situacional (IA)
 *     6. Redacción con Palabra Obligatoria (IA)
 *     7. Comprensión Lectora — Verdadero / Falso (IA · Historia 1)
 *     8. Comprensión Lectora — Opción Múltiple (IA · Historia 2 nueva)
 * - Extensión por fase: Corto (30) · Medio (55) · Largo (85)
 * - Dificultad pedagógica: Fácil (Repaso) · Media (Clase) · Difícil (TOCFL)
 * =====================================================
 */

const EXAM_STORAGE_KEY = 'appchino_exam_state_v4';
const EXAM_PREFS_STORAGE_KEY = 'appchino_exam_prefs_v4';
const MAX_LISTENING_PLAYS = 2;

const DEFAULT_PHASE_COUNTS = {
    corto: { 1: 3, 2: 5, 3: 5, 4: 5, 5: 3, 6: 3, 7: 3, 8: 3 },
    medio: { 1: 5, 2: 10, 3: 10, 4: 10, 5: 5, 6: 5, 7: 5, 8: 5 },
    largo: { 1: 8, 2: 15, 3: 15, 4: 15, 5: 8, 6: 8, 7: 8, 8: 8 }
};

const isExamEnglish = () => {
    return (typeof I18N !== 'undefined' && typeof I18N.getLanguage === 'function')
        ? I18N.getLanguage() === 'en'
        : (typeof localStorage !== 'undefined' && localStorage.getItem('appchino_lang') === 'en');
};

const getPhaseQuestionCount = (phaseNum, lengthMode = examPrefs.lengthMode) => {
    const table = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.exam?.phaseCountsByLength) || DEFAULT_PHASE_COUNTS;
    const modeMap = table[lengthMode] || table.medio || DEFAULT_PHASE_COUNTS.medio;
    return Number(modeMap[phaseNum]) || 5;
};

const DEFAULT_EXAM_PREFS = {
    selectedLessons: [8],
    includeUnassigned: false,
    areas: {
        escucha: true,
        vocabulario: true,
        gramatica: true,
        redaccion: true,
        lectura: true
    },
    lengthMode: 'medio', // 'corto' | 'medio' | 'largo'
    difficulty: 'estandar' // 'basico' (Repaso) | 'estandar' (Clase) | 'avanzado' (TOCFL)
};

let examPrefs = JSON.parse(JSON.stringify(DEFAULT_EXAM_PREFS));

let examSession = {
    status: 'idle', // 'idle' | 'active' | 'evaluating' | 'completed'
    currentPhase: 1,
    activePhases: [1, 2, 3, 4, 5, 6, 7, 8],
    config: JSON.parse(JSON.stringify(DEFAULT_EXAM_PREFS)),
    directivesBank: [],
    areaStatus: {
        escucha: 'idle',
        gramatica: 'idle',
        redaccion: 'idle',
        lectura_vf: 'idle',
        lectura_mcq: 'idle'
    },
    areaErrors: {},
    data: {
        phase1: [],
        phase2: [],
        phase3: { preguntas: [], banco_palabras: [] },
        phase4: [],
        phase5: [],
        phase6: { banco_caracteres: [], preguntas: [] },
        phase7: { historia: '', verdadero_falso: [] },
        phase8: { historia: '', opcion_multiple: [] }
    },
    userAnswers: {
        phase1: {},
        phase1_plays: {},
        phase2: {},
        phase3: {},
        phase3_chips: {},
        phase4: {},
        phase5: {},
        phase6: {},
        phase7: {},
        phase8: {}
    },
    results: null,
    loadingMessage: ''
};

// Control de promesas en vuelo, versión de sesión y selección temporal de chip en Fase 3
const examAreaPromises = new Map();
let examSessionRunId = 0;
let selectedPhase3ChipId = null;

/**
 * Devuelve la clave de área IA asociada a una fase (o null si es puramente local).
 */
const getAreaKeyForPhase = (phaseNum) => {
    switch (phaseNum) {
        case 1: return 'escucha';
        case 2: return null;
        case 3: {
            const targetCount = getPhaseQuestionCount(3, examSession.config?.lengthMode || examPrefs.lengthMode);
            const localCount = (examSession.data?.phase3?.preguntas || []).length;
            return localCount >= targetCount ? null : 'gramatica';
        }
        case 4: return 'gramatica';
        case 5:
        case 6: return 'redaccion';
        case 7: return 'lectura_vf';
        case 8: return 'lectura_mcq';
        default: return null;
    }
};

/**
 * Devuelve la lista ordenada de áreas IA activas para la sesión actual.
 */
const getActiveAIAreas = (areas = examSession.config?.areas || examPrefs.areas) => {
    const list = [];
    if (areas.escucha) list.push('escucha');
    if (areas.gramatica) list.push('gramatica');
    if (areas.redaccion) list.push('redaccion');
    if (areas.lectura) list.push('lectura_vf', 'lectura_mcq');
    return list;
};

/**
 * Carga preferencias de personalización del examen desde localStorage (v4).
 */
const loadExamPrefs = () => {
    try {
        const raw = localStorage.getItem(EXAM_PREFS_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
                const availableLessons = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getAvailableLessons === 'function')
                    ? APP_CONFIG.getAvailableLessons()
                    : ((typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.items) || []);
                const validNums = new Set(availableLessons.map(l => Number(l.number)));
                if (Array.isArray(parsed.selectedLessons) && parsed.selectedLessons.length > 0) {
                    const filtered = parsed.selectedLessons.map(Number).filter(n => validNums.size === 0 ? n >= 1 : validNums.has(n));
                    if (filtered.length > 0) examPrefs.selectedLessons = filtered;
                }
                if (typeof parsed.includeUnassigned === 'boolean') {
                    examPrefs.includeUnassigned = parsed.includeUnassigned;
                }
                if (parsed.areas && typeof parsed.areas === 'object') {
                    examPrefs.areas = {
                        escucha: parsed.areas.escucha !== false,
                        vocabulario: parsed.areas.vocabulario !== false,
                        gramatica: parsed.areas.gramatica !== false,
                        redaccion: parsed.areas.redaccion !== false,
                        lectura: parsed.areas.lectura !== false
                    };
                    if (!Object.values(examPrefs.areas).some(Boolean)) {
                        examPrefs.areas.vocabulario = true;
                    }
                }
                if (['corto', 'medio', 'largo'].includes(parsed.lengthMode)) {
                    examPrefs.lengthMode = parsed.lengthMode;
                }
                if (['basico', 'estandar', 'avanzado'].includes(parsed.difficulty)) {
                    examPrefs.difficulty = parsed.difficulty;
                }
            }
        }
    } catch (e) {
        console.warn("No se pudieron cargar las preferencias del examen:", e);
    }
};

const saveExamPrefs = () => {
    try {
        localStorage.setItem(EXAM_PREFS_STORAGE_KEY, JSON.stringify(examPrefs));
    } catch (e) {
        console.warn("No se pudieron guardar las preferencias del examen:", e);
    }
};

const loadExamState = () => {
    loadExamPrefs();
    try {
        const raw = sessionStorage.getItem(EXAM_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.status) {
                examSession = parsed;
                if (!Array.isArray(examSession.activePhases) || examSession.activePhases.length === 0) {
                    examSession.activePhases = computeActivePhases(examSession.config?.areas || examPrefs.areas);
                }
                if (!examSession.areaStatus || typeof examSession.areaStatus !== 'object') {
                    examSession.areaStatus = { escucha: 'idle', gramatica: 'idle', redaccion: 'idle', lectura_vf: 'idle', lectura_mcq: 'idle' };
                }
                Object.keys(examSession.areaStatus).forEach(k => {
                    if (examSession.areaStatus[k] === 'loading') {
                        examSession.areaStatus[k] = 'idle';
                    }
                });
                if (!examSession.areaErrors || typeof examSession.areaErrors !== 'object') {
                    examSession.areaErrors = {};
                }
                if (!Array.isArray(examSession.directivesBank)) {
                    examSession.directivesBank = [];
                }
            }
        }
    } catch (e) {
        console.warn("No se pudo cargar el estado del examen:", e);
    }
};

const saveExamState = () => {
    try {
        sessionStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(examSession));
    } catch (e) {
        console.warn("No se pudo guardar el estado del examen:", e);
    }
};

/**
 * Determina qué fases numéricas (1..8) están activas según las áreas marcadas.
 */
const computeActivePhases = (areas = examPrefs.areas) => {
    const phases = [];
    if (areas.escucha) phases.push(1);
    if (areas.vocabulario) phases.push(2);
    if (areas.gramatica) phases.push(3, 4);
    if (areas.redaccion) phases.push(5, 6);
    if (areas.lectura) phases.push(7, 8);
    return phases.length > 0 ? phases : [2];
};

/**
 * Obtiene los conjuntos de Vocabulario y Estructuras divididos en FOCO y SOPORTE.
 */
const getExamPools = (prefs = examPrefs) => {
    const selectedSet = new Set((prefs.selectedLessons || [8]).map(Number));
    const maxSelectedLesson = selectedSet.size > 0 ? Math.max(...selectedSet) : 8;
    const allWords = getAllWords();
    const allStructs = getAllStructures();

    const focusWords = allWords.filter(w => {
        const lNum = Number(w.leccion);
        if (lNum && selectedSet.has(lNum)) return true;
        if (!w.leccion && prefs.includeUnassigned) return true;
        return false;
    });

    const supportWords = allWords.filter(w => {
        const lNum = Number(w.leccion);
        if (lNum && lNum <= maxSelectedLesson && !selectedSet.has(lNum)) return true;
        return false;
    });

    const focusStructures = allStructs.filter(s => {
        const lNum = Number(s.leccion);
        if (lNum && selectedSet.has(lNum)) return true;
        if (!s.leccion && prefs.includeUnassigned) return true;
        return false;
    });

    const supportStructures = allStructs.filter(s => {
        const lNum = Number(s.leccion);
        if (lNum && lNum <= maxSelectedLesson && !selectedSet.has(lNum)) return true;
        return false;
    });

    return {
        focusWords,
        supportWords,
        allAllowedWords: [...focusWords, ...supportWords],
        focusStructures: focusStructures.length > 0 ? focusStructures : supportStructures,
        supportStructures,
        maxSelectedLesson
    };
};

const normalizePinyinComparison = (str) => {
    if (!str) return '';
    return str
        .toLowerCase()
        .replace(/[,.?!/]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
};

const shuffleArray = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};

/**
 * Fase 2 Local (0 tokens): Selecciona cards aleatorias de las lecciones para escribir solo Pinyin.
 * Calibrado por dificultad:
 * - basico (Repaso): prioriza palabras cortas (1–2 car.) del foco.
 * - estandar (Clase): mezcla balanceada aleatoria del foco.
 * - avanzado (TOCFL): prioriza compuestos multi-carácter (2–4 car.) de foco + soporte.
 */
const generatePhase2Local = (focusWords = [], supportWords = [], count = 10, difficulty = 'estandar') => {
    const validFocus = focusWords.filter(w => w.tradicional && w.pinyin);
    const validSupport = supportWords.filter(w => w.tradicional && w.pinyin);

    let orderedPool = [];
    if (difficulty === 'basico') {
        const shortFocus = shuffleArray(validFocus.filter(w => w.tradicional.trim().length <= 2));
        const otherFocus = shuffleArray(validFocus.filter(w => w.tradicional.trim().length > 2));
        orderedPool = [...shortFocus, ...otherFocus, ...shuffleArray(validSupport)];
    } else if (difficulty === 'avanzado') {
        const multiFocus = shuffleArray(validFocus.filter(w => w.tradicional.trim().length >= 2));
        const singleFocus = shuffleArray(validFocus.filter(w => w.tradicional.trim().length < 2));
        const multiSupport = shuffleArray(validSupport.filter(w => w.tradicional.trim().length >= 2));
        orderedPool = [...multiFocus, ...singleFocus, ...multiSupport, ...shuffleArray(validSupport)];
    } else {
        orderedPool = [...shuffleArray(validFocus), ...shuffleArray(validSupport)];
    }

    const picked = [];
    const seen = new Set();
    for (const w of orderedPool) {
        if (picked.length >= count) break;
        const hz = w.tradicional.trim();
        if (seen.has(hz)) continue;
        seen.add(hz);
        picked.push(w);
    }

    return picked.map((w, idx) => ({
        id: idx + 1,
        hanzi: w.tradicional.trim(),
        pinyin: w.pinyin.trim(),
        zhuyin: w.zhuyin || ''
    }));
};

/**
 * Fase 3 Local-First (0 tokens): Genera reactivos de Completado de Frases con banco de palabras (Drag & Drop).
 * Añade distractores al banco según dificultad:
 * - basico (Repaso): +0 distractores
 * - estandar (Clase): +2 distractores del pool foco
 * - avanzado (TOCFL): +3 distractores de categorías POS afines
 */
const generatePhase3Local = (focusWords = [], supportWords = [], count = 10, difficulty = 'estandar') => {
    const lengthBounds = {
        basico: { min: 5, max: 14 },
        estandar: { min: 7, max: 22 },
        avanzado: { min: 11, max: 40 }
    };
    const distractorCountMap = {
        basico: 0,
        estandar: 2,
        avanzado: 3
    };
    const bounds = lengthBounds[difficulty] || lengthBounds.estandar;
    const distractorCount = distractorCountMap[difficulty] ?? 2;

    const extractChineseSentence = (rawEx) => {
        if (!rawEx || typeof rawEx !== 'string') return '';
        const main = rawEx.split(/\s*[—–]\s*|\s+-\s+/)[0].trim();
        if (!/[\u4e00-\u9fff]/.test(main)) return '';
        return main;
    };

    const collectCandidates = (words, strictLen, existingSentences, existingWords) => {
        const picked = [];
        for (const w of shuffleArray(words)) {
            if (existingWords.size >= count) break;
            const target = (w?.tradicional || '').trim();
            if (!target || target.length > 6 || existingWords.has(target)) continue;
            if (!Array.isArray(w.ejemplos) || w.ejemplos.length === 0) continue;

            for (const rawEx of shuffleArray(w.ejemplos)) {
                const sentence = extractChineseSentence(rawEx);
                if (!sentence || existingSentences.has(sentence)) continue;
                if (!sentence.includes(target)) continue;
                if (sentence.length <= target.length + 2) continue;
                if (strictLen && (sentence.length < bounds.min || sentence.length > bounds.max)) continue;

                const masked = sentence.replace(target, '[ ___ ]');
                if (!masked.includes('[ ___ ]')) continue;

                existingSentences.add(sentence);
                existingWords.add(target);
                picked.push({
                    oracion: masked,
                    palabra_faltante: target,
                    categoria: w.categoria || 'N'
                });
                break;
            }
        }
        return picked;
    };

    const usedSentences = new Set();
    const usedWords = new Set();

    let results = collectCandidates(focusWords, true, usedSentences, usedWords);
    if (results.length < count) {
        results = [...results, ...collectCandidates(focusWords, false, usedSentences, usedWords)].slice(0, count);
    }
    if (results.length < count && supportWords.length > 0) {
        results = [...results, ...collectCandidates(supportWords, false, usedSentences, usedWords)].slice(0, count);
    }

    const preguntas = results.slice(0, count).map((item, idx) => ({
        id: idx + 1,
        oracion: item.oracion,
        palabra_faltante: item.palabra_faltante
    }));

    // Construir banco de palabras (respuestas + distractores calibrados por dificultad)
    const bankWords = preguntas.map(p => p.palabra_faltante);
    const bankSet = new Set(bankWords);

    if (distractorCount > 0) {
        const usedCats = new Set(results.map(r => r.categoria));
        const candidateDistractors = [...focusWords, ...supportWords].filter(w => {
            const hz = (w?.tradicional || '').trim();
            return hz && hz.length <= 5 && !bankSet.has(hz);
        });

        const prioritized = difficulty === 'avanzado'
            ? [
                ...shuffleArray(candidateDistractors.filter(w => usedCats.has(w.categoria))),
                ...shuffleArray(candidateDistractors.filter(w => !usedCats.has(w.categoria)))
            ]
            : shuffleArray(candidateDistractors);

        for (const d of prioritized) {
            if (bankWords.length >= preguntas.length + distractorCount) break;
            const hz = d.tradicional.trim();
            if (!bankSet.has(hz)) {
                bankSet.add(hz);
                bankWords.push(hz);
            }
        }
    }

    const banco_palabras = shuffleArray(bankWords).map((word, idx) => ({
        chipId: `p3_chip_${idx + 1}`,
        word
    }));

    return { preguntas, banco_palabras };
};

/**
 * Fase 6 Local: Selecciona EXCLUSIVAMENTE palabras obligatorias (sin estructuras gramaticales),
 * calibradas por dificultad:
 * - basico (Repaso): verbos y sustantivos directos
 * - estandar (Clase): mezcla balanceada
 * - avanzado (TOCFL): adverbios, conjunciones, preposiciones y verbos complejos/separables
 */
const buildLocalWordDirectivesBank = (focusWords = [], supportWords = [], count = 5, difficulty = 'estandar') => {
    const validFocus = focusWords.filter(w => w && (w.tradicional || '').trim());
    const validSupport = supportWords.filter(w => w && (w.tradicional || '').trim());

    let primary = [];
    let secondary = [];

    if (difficulty === 'basico') {
        primary = validFocus.filter(w => ['N', 'V'].includes(w.categoria));
        secondary = validFocus.filter(w => !['N', 'V'].includes(w.categoria));
    } else if (difficulty === 'avanzado') {
        const isComplex = (w) =>
            ['Adv', 'Conj', 'Prep', 'Phr'].includes(w.categoria) ||
            ['V-sep', 'Vs', 'Vst', 'Vs-sep', 'Vp', 'Vpt', 'Vp-sep'].includes(w.posSymbol || w.verbSubtype);
        primary = validFocus.filter(isComplex);
        secondary = validFocus.filter(w => !isComplex(w));
    } else {
        primary = validFocus.filter(w => ['V', 'Adv', 'Prep', 'Conj', 'Phr', 'N'].includes(w.categoria));
        secondary = validFocus.filter(w => !['V', 'Adv', 'Prep', 'Conj', 'Phr', 'N'].includes(w.categoria));
    }

    const ordered = [...shuffleArray(primary), ...shuffleArray(secondary), ...shuffleArray(validSupport)];
    const picked = [];
    const seen = new Set();

    for (const w of ordered) {
        if (picked.length >= count) break;
        const hz = w.tradicional.trim();
        if (seen.has(hz)) continue;
        seen.add(hz);
        picked.push({ tipo: 'palabra', valor: hz });
    }

    return picked;
};

const verifyPhase2Answer = (expectedPinyin, userAnswer) => {
    const normUser = normalizePinyinComparison((userAnswer || '').trim());
    if (!normUser) return false;
    const alternatives = (expectedPinyin || '').split('/').map(a => normalizePinyinComparison(a));
    return alternatives.includes(normUser);
};

/**
 * Carga bajo demanda (lazy) un área IA específica con deduplicación de promesas y reintento limpio.
 */
const ensureAreaLoaded = async (areaKey, { forceRetry = false } = {}) => {
    if (!areaKey) return true;
    const areasCfg = examSession.config?.areas || examPrefs.areas;
    const parentArea = areaKey.startsWith('lectura') ? 'lectura' : areaKey;
    if (!areasCfg[parentArea]) return true;

    const currentStatus = examSession.areaStatus?.[areaKey];
    if (currentStatus === 'ready' && !forceRetry) return true;

    if (examAreaPromises.has(areaKey) && !forceRetry) {
        return examAreaPromises.get(areaKey);
    }

    const runId = examSessionRunId;
    const isEn = isExamEnglish();
    const lengthMode = examSession.config?.lengthMode || examPrefs.lengthMode;
    const pools = getExamPools(examSession.config || examPrefs);

    if (!examSession.areaStatus) {
        examSession.areaStatus = { escucha: 'idle', gramatica: 'idle', redaccion: 'idle', lectura_vf: 'idle', lectura_mcq: 'idle' };
    }
    if (!examSession.areaErrors) {
        examSession.areaErrors = {};
    }

    examSession.areaStatus[areaKey] = 'loading';
    delete examSession.areaErrors[areaKey];
    saveExamState();

    if (examSession.status === 'active' && getAreaKeyForPhase(examSession.currentPhase) === areaKey) {
        renderExam();
    } else if (examSession.status === 'active') {
        updateStepperIndicators();
    }

    const promise = (async () => {
        try {
            let qCount = 5;
            if (areaKey === 'escucha') qCount = getPhaseQuestionCount(1, lengthMode);
            else if (areaKey === 'gramatica') qCount = getPhaseQuestionCount(4, lengthMode);
            else if (areaKey === 'redaccion') qCount = getPhaseQuestionCount(5, lengthMode);
            else if (areaKey === 'lectura_vf') qCount = getPhaseQuestionCount(7, lengthMode);
            else if (areaKey === 'lectura_mcq') qCount = getPhaseQuestionCount(8, lengthMode);

            const payload = {
                focusWords: pools.focusWords,
                supportWords: pools.supportWords,
                focusStructures: pools.focusStructures,
                supportStructures: pools.supportStructures,
                selectedLessons: examSession.config?.selectedLessons || examPrefs.selectedLessons,
                questionCount: qCount,
                difficulty: examSession.config?.difficulty || examPrefs.difficulty,
                directivesBank: examSession.directivesBank || []
            };

            if (areaKey === 'gramatica') {
                const targetP3 = getPhaseQuestionCount(3, lengthMode);
                const localP3Count = (examSession.data.phase3?.preguntas || []).length;
                payload.needPhase3Count = Math.max(0, targetP3 - localP3Count);
            }

            if (areaKey === 'lectura_mcq' && examSession.data.phase7?.historia) {
                payload.avoidStoryHint = examSession.data.phase7.historia;
            }

            const areaData = await generateExamArea(areaKey, payload);

            if (runId !== examSessionRunId || examSession.status !== 'active') {
                return false;
            }

            if (areaKey === 'escucha') {
                examSession.data.phase1 = (areaData.fase1 || []).slice(0, qCount);
            } else if (areaKey === 'gramatica') {
                if (Array.isArray(areaData.fase3) && areaData.fase3.length > 0) {
                    const targetP3 = getPhaseQuestionCount(3, lengthMode);
                    const mergedP3 = [...(examSession.data.phase3?.preguntas || []), ...areaData.fase3]
                        .slice(0, targetP3)
                        .map((item, idx) => ({ ...item, id: idx + 1 }));
                    const existingBank = (examSession.data.phase3?.banco_palabras || []).map(c => c.word);
                    const extraWords = areaData.fase3.map(it => it.palabra_faltante).filter(Boolean);
                    const rebuiltBank = shuffleArray([...existingBank, ...extraWords]).map((word, idx) => ({
                        chipId: `p3_chip_${idx + 1}`,
                        word
                    }));
                    examSession.data.phase3 = { preguntas: mergedP3, banco_palabras: rebuiltBank };
                }
                examSession.data.phase4 = (areaData.fase4 || []).slice(0, qCount);
            } else if (areaKey === 'redaccion') {
                examSession.data.phase5 = (areaData.fase5 || []).slice(0, qCount);
                examSession.data.phase6 = {
                    banco_caracteres: areaData.fase6?.banco_caracteres || (examSession.directivesBank || []).map(d => d.valor),
                    preguntas: (areaData.fase6?.preguntas || []).slice(0, qCount)
                };
            } else if (areaKey === 'lectura_vf') {
                examSession.data.phase7 = {
                    historia: areaData.fase7?.historia || '',
                    verdadero_falso: (areaData.fase7?.verdadero_falso || []).slice(0, qCount)
                };
            } else if (areaKey === 'lectura_mcq') {
                examSession.data.phase8 = {
                    historia: areaData.fase8?.historia || '',
                    opcion_multiple: (areaData.fase8?.opcion_multiple || []).slice(0, qCount)
                };
            }

            examSession.areaStatus[areaKey] = 'ready';
            delete examSession.areaErrors[areaKey];
            saveExamState();

            if (examSession.status === 'active') {
                if (getAreaKeyForPhase(examSession.currentPhase) === areaKey || (areaKey === 'gramatica' && examSession.currentPhase === 3)) {
                    renderExam();
                } else {
                    updateStepperIndicators();
                }
            }
            return true;
        } catch (err) {
            if (runId !== examSessionRunId) return false;
            console.error(`Error cargando área IA "${areaKey}":`, err);
            examSession.areaStatus[areaKey] = 'error';
            examSession.areaErrors[areaKey] = err.message || (isEn ? 'Could not generate this section.' : 'No se pudo generar esta sección.');
            saveExamState();

            if (examSession.status === 'active') {
                if (getAreaKeyForPhase(examSession.currentPhase) === areaKey) {
                    renderExam();
                } else {
                    updateStepperIndicators();
                }
            }
            return false;
        } finally {
            examAreaPromises.delete(areaKey);
        }
    })();

    examAreaPromises.set(areaKey, promise);
    return promise;
};

/**
 * Prefetch en segundo plano de la siguiente área IA pendiente según el orden de las fases activas.
 */
const prefetchNextAIArea = (currentPhase) => {
    const activePhases = examSession.activePhases || [];
    const currentIdx = activePhases.indexOf(currentPhase);
    const startSearch = currentIdx >= 0 ? currentIdx + 1 : 0;

    for (let i = startSearch; i < activePhases.length; i++) {
        const areaKey = getAreaKeyForPhase(activePhases[i]);
        if (!areaKey) continue;
        const st = examSession.areaStatus?.[areaKey];
        if (st === 'idle') {
            ensureAreaLoaded(areaKey);
            return;
        }
        if (st === 'loading') {
            return;
        }
    }
};

/**
 * Inicia un nuevo examen de 8 fases (Local-First + Lazy Prefetch).
 */
const startNewExam = async () => {
    const isEn = isExamEnglish();

    if (typeof I18N !== 'undefined' && typeof I18N.ensureLanguageDataLoaded === 'function') {
        try {
            await I18N.ensureLanguageDataLoaded();
            if (typeof invalidateStorageCache === 'function') {
                invalidateStorageCache();
            }
        } catch (loadErr) {
            console.warn("Advertencia al verificar paquete de idioma antes del examen:", loadErr);
        }
    }

    loadExamPrefs();
    const pools = getExamPools(examPrefs);
    const activePhases = computeActivePhases(examPrefs.areas);
    const lengthMode = examPrefs.lengthMode || 'medio';
    const difficulty = examPrefs.difficulty || 'estandar';

    if (pools.focusWords.length < 3) {
        showToast(
            isEn
                ? "Select at least one lesson with available vocabulary."
                : "Selecciona al menos una lección con vocabulario disponible.",
            "warning"
        );
        return;
    }

    examSessionRunId += 1;
    examAreaPromises.clear();
    selectedPhase3ChipId = null;

    const count2 = getPhaseQuestionCount(2, lengthMode);
    const count3 = getPhaseQuestionCount(3, lengthMode);
    const count6 = getPhaseQuestionCount(6, lengthMode);

    // 1. Generación instantánea local (0 ms, 0 tokens): Fase 2 (Pinyin), Fase 3 (Drag & Drop) y banco Fase 6 (Palabras)
    const p2 = examPrefs.areas.vocabulario
        ? generatePhase2Local(pools.focusWords, pools.supportWords, count2, difficulty)
        : [];
    const p3Local = examPrefs.areas.gramatica
        ? generatePhase3Local(pools.focusWords, pools.supportWords, count3, difficulty)
        : { preguntas: [], banco_palabras: [] };
    const directivesBank = examPrefs.areas.redaccion
        ? buildLocalWordDirectivesBank(pools.focusWords, pools.supportWords, count6, difficulty)
        : [];

    examSession.config = JSON.parse(JSON.stringify(examPrefs));
    examSession.activePhases = activePhases;
    examSession.currentPhase = activePhases[0];
    examSession.directivesBank = directivesBank;
    examSession.areaStatus = {
        escucha: examPrefs.areas.escucha ? 'idle' : 'ready',
        gramatica: examPrefs.areas.gramatica ? 'idle' : 'ready',
        redaccion: examPrefs.areas.redaccion ? 'idle' : 'ready',
        lectura_vf: examPrefs.areas.lectura ? 'idle' : 'ready',
        lectura_mcq: examPrefs.areas.lectura ? 'idle' : 'ready'
    };
    examSession.areaErrors = {};
    examSession.userAnswers = {
        phase1: {},
        phase1_plays: {},
        phase2: {},
        phase3: {},
        phase3_chips: {},
        phase4: {},
        phase5: {},
        phase6: {},
        phase7: {},
        phase8: {}
    };
    examSession.results = null;
    examSession.data = {
        phase1: [],
        phase2: p2,
        phase3: p3Local,
        phase4: [],
        phase5: [],
        phase6: { banco_caracteres: directivesBank.map(d => d.valor), preguntas: [] },
        phase7: { historia: '', verdadero_falso: [] },
        phase8: { historia: '', opcion_multiple: [] }
    };

    // 2. Abrir examen inmediatamente y disparar carga perezosa + prefetch
    examSession.status = 'active';
    saveExamState();
    renderExam();

    const firstPhaseArea = getAreaKeyForPhase(examSession.currentPhase);
    if (firstPhaseArea) {
        ensureAreaLoaded(firstPhaseArea).then(() => {
            prefetchNextAIArea(examSession.currentPhase);
        });
    } else {
        prefetchNextAIArea(examSession.currentPhase);
        showToast(isEn ? "Exam ready! Good luck." : "¡Examen listo! Mucho éxito.", "success");
    }
};

/**
 * Califica todas las áreas activas del examen (Fases 1..8).
 */
const finishAndEvaluateExam = async () => {
    const isEn = isExamEnglish();

    const loadingAreas = getActiveAIAreas().filter(a => examSession.areaStatus?.[a] === 'loading');
    if (loadingAreas.length > 0) {
        showToast(
            isEn
                ? 'Please wait a moment while the remaining exam section finishes loading.'
                : 'Espera un momento mientras termina de cargar la sección restante del examen.',
            'warning'
        );
        return;
    }

    const missingPhases = checkIncompletePhases();
    if (missingPhases.length > 0) {
        const confirmMsg = isEn
            ? `You have unanswered questions in: ${missingPhases.join(', ')}. Do you want to grade and finish the exam anyway?`
            : `Tienes preguntas sin responder en: ${missingPhases.join(', ')}. ¿Deseas calificar y finalizar el examen de todos modos?`;
        if (!confirm(confirmMsg)) {
            return;
        }
    }

    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7, 8];
    const hasWriting = activePhases.includes(5) || activePhases.includes(6);

    if (hasWriting) {
        examSession.status = 'evaluating';
        examSession.loadingMessage = isEn
            ? 'The AI teacher is grading your writing and calculating your score...'
            : 'El profesor IA está evaluando tu redacción y calculando tu puntuación...';
        saveExamState();
        renderExam();
    }

    const noAnsLabel = isEn ? '(No answer)' : '(Sin respuesta)';
    const trueLabel = isEn ? 'True' : 'Verdadero';
    const falseLabel = isEn ? 'False' : 'Falso';

    try {
        // Fase 1: Comprensión Auditiva
        let scoreP1 = 0;
        const p1Details = (examSession.data.phase1 || []).map(q => {
            const userAns = (examSession.userAnswers.phase1 || {})[q.id];
            const expected = q.respuesta_correcta;
            const isCorrect = userAns === expected;
            if (isCorrect) scoreP1 += 1;
            return {
                id: q.id,
                tipo: q.tipo || 'dialogo',
                turnos: q.turnos || [],
                pregunta: q.pregunta,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        // Fase 2: Escribir Pinyin
        let scoreP2 = 0;
        const p2Details = (examSession.data.phase2 || []).map(q => {
            const userAns = (examSession.userAnswers.phase2[q.id] || '').trim();
            const expected = q.pinyin;
            const isCorrect = verifyPhase2Answer(expected, userAns);
            if (isCorrect) scoreP2 += 1;
            return {
                id: q.id,
                hanzi: q.hanzi,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        // Fase 3: Completar Frases (Drag & Drop)
        let scoreP3 = 0;
        const p3Details = (examSession.data.phase3?.preguntas || []).map(q => {
            const userAns = (examSession.userAnswers.phase3[q.id] || '').trim();
            const expected = (q.palabra_faltante || '').trim();
            const isCorrect = userAns === expected;
            if (isCorrect) scoreP3 += 1;
            return {
                id: q.id,
                oracion: q.oracion,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        // Fase 4: Selección Múltiple Gramatical
        let scoreP4 = 0;
        const p4Details = (examSession.data.phase4 || []).map(q => {
            const userAns = examSession.userAnswers.phase4[q.id];
            const expected = q.opcion_correcta;
            const isCorrect = userAns === expected;
            if (isCorrect) scoreP4 += 1;
            return {
                id: q.id,
                oracion: q.oracion,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        // Fase 7: Comprensión Lectora (Verdadero / Falso)
        let scoreP7 = 0;
        const p7Details = (examSession.data.phase7?.verdadero_falso || []).map(q => {
            const userAns = examSession.userAnswers.phase7[q.id];
            const expected = q.es_verdadera;
            const isCorrect = userAns === expected;
            if (isCorrect) scoreP7 += 1;
            return {
                id: q.id,
                afirmacion: q.afirmacion,
                userAnswer: userAns === undefined ? noAnsLabel : (userAns ? trueLabel : falseLabel),
                correctAnswer: expected ? trueLabel : falseLabel,
                isCorrect
            };
        });

        // Fase 8: Comprensión Lectora (Opción Múltiple)
        let scoreP8 = 0;
        const p8Details = (examSession.data.phase8?.opcion_multiple || []).map(q => {
            const userAns = examSession.userAnswers.phase8[q.id];
            const expected = q.respuesta_correcta;
            const isCorrect = userAns === expected;
            if (isCorrect) scoreP8 += 1;
            return {
                id: q.id,
                pregunta: q.pregunta,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        // Fases 5 y 6: Evaluación con IA (con pre-filtrado local en evaluateExamAIAnswers)
        let scoreP5 = 0;
        let scoreP6 = 0;
        let p5Details = [];
        let p6Details = [];
        let aiSummary = isEn
            ? 'Excellent practice focused on your selected lessons!'
            : '¡Excelente práctica enfocada en las lecciones seleccionadas!';

        if (hasWriting) {
            const p5Submissions = (examSession.data.phase5 || []).map(q => ({
                id: q.id,
                escenario: q.escenario,
                pregunta: q.pregunta,
                ejemplo_respuesta: q.ejemplo_respuesta || '',
                respuesta_usuario: examSession.userAnswers.phase5[q.id] || ''
            }));

            const p6Submissions = (examSession.data.phase6?.preguntas || []).map(q => ({
                id: q.id,
                caracter_asignado: q.caracter_asignado,
                pregunta: q.pregunta,
                ejemplo_respuesta: q.ejemplo_respuesta || '',
                respuesta_usuario: examSession.userAnswers.phase6[q.id] || ''
            }));

            let aiEvaluation = null;
            try {
                aiEvaluation = await evaluateExamAIAnswers(p5Submissions, p6Submissions);
            } catch (evalErr) {
                console.warn("Fallo al contactar IA para evaluar Fases 5 y 6, usando fallback:", evalErr);
                aiEvaluation = {
                    fase5_evaluacion: p5Submissions.map(s => ({
                        id: s.id,
                        es_correcta: s.respuesta_usuario.trim().length > 1,
                        puntaje: s.respuesta_usuario.trim().length > 1 ? 1.0 : 0.0,
                        comentario: s.respuesta_usuario.trim().length > 1
                            ? (isEn ? "Answer recorded." : "Respuesta registrada.")
                            : (isEn ? "No answer provided." : "No se ingresó respuesta."),
                        correccion_sugerida: s.ejemplo_respuesta || ""
                    })),
                    fase6_evaluacion: p6Submissions.map(s => {
                        const hasReply = s.respuesta_usuario.trim().length > 1;
                        return {
                            id: s.id,
                            es_correcta: hasReply,
                            uso_caracter_banco: hasReply,
                            puntaje: hasReply ? 1.0 : 0.0,
                            comentario: hasReply
                                ? (isEn ? "Answer recorded." : "Respuesta registrada.")
                                : (isEn ? "No answer provided." : "No se ingresó respuesta."),
                            correccion_sugerida: s.ejemplo_respuesta || ""
                        };
                    }),
                    resumen_general: isEn ? "Exam completed." : "Examen completado."
                };
            }

            const p5EvalMap = new Map((aiEvaluation.fase5_evaluacion || []).map(item => [item.id, item]));
            p5Details = (examSession.data.phase5 || []).map(q => {
                const ev = p5EvalMap.get(q.id) || { puntaje: 0, es_correcta: false, comentario: '' };
                scoreP5 += (ev.puntaje || 0);
                return {
                    id: q.id,
                    escenario: q.escenario,
                    pregunta: q.pregunta,
                    userAnswer: examSession.userAnswers.phase5[q.id] || noAnsLabel,
                    eval: ev
                };
            });

            const p6EvalMap = new Map((aiEvaluation.fase6_evaluacion || []).map(item => [item.id, item]));
            p6Details = (examSession.data.phase6?.preguntas || []).map(q => {
                const ev = p6EvalMap.get(q.id) || { puntaje: 0, es_correcta: false, comentario: '' };
                scoreP6 += (ev.puntaje || 0);
                return {
                    id: q.id,
                    caracter_asignado: q.caracter_asignado,
                    pregunta: q.pregunta,
                    userAnswer: examSession.userAnswers.phase6[q.id] || noAnsLabel,
                    eval: ev
                };
            });

            if (aiEvaluation.resumen_general) {
                aiSummary = aiEvaluation.resumen_general;
            }
        }

        const maxByPhase = {
            1: (examSession.data.phase1 || []).length,
            2: (examSession.data.phase2 || []).length,
            3: (examSession.data.phase3?.preguntas || []).length,
            4: (examSession.data.phase4 || []).length,
            5: (examSession.data.phase5 || []).length,
            6: (examSession.data.phase6?.preguntas || []).length,
            7: (examSession.data.phase7?.verdadero_falso || []).length,
            8: (examSession.data.phase8?.opcion_multiple || []).length
        };

        const scoreByPhase = {
            1: scoreP1,
            2: scoreP2,
            3: scoreP3,
            4: scoreP4,
            5: scoreP5,
            6: scoreP6,
            7: scoreP7,
            8: scoreP8
        };

        let totalPoints = 0;
        let maxPoints = 0;
        activePhases.forEach(p => {
            totalPoints += (scoreByPhase[p] || 0);
            maxPoints += (maxByPhase[p] || 0);
        });
        totalPoints = Math.round(totalPoints * 10) / 10;
        const percentage = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0;

        examSession.results = {
            scores: {
                phase1: scoreP1,
                phase2: scoreP2,
                phase3: scoreP3,
                phase4: scoreP4,
                phase5: scoreP5,
                phase6: scoreP6,
                phase7: scoreP7,
                phase8: scoreP8,
                maxByPhase,
                totalPoints,
                maxPoints,
                percentage
            },
            details: {
                phase1: p1Details,
                phase2: p2Details,
                phase3: p3Details,
                phase4: p4Details,
                phase5: p5Details,
                phase6: p6Details,
                phase7: p7Details,
                phase8: p8Details
            },
            aiSummary
        };

        examSession.status = 'completed';
        saveExamState();
        renderExam();
        showToast(isEn ? "Exam graded successfully!" : "¡Examen evaluado exitosamente!", "success");
    } catch (error) {
        console.error("Error durante la evaluación del examen:", error);
        examSession.status = 'active';
        saveExamState();
        renderExam();
        showToast(
            (isEn ? "An error occurred while grading the exam: " : "Ocurrió un error al evaluar el examen: ") + error.message,
            "error"
        );
    }
};

const checkIncompletePhases = () => {
    const isEn = isExamEnglish();
    const incomplete = [];
    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7, 8];

    activePhases.forEach(p => {
        const status = getPhaseAnsweredStatus(p);
        if (!status.completed) {
            incomplete.push(`${isEn ? 'Phase' : 'Fase'} ${p} (${status.label})`);
        }
    });

    return incomplete;
};

const setExamPhase = (phaseNumber) => {
    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7, 8];
    if (!activePhases.includes(phaseNumber)) return;
    if (window.AppTTS && typeof window.AppTTS.stop === 'function') window.AppTTS.stop();
    selectedPhase3ChipId = null;
    examSession.currentPhase = phaseNumber;
    saveExamState();
    renderExam();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const areaKey = getAreaKeyForPhase(phaseNumber);
    if (areaKey && examSession.areaStatus?.[areaKey] === 'idle') {
        ensureAreaLoaded(areaKey).then(() => prefetchNextAIArea(phaseNumber));
    } else {
        prefetchNextAIArea(phaseNumber);
    }
};

const resetExam = () => {
    const isEn = isExamEnglish();
    const msg = isEn
        ? "Are you sure you want to leave the current exam? Unsaved answers will be lost."
        : "¿Estás seguro de que deseas salir del examen actual? Se perderán las respuestas no guardadas.";
    if (confirm(msg)) {
        examSessionRunId += 1;
        examAreaPromises.clear();
        selectedPhase3ChipId = null;
        examSession.status = 'idle';
        examSession.results = null;
        saveExamState();
        renderExam();
    }
};

const renderExam = () => {
    const container = document.getElementById('exam-container');
    if (!container) return;

    if (examSession.status === 'idle') {
        renderExamWelcome(container);
    } else if (examSession.status === 'loading' || examSession.status === 'evaluating') {
        renderExamLoading(container);
    } else if (examSession.status === 'active') {
        renderExamActive(container);
    } else if (examSession.status === 'completed') {
        renderExamResults(container);
    }
};

const getEstimatedTotalQuestions = (prefs = examPrefs, lengthOverride) => {
    const mode = lengthOverride || prefs.lengthMode || 'medio';
    const phases = computeActivePhases(prefs.areas);
    return phases.reduce((acc, p) => acc + getPhaseQuestionCount(p, mode), 0);
};

/**
 * Pantalla de bienvenida y configuración del examen.
 */
const renderExamWelcome = (container) => {
    loadExamPrefs();
    const isEn = isExamEnglish();
    const mode = examPrefs.lengthMode || 'medio';
    const totalQuestions = getEstimatedTotalQuestions(examPrefs, mode);
    const totalCorto = getEstimatedTotalQuestions(examPrefs, 'corto');
    const totalMedio = getEstimatedTotalQuestions(examPrefs, 'medio');
    const totalLargo = getEstimatedTotalQuestions(examPrefs, 'largo');
    const pools = getExamPools(examPrefs);

    const lessonItems = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getAvailableLessons === 'function')
        ? APP_CONFIG.getAvailableLessons()
        : ((typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons && APP_CONFIG.lessons.items) || []);
    const normalizedItems = lessonItems.length > 0
        ? lessonItems
        : [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => ({ id: String(n), book: 1, number: n, shortLabel: `B1L${n}` }));
    const allLessonNumbers = normalizedItems.map(l => Number(l.number));
    const allSelected = allLessonNumbers.length > 0 && allLessonNumbers.every(n => examPrefs.selectedLessons.includes(n));

    const lessonsByBook = new Map();
    normalizedItems.forEach(item => {
        const b = Number(item.book) || 1;
        if (!lessonsByBook.has(b)) lessonsByBook.set(b, []);
        lessonsByBook.get(b).push(item);
    });
    const sortedBooks = Array.from(lessonsByBook.keys()).sort((a, b) => a - b);

    const areaIcons = {
        escucha: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
        vocabulario: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
        gramatica: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
        redaccion: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
        lectura: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
    };

    const activeAreasCount = Object.values(examPrefs.areas).filter(Boolean).length;
    const diffLabelMap = isEn
        ? { basico: 'Easy', estandar: 'Medium', avanzado: 'Hard' }
        : { basico: 'Fácil', estandar: 'Media', avanzado: 'Difícil' };

    const areasDef = [
        {
            key: 'escucha',
            featured: true,
            title: isEn ? 'Listening' : 'Comprensión Auditiva',
            desc: isEn ? 'Phase 1 · Mini-dialogues & statements' : 'Fase 1 · Mini-diálogos y enunciados',
            items: getPhaseQuestionCount(1, mode)
        },
        {
            key: 'vocabulario',
            title: isEn ? 'Write Pinyin' : 'Escribir Pinyin',
            desc: isEn ? 'Phase 2 · Type Pinyin from character cards' : 'Fase 2 · Escribir Pinyin desde tarjetas',
            items: getPhaseQuestionCount(2, mode)
        },
        {
            key: 'gramatica',
            title: isEn ? 'Grammar' : 'Gramática',
            desc: isEn ? 'Phases 3–4 · Drag & drop + Multiple choice' : 'Fases 3–4 · Arrastrar palabras + Selección múltiple',
            items: getPhaseQuestionCount(3, mode) + getPhaseQuestionCount(4, mode)
        },
        {
            key: 'redaccion',
            title: isEn ? 'Writing' : 'Redacción',
            desc: isEn ? 'Phases 5–6 · Free response + Required word' : 'Fases 5–6 · Respuesta libre + Palabra obligatoria',
            items: getPhaseQuestionCount(5, mode) + getPhaseQuestionCount(6, mode)
        },
        {
            key: 'lectura',
            title: isEn ? 'Reading' : 'Comprensión Lectora',
            desc: isEn ? 'Phases 7–8 · 2 stories (T/F + MCQ)' : 'Fases 7–8 · 2 historias (V/F + Opción múltiple)',
            items: getPhaseQuestionCount(7, mode) + getPhaseQuestionCount(8, mode)
        }
    ];

    container.innerHTML = `
        <div class="exam-studio-card">
            <div class="exam-studio-header">
                <div>
                    <h1 class="exam-studio-title">${isEn ? 'Exam Simulation' : 'Simulación de Examen'}</h1>
                    <p class="exam-studio-subtitle">${isEn
                        ? 'Configure target lessons, skills, length, and exam difficulty.'
                        : 'Configura las lecciones foco, habilidades, extensión y dificultad.'}</p>
                </div>
                <div class="exam-pool-pill" title="${isEn ? 'Content included from selected target lessons' : 'Contenido incluido en las lecciones foco seleccionadas'}">
                    <span><strong>${pools.focusWords.length}</strong> ${isEn ? 'words' : 'palabras'}</span>
                    <span class="exam-pool-sep">·</span>
                    <span><strong>${pools.focusStructures.length}</strong> ${isEn ? 'structures' : 'estructuras'}</span>
                </div>
            </div>

            <div class="exam-studio-block">
                <div class="exam-block-top">
                    <span class="exam-block-label">${isEn ? '1. Target lessons' : '1. Lecciones foco'}</span>
                    <div class="exam-block-tools">
                        <label class="switch-label exam-inline-switch">
                            <span>${isEn ? 'Unassigned (/)' : 'Incluir tarjetas sin lección asignada'}</span>
                            <span class="switch">
                                <input type="checkbox" id="exam-toggle-unassigned" ${examPrefs.includeUnassigned ? 'checked' : ''}>
                                <span class="slider"></span>
                            </span>
                        </label>
                        <button type="button" class="btn btn-ghost btn-sm exam-select-all-btn" id="btn-exam-all-lessons">
                            ${allSelected ? (isEn ? 'Only latest' : 'Solo última') : (isEn ? 'Select all' : 'Todas')}
                        </button>
                    </div>
                </div>

                <div class="exam-books-container" id="exam-lesson-pills">
                    ${sortedBooks.map(bookNum => {
                        const items = lessonsByBook.get(bookNum) || [];
                        const bookNums = items.map(i => Number(i.number));
                        const allBookActive = bookNums.length > 0 && bookNums.every(n => examPrefs.selectedLessons.includes(n));
                        const bookName = (typeof I18N !== 'undefined' && typeof I18N.getBookLabel === 'function')
                            ? I18N.getBookLabel(bookNum)
                            : (isEn ? `Book ${bookNum}` : `Libro ${bookNum}`);
                        return `
                            <div class="exam-book-row">
                                <button type="button" class="exam-book-tag ${allBookActive ? 'active' : ''}" data-exam-book="${bookNum}" title="${isEn ? `Toggle all of ${bookName}` : `Seleccionar todo ${bookName}`}">
                                    ${bookName}
                                </button>
                                <div class="exam-lesson-pill-list">
                                    ${items.map(it => {
                                        const num = Number(it.number);
                                        const isActive = examPrefs.selectedLessons.includes(num);
                                        const lbl = bookNum > 1 ? `B${bookNum}L${num}` : `L${num}`;
                                        return `
                                            <button type="button" class="exam-lesson-pill ${isActive ? 'active' : ''}" data-lesson="${num}" aria-pressed="${isActive}">
                                                ${lbl}
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="exam-studio-block">
                <div class="exam-block-top">
                    <span class="exam-block-label">${isEn ? '2. Skills to evaluate' : '2. Áreas a evaluar'}</span>
                </div>
                <div class="exam-areas-grid exam-studio-areas" id="exam-areas-grid">
                    ${areasDef.map(area => {
                        const isActive = Boolean(examPrefs.areas[area.key]);
                        return `
                            <button type="button" class="exam-skill-card ${area.featured ? 'exam-area-card-featured' : ''} ${isActive ? 'active' : ''}" data-area="${area.key}" aria-pressed="${isActive}">
                                <span class="exam-skill-icon">${areaIcons[area.key]}</span>
                                <span class="exam-skill-body">
                                    <span class="exam-skill-head">
                                        <strong class="exam-skill-title">${area.title}</strong>
                                        <span class="exam-skill-count">${area.items} ${isEn ? 'qs' : 'preg.'}</span>
                                    </span>
                                    <span class="exam-skill-desc">${area.desc}</span>
                                </span>
                                <span class="exam-skill-check" aria-hidden="true">✓</span>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="exam-studio-row-2col">
                <div class="exam-studio-block">
                    <div class="exam-block-top">
                        <span class="exam-block-label">${isEn ? '3. Length' : '3. Extensión'}</span>
                    </div>
                    <div class="exam-pill-segmented" id="exam-length-group">
                        <button type="button" class="exam-pill-seg ${mode === 'corto' ? 'active' : ''}" data-length="corto">
                            <strong>${isEn ? 'Short' : 'Corto'}</strong>
                            <span>${totalCorto} ${isEn ? 'qs' : 'preg.'}</span>
                        </button>
                        <button type="button" class="exam-pill-seg ${mode === 'medio' ? 'active' : ''}" data-length="medio">
                            <strong>${isEn ? 'Medium' : 'Medio'}</strong>
                            <span>${totalMedio} ${isEn ? 'qs' : 'preg.'}</span>
                        </button>
                        <button type="button" class="exam-pill-seg ${mode === 'largo' ? 'active' : ''}" data-length="largo">
                            <strong>${isEn ? 'Long' : 'Largo'}</strong>
                            <span>${totalLargo} ${isEn ? 'qs' : 'preg.'}</span>
                        </button>
                    </div>
                </div>

                <div class="exam-studio-block">
                    <div class="exam-block-top">
                        <span class="exam-block-label">${isEn ? '4. Difficulty' : '4. Dificultad'}</span>
                    </div>
                    <div class="exam-pill-segmented" id="exam-difficulty-group">
                        <button type="button" class="exam-pill-seg ${examPrefs.difficulty === 'basico' ? 'active' : ''}" data-diff="basico">
                            <strong>${isEn ? 'Easy' : 'Fácil'}</strong>
                        </button>
                        <button type="button" class="exam-pill-seg ${examPrefs.difficulty === 'estandar' ? 'active' : ''}" data-diff="estandar">
                            <strong>${isEn ? 'Medium' : 'Media'}</strong>
                        </button>
                        <button type="button" class="exam-pill-seg ${examPrefs.difficulty === 'avanzado' ? 'active' : ''}" data-diff="avanzado">
                            <strong>${isEn ? 'Hard' : 'Difícil'}</strong>
                        </button>
                    </div>
                </div>
            </div>

            <div class="exam-launch-bar">
                <div class="exam-launch-summary">
                    <span>${activeAreasCount} ${isEn ? (activeAreasCount === 1 ? 'skill' : 'skills') : (activeAreasCount === 1 ? 'área' : 'áreas')}</span>
                    <span class="exam-pool-sep">·</span>
                    <span><strong>${totalQuestions}</strong> ${isEn ? 'questions' : 'preguntas'}</span>
                    <span class="exam-pool-sep">·</span>
                    <span>${diffLabelMap[examPrefs.difficulty] || ''}</span>
                </div>
                <button class="btn btn-primary btn-lg" id="btn-start-exam">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    <span>${isEn ? 'Start Exam' : 'Comenzar Examen'}</span>
                </button>
            </div>
        </div>
    `;

    // Eventos de Lecciones
    const pillsContainer = container.querySelector('#exam-lesson-pills');
    if (pillsContainer) {
        pillsContainer.addEventListener('click', (e) => {
            const bookBtn = e.target.closest('.exam-book-tag[data-exam-book]');
            if (bookBtn) {
                const bNum = parseInt(bookBtn.dataset.examBook, 10);
                const bookNums = (lessonsByBook.get(bNum) || []).map(i => Number(i.number));
                if (bookNums.length === 0) return;
                const allBookActive = bookNums.every(n => examPrefs.selectedLessons.includes(n));
                if (allBookActive) {
                    const remaining = examPrefs.selectedLessons.filter(n => !bookNums.includes(n));
                    if (remaining.length === 0) {
                        showToast(isEn ? 'At least 1 lesson must remain selected.' : 'Debe haber al menos 1 lección seleccionada.', 'warning');
                        return;
                    }
                    examPrefs.selectedLessons = remaining;
                } else {
                    const merged = new Set([...examPrefs.selectedLessons, ...bookNums]);
                    examPrefs.selectedLessons = Array.from(merged).sort((a, b) => a - b);
                }
                saveExamPrefs();
                renderExamWelcome(container);
                return;
            }

            const pill = e.target.closest('.exam-lesson-pill[data-lesson]');
            if (!pill) return;
            const num = parseInt(pill.dataset.lesson, 10);
            if (examPrefs.selectedLessons.includes(num)) {
                if (examPrefs.selectedLessons.length <= 1) {
                    showToast(
                        isEn ? 'At least 1 lesson must remain selected.' : 'Debe haber al menos 1 lección seleccionada.',
                        'warning'
                    );
                    return;
                }
                examPrefs.selectedLessons = examPrefs.selectedLessons.filter(n => n !== num);
            } else {
                examPrefs.selectedLessons = [...examPrefs.selectedLessons, num].sort((a, b) => a - b);
            }
            saveExamPrefs();
            renderExamWelcome(container);
        });
    }

    container.querySelector('#btn-exam-all-lessons')?.addEventListener('click', () => {
        if (allSelected) {
            const latest = allLessonNumbers[allLessonNumbers.length - 1] || 1;
            examPrefs.selectedLessons = [latest];
        } else {
            examPrefs.selectedLessons = [...allLessonNumbers];
        }
        saveExamPrefs();
        renderExamWelcome(container);
    });

    container.querySelector('#exam-toggle-unassigned')?.addEventListener('change', (e) => {
        examPrefs.includeUnassigned = e.target.checked;
        saveExamPrefs();
        renderExamWelcome(container);
    });

    container.querySelector('#exam-areas-grid')?.addEventListener('click', (e) => {
        const card = e.target.closest('.exam-skill-card[data-area]');
        if (!card) return;
        const areaKey = card.dataset.area;
        examPrefs.areas[areaKey] = !examPrefs.areas[areaKey];
        if (!Object.values(examPrefs.areas).some(Boolean)) {
            examPrefs.areas[areaKey] = true;
            showToast(
                isEn ? 'Select at least one area to evaluate.' : 'Selecciona al menos un área a evaluar.',
                'warning'
            );
            return;
        }
        saveExamPrefs();
        renderExamWelcome(container);
    });

    container.querySelectorAll('#exam-length-group .exam-pill-seg').forEach(btn => {
        btn.addEventListener('click', () => {
            examPrefs.lengthMode = btn.dataset.length;
            saveExamPrefs();
            renderExamWelcome(container);
        });
    });

    container.querySelectorAll('#exam-difficulty-group .exam-pill-seg').forEach(btn => {
        btn.addEventListener('click', () => {
            examPrefs.difficulty = btn.dataset.diff;
            saveExamPrefs();
            renderExamWelcome(container);
        });
    });

    document.getElementById('btn-start-exam')?.addEventListener('click', startNewExam);
};

const renderExamLoading = (container) => {
    const isEn = isExamEnglish();
    const isEvaluating = examSession.status === 'evaluating';
    const title = isEvaluating
        ? (isEn ? "Evaluating Exam" : "Evaluando Examen")
        : (isEn ? "Preparing Custom Exam" : "Preparando Examen");
    const message = examSession.loadingMessage || (isEvaluating
        ? (isEn ? "The AI teacher is grading your answers..." : "El profesor IA está evaluando tus respuestas...")
        : (isEn ? "Generating questions..." : "Generando reactivos..."));

    container.innerHTML = `
        <div class="exam-loading-card">
            <div class="exam-spinner"></div>
            <h2 class="exam-loading-title">${title}</h2>
            <p class="exam-loading-text">${message}</p>
        </div>
    `;
};

const getPhaseName = (phaseNum) => {
    const isEn = isExamEnglish();
    const mapEs = {
        1: "1. Comprensión Auditiva",
        2: "2. Escribir Pinyin",
        3: "3. Completar Frases",
        4: "4. Selección Múltiple",
        5: "5. Respuesta Libre",
        6: "6. Redacción con Palabra",
        7: "7. Lectura (Verdadero / Falso)",
        8: "8. Lectura (Opción Múltiple)"
    };
    const mapEn = {
        1: "1. Listening Comprehension",
        2: "2. Write Pinyin",
        3: "3. Fill in the Blanks",
        4: "4. Grammar Multiple Choice",
        5: "5. Free Response",
        6: "6. Writing with Word",
        7: "7. Reading (True / False)",
        8: "8. Reading (Multiple Choice)"
    };
    return (isEn ? mapEn[phaseNum] : mapEs[phaseNum]) || `${phaseNum}`;
};

const renderExamActive = (container) => {
    const isEn = isExamEnglish();
    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7, 8];
    const currentPhase = activePhases.includes(examSession.currentPhase) ? examSession.currentPhase : activePhases[0];
    examSession.currentPhase = currentPhase;

    const currentIdx = activePhases.indexOf(currentPhase);
    const prevPhase = currentIdx > 0 ? activePhases[currentIdx - 1] : null;
    const nextPhase = currentIdx < activePhases.length - 1 ? activePhases[currentIdx + 1] : null;
    const focusedLessons = (examSession.config?.selectedLessons || [8]).join(', L');

    container.innerHTML = `
        <div class="exam-active-layout">
            <div class="exam-active-header">
                <div class="exam-header-top">
                    <div class="exam-active-title">
                        <h2>${isEn ? `Exam · L${focusedLessons}` : `Examen · L${focusedLessons}`}</h2>
                        <span class="exam-phase-indicator">${getPhaseName(currentPhase)}</span>
                    </div>
                    <div class="exam-header-actions">
                        <button class="btn btn-secondary btn-sm" id="btn-cancel-exam">
                            ${isEn ? 'Leave' : 'Abandonar'}
                        </button>
                    </div>
                </div>

                <div class="exam-stepper">
                    ${activePhases.map(num => {
                        const isCurrent = num === currentPhase;
                        const answeredStatus = getPhaseAnsweredStatus(num);
                        return `
                            <button class="exam-step-btn ${isCurrent ? 'active' : ''} ${answeredStatus.completed ? 'completed' : ''}" 
                                    data-phase="${num}">
                                <span class="step-num">${num}</span>
                                <span class="step-label">${answeredStatus.label}</span>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="exam-phase-content" id="exam-phase-content">
                ${renderPhaseBody(currentPhase)}
            </div>

            <div class="exam-active-footer">
                <button class="btn btn-secondary" id="btn-prev-phase" ${prevPhase === null ? 'disabled' : ''}>
                    &larr; ${isEn ? 'Previous' : 'Anterior'}
                </button>
                <div class="exam-footer-info">
                    <span>${getPhaseProgressSummary(currentPhase)}</span>
                </div>
                ${nextPhase !== null ? `
                    <button class="btn btn-primary" id="btn-next-phase">
                        ${isEn ? 'Next' : 'Siguiente'} &rarr;
                    </button>
                ` : `
                    <button class="btn btn-primary btn-submit-exam" id="btn-finish-exam">
                        ${isEn ? 'Submit and Grade' : 'Finalizar y Calificar'}
                    </button>
                `}
            </div>
        </div>
    `;

    container.querySelectorAll('.exam-step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const phase = parseInt(btn.dataset.phase, 10);
            setExamPhase(phase);
        });
    });

    document.getElementById('btn-cancel-exam')?.addEventListener('click', resetExam);
    if (prevPhase !== null) {
        document.getElementById('btn-prev-phase')?.addEventListener('click', () => setExamPhase(prevPhase));
    }
    if (nextPhase !== null) {
        document.getElementById('btn-next-phase')?.addEventListener('click', () => setExamPhase(nextPhase));
    }
    document.getElementById('btn-finish-exam')?.addEventListener('click', finishAndEvaluateExam);

    initPhaseSpecificListeners(currentPhase, container);
};

const getPhaseAnsweredStatus = (phaseNum) => {
    const areaKey = getAreaKeyForPhase(phaseNum);
    if (areaKey) {
        const st = examSession.areaStatus?.[areaKey];
        if (st === 'loading') return { completed: false, label: '⏳' };
        if (st === 'error') return { completed: false, label: '⚠️' };
        if (st === 'idle') {
            const expectedTotal = getPhaseQuestionCount(phaseNum, examSession.config?.lengthMode || examPrefs.lengthMode);
            return { completed: false, label: `0/${expectedTotal}` };
        }
    }
    switch (phaseNum) {
        case 1: {
            const total = (examSession.data.phase1 || []).length;
            const count = Object.keys(examSession.userAnswers.phase1 || {}).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 2: {
            const total = (examSession.data.phase2 || []).length;
            const count = Object.values(examSession.userAnswers.phase2 || {}).filter(v => v && v.trim()).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 3: {
            const total = (examSession.data.phase3?.preguntas || []).length;
            const count = Object.values(examSession.userAnswers.phase3 || {}).filter(v => v && v.trim()).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 4: {
            const total = (examSession.data.phase4 || []).length;
            const count = Object.keys(examSession.userAnswers.phase4 || {}).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 5: {
            const total = (examSession.data.phase5 || []).length;
            const count = Object.values(examSession.userAnswers.phase5 || {}).filter(v => v && v.trim()).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 6: {
            const total = (examSession.data.phase6?.preguntas || []).length;
            const count = Object.values(examSession.userAnswers.phase6 || {}).filter(v => v && v.trim()).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 7: {
            const total = (examSession.data.phase7?.verdadero_falso || []).length;
            const count = Object.keys(examSession.userAnswers.phase7 || {}).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 8: {
            const total = (examSession.data.phase8?.opcion_multiple || []).length;
            const count = Object.keys(examSession.userAnswers.phase8 || {}).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        default:
            return { completed: false, label: '0/0' };
    }
};

const getPhaseProgressSummary = (phaseNum) => {
    const isEn = isExamEnglish();
    const status = getPhaseAnsweredStatus(phaseNum);
    return isEn ? `Answered: ${status.label}` : `Respondidas: ${status.label}`;
};

const renderPhaseBody = (phaseNum) => {
    const areaKey = getAreaKeyForPhase(phaseNum);
    if (areaKey) {
        const st = examSession.areaStatus?.[areaKey];
        const isEn = isExamEnglish();
        if (st === 'loading' || st === 'idle') {
            return `
                <div class="exam-loading-card" style="margin: 1rem 0;">
                    <div class="exam-spinner"></div>
                    <h3 class="exam-loading-title">${getPhaseName(phaseNum)}</h3>
                    <p class="exam-loading-text">${isEn
                        ? 'Generating questions, please wait a moment...'
                        : 'Generando preguntas, espera un momento...'}</p>
                </div>
            `;
        }
        if (st === 'error') {
            const errMsg = isEn
                ? 'There was a problem generating this section, please try again'
                : 'Hubo un fallo al generar esta sección, intenta nuevamente';
            return `
                <div class="exam-loading-card" style="margin: 1rem 0;">
                    <h3 class="exam-loading-title">⚠️ ${getPhaseName(phaseNum)}</h3>
                    <p class="exam-loading-text">${errMsg}</p>
                    <button type="button" class="btn btn-primary" id="btn-retry-exam-area" data-area="${areaKey}">
                        ${isEn ? 'Retry this section' : 'Reintentar esta sección'}
                    </button>
                </div>
            `;
        }
    }

    switch (phaseNum) {
        case 1: return renderPhase1();
        case 2: return renderPhase2();
        case 3: return renderPhase3();
        case 4: return renderPhase4();
        case 5: return renderPhase5();
        case 6: return renderPhase6();
        case 7: return renderPhase7();
        case 8: return renderPhase8();
        default: return '';
    }
};

// --------------------------------------------------------------------------
// FASE 1: Comprensión Auditiva
// --------------------------------------------------------------------------
const renderPhase1 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase1 || [];
    const playsMap = examSession.userAnswers.phase1_plays || {};
    const answersMap = examSession.userAnswers.phase1 || {};

    return `
        <div class="phase-container phase-1-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 1: Listening Comprehension' : 'Fase 1: Comprensión Auditiva'}</h3>
                <p>${isEn
                    ? 'Listen to each audio (max. 2 replays) and choose the correct answer.'
                    : 'Escucha cada audio (máx. 2 reproducciones) y elige la respuesta correcta.'}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const usedPlays = Number(playsMap[q.id] || 0);
                    const remaining = Math.max(0, MAX_LISTENING_PLAYS - usedPlays);
                    const isExhausted = remaining <= 0;
                    const chosen = answersMap[q.id];
                    return `
                        <div class="exam-question-card listening-question-card" data-listening-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${idx + 1} / ${questions.length}</span>
                            </div>

                            <div class="listening-player-box">
                                <button type="button"
                                        class="btn btn-primary listening-play-btn"
                                        id="btn-listening-play-${q.id}"
                                        data-listening-id="${q.id}"
                                        disabled>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17">
                                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                                    </svg>
                                    <span class="listening-btn-text">${isExhausted
                                        ? (isEn ? 'No replays left' : 'Sin repeticiones')
                                        : (isEn ? 'Preloading audio...' : 'Cargando audio...')}</span>
                                </button>
                                <span class="listening-plays-badge ${isExhausted ? 'is-exhausted' : ''}" id="listening-plays-badge-${q.id}">
                                    ${remaining}/${MAX_LISTENING_PLAYS}
                                </span>
                            </div>

                            <div class="phase7-mcq-prompt listening-q-prompt">${q.pregunta}</div>

                            <div class="phase4-options-list">
                                ${(q.opciones || []).map((opt, optIdx) => {
                                    const letter = String.fromCharCode(65 + optIdx);
                                    const isChosen = chosen === opt;
                                    return `
                                        <button type="button"
                                                class="phase4-opt-btn listening-opt-btn ${isChosen ? 'selected' : ''}"
                                                data-listening-id="${q.id}"
                                                data-option="${opt}">
                                            <span class="opt-letter">${letter}</span>
                                            <span class="opt-text">${opt}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 2: Escribir Pinyin (Cards aleatorias, solo Pinyin)
// --------------------------------------------------------------------------
const renderPhase2 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase2 || [];
    return `
        <div class="phase-container phase-2-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 2: Write Pinyin' : 'Fase 2: Escribir Pinyin'}</h3>
                <p>${isEn
                    ? 'Type the Pinyin with tones for each character (use keys 1–5 after a syllable for tone marks).'
                    : 'Escribe el Pinyin con tonos de cada palabra (usa las teclas 1–5 después de cada sílaba para colocar tildes).'}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const typed = examSession.userAnswers.phase2[q.id] || '';
                    return `
                        <div class="exam-question-card phase2-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${idx + 1} / ${questions.length}</span>
                            </div>
                            <div class="phase2-hanzi-banner">
                                <div class="phase2-hanzi">${q.hanzi}</div>
                            </div>
                            <div class="phase2-input-wrapper">
                                <input type="text" 
                                       class="form-control phase2-pinyin-input" 
                                       id="p2-input-${q.id}" 
                                       data-q-id="${q.id}" 
                                       placeholder="${isEn ? 'Ex: nǐ hǎo' : 'Ej: nǐ hǎo'}" 
                                       value="${typed}" 
                                       autocomplete="off" 
                                       spellcheck="false">
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 3: Completar Frases — Drag & Drop + Clic con Banco de Palabras
// --------------------------------------------------------------------------
const renderPhase3SentenceWithSlot = (oracion, qId, placedWord) => {
    const isEn = isExamEnglish();
    const parts = String(oracion || '').split('[ ___ ]');
    const slotHtml = placedWord
        ? `<span class="phase3-drop-slot filled" data-q-id="${qId}" draggable="true" title="${isEn ? 'Click to return to bank' : 'Clic para devolver al banco'}">${placedWord}</span>`
        : `<span class="phase3-drop-slot" data-q-id="${qId}" aria-label="${isEn ? 'Drop word here' : 'Soltar palabra aquí'}">&nbsp;</span>`;

    if (parts.length < 2) {
        return `${oracion} ${slotHtml}`;
    }
    return `${parts[0]}${slotHtml}${parts.slice(1).join('[ ___ ]')}`;
};

const renderPhase3 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase3?.preguntas || [];
    const bank = examSession.data.phase3?.banco_palabras || [];
    const usedChipIds = new Set(Object.values(examSession.userAnswers.phase3_chips || {}).filter(Boolean));

    return `
        <div class="phase-container phase-3-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 3: Fill in the Blanks' : 'Fase 3: Completar Frases'}</h3>
                <p>${isEn
                    ? 'Drag a word from the bank into each blank, or click a word and then click a blank.'
                    : 'Arrastra una palabra del banco a cada espacio, o haz clic en una palabra y luego en el espacio.'}</p>
            </div>

            <div class="phase3-word-bank" id="phase3-word-bank">
                ${bank.map(item => {
                    const isUsed = usedChipIds.has(item.chipId);
                    const isSelected = selectedPhase3ChipId === item.chipId;
                    return `
                        <button type="button"
                                class="phase3-word-chip ${isUsed ? 'used' : ''} ${isSelected ? 'selected' : ''}"
                                data-chip-id="${item.chipId}"
                                data-word="${item.word}"
                                draggable="${isUsed ? 'false' : 'true'}"
                                ${isUsed ? 'disabled' : ''}>
                            ${item.word}
                        </button>
                    `;
                }).join('')}
            </div>

            <div class="phase-questions-list" id="phase3-questions-list">
                ${questions.map((q, idx) => {
                    const placedWord = examSession.userAnswers.phase3[q.id] || '';
                    return `
                        <div class="exam-question-card phase3-dnd-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${idx + 1} / ${questions.length}</span>
                            </div>
                            <div class="phase3-sentence-box">
                                <div class="phase3-chinese-text">${renderPhase3SentenceWithSlot(q.oracion, q.id, placedWord)}</div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 4: Selección Múltiple Gramatical
// --------------------------------------------------------------------------
const renderPhase4 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase4 || [];
    return `
        <div class="phase-container phase-4-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 4: Grammar Multiple Choice' : 'Fase 4: Selección Múltiple'}</h3>
                <p>${isEn
                    ? 'Choose the option that grammatically completes each sentence.'
                    : 'Elige la opción que completa gramaticalmente cada oración.'}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const selected = examSession.userAnswers.phase4[q.id];
                    return `
                        <div class="exam-question-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${idx + 1} / ${questions.length}</span>
                            </div>
                            <div class="phase4-sentence-box">
                                <div class="phase4-chinese-text">${q.oracion}</div>
                            </div>
                            <div class="phase4-options-list">
                                ${(q.opciones || []).map((opt, optIdx) => {
                                    const letter = String.fromCharCode(65 + optIdx);
                                    const isChosen = selected === opt;
                                    return `
                                        <button type="button" 
                                                class="phase4-opt-btn ${isChosen ? 'selected' : ''}" 
                                                data-q-id="${q.id}" 
                                                data-option="${opt}">
                                            <span class="opt-letter">${letter}</span>
                                            <span class="opt-text">${opt}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 5: Respuesta Libre
// --------------------------------------------------------------------------
const renderPhase5 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase5 || [];
    return `
        <div class="phase-container phase-5-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 5: Free Response' : 'Fase 5: Respuesta Libre'}</h3>
                <p>${isEn
                    ? 'Answer each question in Traditional Chinese according to the scenario.'
                    : 'Responde en chino tradicional a cada pregunta según el escenario.'}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const typed = examSession.userAnswers.phase5[q.id] || '';
                    return `
                        <div class="exam-question-card phase5-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${idx + 1} / ${questions.length}</span>
                            </div>
                            <div class="phase5-scenario-desc">${q.escenario}</div>
                            <div class="phase5-question-box">
                                <div class="phase5-chinese-q">${q.pregunta}</div>
                            </div>
                            <div class="phase5-input-box">
                                <textarea class="form-control phase5-textarea" 
                                          id="p5-input-${q.id}" 
                                          data-q-id="${q.id}" 
                                          rows="2" 
                                          placeholder="請在此輸入你的中文回答...">${typed}</textarea>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 6: Redacción con Palabra Obligatoria
// --------------------------------------------------------------------------
const renderPhase6 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase6?.preguntas || [];
    return `
        <div class="phase-container phase-6-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 6: Writing with Required Word' : 'Fase 6: Redacción con Palabra'}</h3>
                <p>${isEn
                    ? 'Answer each question in a complete Traditional Chinese sentence using the required word.'
                    : 'Responde a cada pregunta en una oración completa usando la palabra obligatoria indicada.'}</p>
            </div>

            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const typed = examSession.userAnswers.phase6[q.id] || '';
                    return `
                        <div class="exam-question-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${idx + 1} / ${questions.length}</span>
                                <span class="q-badge-required"><strong>${q.caracter_asignado}</strong></span>
                            </div>
                            <div class="phase6-q-box">
                                <div class="phase6-chinese-q">${q.pregunta}</div>
                            </div>
                            <div class="phase6-input-box">
                                <input type="text" 
                                       class="form-control phase6-input" 
                                       id="p6-input-${q.id}" 
                                       data-q-id="${q.id}" 
                                       placeholder="${isEn ? `Write a sentence using «${q.caracter_asignado}»...` : `Escribe una oración usando «${q.caracter_asignado}»...`}" 
                                       value="${typed}">
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 7: Comprensión Lectora (Verdadero / Falso)
// --------------------------------------------------------------------------
const renderPhase7 = () => {
    const isEn = isExamEnglish();
    const p7 = examSession.data.phase7 || {};
    const story = p7.historia || '';
    const vfList = p7.verdadero_falso || [];

    return `
        <div class="phase-container phase-7-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 7: Reading Comprehension (True / False)' : 'Fase 7: Comprensión Lectora (Verdadero / Falso)'}</h3>
                <p>${isEn
                    ? 'Read the passage and indicate whether each statement is True or False.'
                    : 'Lee el texto e indica si cada afirmación es Verdadera o Falsa.'}</p>
            </div>

            <div class="phase7-story-card">
                <div class="phase7-story-body">
                    <p class="phase7-story-chinese">${story}</p>
                </div>
            </div>

            <div class="phase-questions-list">
                ${vfList.map((q, idx) => {
                    const chosen = examSession.userAnswers.phase7[q.id];
                    return `
                        <div class="exam-question-card" data-vf-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${idx + 1} / ${vfList.length}</span>
                            </div>
                            <div class="phase7-statement-text">${q.afirmacion}</div>
                            <div class="phase7-vf-buttons">
                                <button type="button" 
                                        class="btn-vf ${chosen === true ? 'selected-true' : ''}" 
                                        data-vf-id="${q.id}" 
                                        data-val="true">
                                    ✓ 是 (${isEn ? 'True' : 'Verdadero'})
                                </button>
                                <button type="button" 
                                        class="btn-vf ${chosen === false ? 'selected-false' : ''}" 
                                        data-vf-id="${q.id}" 
                                        data-val="false">
                                    ✗ 否 (${isEn ? 'False' : 'Falso'})
                                </button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 8: Comprensión Lectora (Opción Múltiple · Historia Nueva)
// --------------------------------------------------------------------------
const renderPhase8 = () => {
    const isEn = isExamEnglish();
    const p8 = examSession.data.phase8 || {};
    const story = p8.historia || '';
    const mcqList = p8.opcion_multiple || [];

    return `
        <div class="phase-container phase-8-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 8: Reading Comprehension (Multiple Choice)' : 'Fase 8: Comprensión Lectora (Opción Múltiple)'}</h3>
                <p>${isEn
                    ? 'Read the new passage and choose the correct answer for each question.'
                    : 'Lee la nueva historia y elige la respuesta correcta para cada pregunta.'}</p>
            </div>

            <div class="phase7-story-card">
                <div class="phase7-story-body">
                    <p class="phase7-story-chinese">${story}</p>
                </div>
            </div>

            <div class="phase-questions-list">
                ${mcqList.map((q, idx) => {
                    const chosen = examSession.userAnswers.phase8[q.id];
                    return `
                        <div class="exam-question-card" data-mcq-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${idx + 1} / ${mcqList.length}</span>
                            </div>
                            <div class="phase7-mcq-prompt">${q.pregunta}</div>
                            <div class="phase4-options-list">
                                ${(q.opciones || []).map((opt, optIdx) => {
                                    const letter = String.fromCharCode(65 + optIdx);
                                    const isChosen = chosen === opt;
                                    return `
                                        <button type="button" 
                                                class="phase4-opt-btn ${isChosen ? 'selected' : ''}" 
                                                data-mcq-id="${q.id}" 
                                                data-option="${opt}">
                                            <span class="opt-letter">${letter}</span>
                                            <span class="opt-text">${opt}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

/**
 * Actualiza solo el contenido de Fase 3 sin perder la posición del scroll.
 */
const refreshPhase3UI = (container) => {
    const contentEl = container.querySelector('#exam-phase-content') || document.getElementById('exam-phase-content');
    if (!contentEl) return;
    contentEl.innerHTML = renderPhase3();
    updateStepperIndicators();
    initPhase3Listeners(container);
};

const placeChipInPhase3Slot = (qId, chipId, word, container) => {
    if (!examSession.userAnswers.phase3) examSession.userAnswers.phase3 = {};
    if (!examSession.userAnswers.phase3_chips) examSession.userAnswers.phase3_chips = {};

    // Si el chip ya estaba en otro hueco, liberarlo primero
    Object.keys(examSession.userAnswers.phase3_chips).forEach(existingQId => {
        if (examSession.userAnswers.phase3_chips[existingQId] === chipId) {
            delete examSession.userAnswers.phase3_chips[existingQId];
            delete examSession.userAnswers.phase3[existingQId];
        }
    });

    examSession.userAnswers.phase3[qId] = word;
    examSession.userAnswers.phase3_chips[qId] = chipId;
    selectedPhase3ChipId = null;
    saveExamState();
    refreshPhase3UI(container);
};

const clearPhase3Slot = (qId, container) => {
    if (examSession.userAnswers.phase3) delete examSession.userAnswers.phase3[qId];
    if (examSession.userAnswers.phase3_chips) delete examSession.userAnswers.phase3_chips[qId];
    saveExamState();
    refreshPhase3UI(container);
};

const initPhase3Listeners = (container) => {
    const bank = examSession.data.phase3?.banco_palabras || [];
    const chipMap = new Map(bank.map(c => [c.chipId, c.word]));

    // 1. Chips del banco (dragstart + click para seleccionar)
    container.querySelectorAll('.phase3-word-chip').forEach(chip => {
        const chipId = chip.dataset.chipId;
        const word = chip.dataset.word;

        chip.addEventListener('dragstart', (e) => {
            if (chip.disabled) return;
            e.dataTransfer.setData('text/plain', JSON.stringify({ chipId, word }));
            e.dataTransfer.effectAllowed = 'move';
            chip.classList.add('dragging');
        });

        chip.addEventListener('dragend', () => {
            chip.classList.remove('dragging');
        });

        chip.addEventListener('click', () => {
            if (chip.disabled) return;
            selectedPhase3ChipId = (selectedPhase3ChipId === chipId) ? null : chipId;
            container.querySelectorAll('.phase3-word-chip').forEach(c => {
                c.classList.toggle('selected', c.dataset.chipId === selectedPhase3ChipId);
            });
        });
    });

    // 2. Huecos inline (.phase3-drop-slot): dragover/drop + drag desde hueco + click para colocar/quitar
    container.querySelectorAll('.phase3-drop-slot').forEach(slot => {
        const qId = parseInt(slot.dataset.qId, 10);

        slot.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            slot.classList.add('drag-over');
        });

        slot.addEventListener('dragleave', () => {
            slot.classList.remove('drag-over');
        });

        slot.addEventListener('drop', (e) => {
            e.preventDefault();
            slot.classList.remove('drag-over');
            try {
                const raw = e.dataTransfer.getData('text/plain');
                if (!raw) return;
                const payload = JSON.parse(raw);
                if (payload && payload.chipId && payload.word) {
                    placeChipInPhase3Slot(qId, payload.chipId, payload.word, container);
                }
            } catch (_) {}
        });

        slot.addEventListener('dragstart', (e) => {
            const currentChipId = examSession.userAnswers.phase3_chips?.[qId];
            const currentWord = examSession.userAnswers.phase3?.[qId];
            if (!currentChipId || !currentWord) {
                e.preventDefault();
                return;
            }
            e.dataTransfer.setData('text/plain', JSON.stringify({ chipId: currentChipId, word: currentWord }));
            e.dataTransfer.effectAllowed = 'move';
        });

        slot.addEventListener('click', () => {
            if (selectedPhase3ChipId && chipMap.has(selectedPhase3ChipId)) {
                placeChipInPhase3Slot(qId, selectedPhase3ChipId, chipMap.get(selectedPhase3ChipId), container);
                return;
            }
            if (examSession.userAnswers.phase3?.[qId]) {
                clearPhase3Slot(qId, container);
            }
        });
    });
};

const initPhaseSpecificListeners = (phaseNum, container) => {
    const retryBtn = container.querySelector('#btn-retry-exam-area');
    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            const areaKey = retryBtn.dataset.area;
            if (areaKey) {
                ensureAreaLoaded(areaKey, { forceRetry: true }).then(() => prefetchNextAIArea(phaseNum));
            }
        });
        return;
    }

    const areaKey = getAreaKeyForPhase(phaseNum);
    if (areaKey && examSession.areaStatus?.[areaKey] !== 'ready') {
        if (examSession.areaStatus?.[areaKey] === 'idle') {
            ensureAreaLoaded(areaKey).then(() => prefetchNextAIArea(phaseNum));
        }
        return;
    }

    if (phaseNum === 1) {
        const isEn = isExamEnglish();
        const questions = examSession.data.phase1 || [];
        if (!examSession.userAnswers.phase1) examSession.userAnswers.phase1 = {};
        if (!examSession.userAnswers.phase1_plays) examSession.userAnswers.phase1_plays = {};

        questions.forEach((q) => {
            const playBtn = container.querySelector(`#btn-listening-play-${q.id}`);
            const badgeEl = container.querySelector(`#listening-plays-badge-${q.id}`);
            const textEl = playBtn?.querySelector('.listening-btn-text');
            const used = Number(examSession.userAnswers.phase1_plays[q.id] || 0);
            const remaining = Math.max(0, MAX_LISTENING_PLAYS - used);

            const enableIfReady = () => {
                if (!playBtn) return;
                if (remaining <= 0) {
                    playBtn.disabled = true;
                    if (textEl) textEl.textContent = isEn ? 'No replays left' : 'Sin repeticiones';
                } else {
                    playBtn.disabled = false;
                    if (textEl) textEl.textContent = isEn ? 'Play Audio' : 'Escuchar Audio';
                }
            };

            if (remaining > 0 && window.AppTTS && typeof window.AppTTS.preloadSequence === 'function') {
                window.AppTTS.preloadSequence(q.turnos || [], { rate: 1.0 }).finally(enableIfReady);
            } else {
                enableIfReady();
            }

            playBtn?.addEventListener('click', async () => {
                const curUsed = Number(examSession.userAnswers.phase1_plays[q.id] || 0);
                if (curUsed >= MAX_LISTENING_PLAYS) return;

                const nextUsed = curUsed + 1;
                const nextRem = Math.max(0, MAX_LISTENING_PLAYS - nextUsed);
                examSession.userAnswers.phase1_plays[q.id] = nextUsed;
                saveExamState();

                if (badgeEl) {
                    badgeEl.textContent = `${nextRem}/${MAX_LISTENING_PLAYS}`;
                    badgeEl.classList.toggle('is-exhausted', nextRem <= 0);
                }

                playBtn.disabled = true;
                if (textEl) textEl.textContent = isEn ? 'Playing...' : 'Reproduciendo...';

                if (window.AppTTS && typeof window.AppTTS.speakSequence === 'function') {
                    await window.AppTTS.speakSequence(q.turnos || [], { rate: 1.0, buttonEl: playBtn });
                }

                if (nextRem <= 0) {
                    playBtn.disabled = true;
                    if (textEl) textEl.textContent = isEn ? 'No replays left' : 'Sin repeticiones';
                } else {
                    playBtn.disabled = false;
                    if (textEl) textEl.textContent = isEn ? 'Replay Audio' : 'Volver a escuchar';
                }
            });
        });

        container.querySelectorAll('.listening-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const qId = parseInt(btn.dataset.listeningId, 10);
                const opt = btn.dataset.option;
                examSession.userAnswers.phase1[qId] = opt;
                saveExamState();

                const card = btn.closest('.exam-question-card');
                card.querySelectorAll('.listening-opt-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 2) {
        container.querySelectorAll('.phase2-pinyin-input').forEach(input => {
            if (typeof window.attachPinyinToneInput === 'function') {
                window.attachPinyinToneInput(input);
            }
            input.addEventListener('input', (e) => {
                const qId = parseInt(input.dataset.qId, 10);
                examSession.userAnswers.phase2[qId] = e.target.value;
                saveExamState();
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 3) {
        initPhase3Listeners(container);
    } else if (phaseNum === 4) {
        container.querySelectorAll('.phase4-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const qId = parseInt(btn.dataset.qId, 10);
                const opt = btn.dataset.option;
                examSession.userAnswers.phase4[qId] = opt;
                saveExamState();

                const card = btn.closest('.exam-question-card');
                card.querySelectorAll('.phase4-opt-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 5) {
        container.querySelectorAll('.phase5-textarea').forEach(textarea => {
            textarea.addEventListener('input', (e) => {
                const qId = parseInt(textarea.dataset.qId, 10);
                examSession.userAnswers.phase5[qId] = e.target.value;
                saveExamState();
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 6) {
        container.querySelectorAll('.phase6-input').forEach(input => {
            input.addEventListener('input', (e) => {
                const qId = parseInt(input.dataset.qId, 10);
                examSession.userAnswers.phase6[qId] = e.target.value;
                saveExamState();
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 7) {
        container.querySelectorAll('.btn-vf').forEach(btn => {
            btn.addEventListener('click', () => {
                const vfId = parseInt(btn.dataset.vfId, 10);
                const val = btn.dataset.val === 'true';
                examSession.userAnswers.phase7[vfId] = val;
                saveExamState();

                const card = btn.closest('.exam-question-card');
                card.querySelectorAll('.btn-vf').forEach(b => {
                    b.classList.remove('selected-true', 'selected-false');
                });
                btn.classList.add(val ? 'selected-true' : 'selected-false');
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 8) {
        container.querySelectorAll('.phase4-opt-btn[data-mcq-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const mcqId = parseInt(btn.dataset.mcqId, 10);
                const opt = btn.dataset.option;
                examSession.userAnswers.phase8[mcqId] = opt;
                saveExamState();

                const card = btn.closest('.exam-question-card');
                card.querySelectorAll('.phase4-opt-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                updateStepperIndicators();
            });
        });
    }
};

const updateStepperIndicators = () => {
    document.querySelectorAll('.exam-step-btn').forEach(btn => {
        const num = parseInt(btn.dataset.phase, 10);
        const status = getPhaseAnsweredStatus(num);
        const labelEl = btn.querySelector('.step-label');
        if (labelEl) labelEl.textContent = status.label;
        btn.classList.toggle('completed', status.completed);
    });

    const footerSpan = document.querySelector('.exam-footer-info span');
    if (footerSpan) {
        footerSpan.textContent = getPhaseProgressSummary(examSession.currentPhase);
    }
};

// --------------------------------------------------------------------------
// PANTALLA DE RESULTADOS (Fases 1..8)
// --------------------------------------------------------------------------
const renderExamResults = (container) => {
    const isEn = isExamEnglish();
    const res = examSession.results;
    if (!res) {
        container.innerHTML = `<p>${isEn ? 'No results available.' : 'No hay resultados disponibles.'}</p>`;
        return;
    }

    const { scores, details, aiSummary } = res;
    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7, 8];
    const isPassing = scores.percentage >= 60;
    const firstReviewPhase = activePhases[0] || 1;

    container.innerHTML = `
        <div class="exam-results-container">
            <div class="exam-score-hero ${isPassing ? 'passing' : 'failing'}">
                <div class="score-badge">${isPassing
                    ? (isEn ? "Exam Passed!" : "¡Examen Aprobado!")
                    : (isEn ? "Needs Practice" : "Requiere Refuerzo")}</div>
                <div class="score-circle">
                    <span class="score-number">${scores.percentage}%</span>
                    <span class="score-points">${scores.totalPoints} / ${scores.maxPoints} pts</span>
                </div>
                <p class="score-feedback-text">${aiSummary}</p>
                <div class="results-actions">
                    <button class="btn btn-primary" id="btn-configure-new-exam">
                        ${isEn ? 'New Exam' : 'Nuevo examen'}
                    </button>
                    <button class="btn btn-secondary" id="btn-review-library">
                        ${isEn ? 'Go to Library' : 'Ir a la Biblioteca'}
                    </button>
                </div>
            </div>

            <div class="exam-breakdown-cards">
                ${activePhases.map(num => {
                    const sc = scores[`phase${num}`] || 0;
                    const mx = scores.maxByPhase?.[num] || 0;
                    return `
                        <div class="breakdown-card">
                            <div class="b-phase">${getPhaseName(num)}</div>
                            <div class="b-score">${sc} / ${mx} pts</div>
                        </div>
                    `;
                }).join('')}
            </div>

            <div class="exam-review-section">
                <h3 class="review-title">${isEn ? 'Detailed Answer Review' : 'Revisión Detallada de Respuestas'}</h3>
                <div class="review-tabs">
                    ${activePhases.map((num, idx) => `
                        <button class="review-tab-btn ${idx === 0 ? 'active' : ''}" data-review-phase="${num}">
                            ${isEn ? `Phase ${num}` : `Fase ${num}`}
                        </button>
                    `).join('')}
                </div>
                <div class="review-phase-details" id="review-phase-details">
                    ${renderReviewPhaseContent(firstReviewPhase, details)}
                </div>
            </div>
        </div>
    `;

    document.getElementById('btn-configure-new-exam')?.addEventListener('click', () => {
        examSession.status = 'idle';
        examSession.results = null;
        saveExamState();
        renderExam();
    });
    document.getElementById('btn-review-library')?.addEventListener('click', () => {
        navigateTo('biblioteca');
    });

    const attachReviewListeningHandlers = () => {
        container.querySelectorAll('.review-listening-play-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const qId = parseInt(btn.dataset.reviewListeningId, 10);
                const item = (details.phase1 || []).find(i => i.id === qId);
                if (item && window.AppTTS && typeof window.AppTTS.speakSequence === 'function') {
                    window.AppTTS.speakSequence(item.turnos || [], { rate: 1.0, buttonEl: btn });
                }
            });
        });
    };
    attachReviewListeningHandlers();

    container.querySelectorAll('.review-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            container.querySelectorAll('.review-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const phase = parseInt(btn.dataset.reviewPhase, 10);
            const reviewContainer = document.getElementById('review-phase-details');
            if (reviewContainer) {
                reviewContainer.innerHTML = renderReviewPhaseContent(phase, details);
                attachReviewListeningHandlers();
            }
        });
    });
};

const renderReviewPhaseContent = (phaseNum, details) => {
    const isEn = isExamEnglish();
    switch (phaseNum) {
        case 1:
            return (details.phase1 || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${idx + 1}. ${item.pregunta}</span>
                        <span class="review-status">${item.isCorrect
                            ? (isEn ? "✓ Correct (+1)" : "✓ Correcto (+1)")
                            : (isEn ? "✗ Incorrect (0)" : "✗ Incorrecto (0)")}</span>
                    </div>
                    <div class="review-listening-transcript">
                        <div class="review-transcript-header">
                            <strong>${isEn ? 'Transcript:' : 'Transcripción:'}</strong>
                            <button type="button" class="btn btn-secondary btn-sm review-listening-play-btn" data-review-listening-id="${item.id}">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                                <span>${isEn ? 'Listen again' : 'Escuchar de nuevo'}</span>
                            </button>
                        </div>
                        ${(item.turnos || []).map(t => `
                            <div class="review-transcript-line">
                                <span class="transcript-speaker">${t.genero === 'male' ? '👨' : '👩'} ${t.hablante || 'A'}:</span>
                                <span class="transcript-chinese">${t.texto}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your answer:' : 'Tu respuesta:'} <strong>${item.userAnswer}</strong></div>
                        <div>${isEn ? 'Correct answer:' : 'Respuesta correcta:'} <strong style="color:var(--accent);">${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

        case 2:
            return (details.phase2 || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${idx + 1}. <strong style="font-size:1.2rem; font-family:var(--font-chinese);">${item.hanzi}</strong></span>
                        <span class="review-status">${item.isCorrect
                            ? (isEn ? "✓ Correct (+1)" : "✓ Correcto (+1)")
                            : (isEn ? "✗ Incorrect (0)" : "✗ Incorrecto (0)")}</span>
                    </div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your Pinyin:' : 'Tu Pinyin:'} <code>${item.userAnswer}</code></div>
                        <div>${isEn ? 'Expected Pinyin:' : 'Pinyin esperado:'} <code>${item.correctAnswer}</code></div>
                    </div>
                </div>
            `).join('');

        case 3:
            return (details.phase3 || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${idx + 1}. ${item.oracion}</span>
                        <span class="review-status">${item.isCorrect ? '✓ +1' : '✗ 0'}</span>
                    </div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your answer:' : 'Tu respuesta:'} <strong>${item.userAnswer}</strong></div>
                        <div>${isEn ? 'Correct answer:' : 'Respuesta correcta:'} <strong style="color:var(--accent);">${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

        case 4:
            return (details.phase4 || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${idx + 1}. ${item.oracion}</span>
                        <span class="review-status">${item.isCorrect ? '✓ +1' : '✗ 0'}</span>
                    </div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your choice:' : 'Tu elección:'} <strong>${item.userAnswer}</strong></div>
                        <div>${isEn ? 'Correct option:' : 'Opción correcta:'} <strong style="color:var(--accent);">${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

        case 5:
            return (details.phase5 || []).map((item, idx) => `
                <div class="review-item ${item.eval.puntaje >= 1 ? 'correct' : item.eval.puntaje > 0 ? 'partial' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${idx + 1}. ${item.escenario}</span>
                        <span class="review-status">${item.eval.puntaje} / 1 pt</span>
                    </div>
                    <div class="review-q-prompt">${item.pregunta}</div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your answer:' : 'Tu respuesta:'} <strong style="font-family:var(--font-chinese);">${item.userAnswer}</strong></div>
                    </div>
                    <div class="review-ai-feedback">
                        <p><strong>${isEn ? 'Feedback:' : 'Comentario:'}</strong> ${item.eval.comentario || (isEn ? 'Evaluated.' : 'Evaluado.')}</p>
                        ${item.eval.correccion_sugerida ? `
                            <p><strong>${isEn ? 'Model answer:' : 'Sugerencia:'}</strong> <span style="font-family:var(--font-chinese); font-size:1.05rem;">${item.eval.correccion_sugerida}</span></p>
                        ` : ''}
                    </div>
                </div>
            `).join('');

        case 6:
            return (details.phase6 || []).map((item, idx) => `
                <div class="review-item ${item.eval.puntaje >= 1 ? 'correct' : item.eval.puntaje > 0 ? 'partial' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${idx + 1}. <strong style="color:var(--accent); font-size:1.1rem;">${item.caracter_asignado}</strong></span>
                        <span class="review-status">${item.eval.puntaje} / 1 pt</span>
                    </div>
                    <div class="review-q-prompt">${item.pregunta}</div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your sentence:' : 'Tu oración:'} <strong style="font-family:var(--font-chinese);">${item.userAnswer}</strong></div>
                    </div>
                    <div class="review-ai-feedback">
                        <p><strong>${isEn ? 'Feedback:' : 'Comentario:'}</strong> ${item.eval.comentario || (isEn ? 'Evaluated.' : 'Evaluado.')}</p>
                        ${item.eval.correccion_sugerida ? `
                            <p><strong>${isEn ? 'Model answer:' : 'Sugerencia:'}</strong> <span style="font-family:var(--font-chinese); font-size:1.05rem;">${item.eval.correccion_sugerida}</span></p>
                        ` : ''}
                    </div>
                </div>
            `).join('');

        case 7:
            return (details.phase7 || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${idx + 1}. ${item.afirmacion}</span>
                        <span class="review-status">${item.isCorrect ? '✓ +1' : '✗ 0'}</span>
                    </div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your answer:' : 'Tu respuesta:'} <strong>${item.userAnswer}</strong></div>
                        <div>${isEn ? 'Correct answer:' : 'Respuesta correcta:'} <strong style="color:var(--accent);">${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

        case 8:
            return (details.phase8 || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${idx + 1}. ${item.pregunta}</span>
                        <span class="review-status">${item.isCorrect ? '✓ +1' : '✗ 0'}</span>
                    </div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your choice:' : 'Tu elección:'} <strong>${item.userAnswer}</strong></div>
                        <div>${isEn ? 'Correct option:' : 'Opción correcta:'} <strong style="color:var(--accent);">${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

        default:
            return '';
    }
};

const initExamMode = () => {
    loadExamState();
    renderExam();
};

window.initExamMode = initExamMode;
window.renderExam = renderExam;
