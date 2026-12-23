/**
 * =====================================================
 * AppChino (Formosa Notes) — js/exam.js
 * Evaluador General de Chino Mandarín ACCC (Local-First)
 *
 * - 0% IA en la generación de preguntas: bancos JSON modulares
 *   en data/accc/ (0 ms, 0 tokens) + generadores locales desde data/core.json.
 * - Evaluación híbrida en 2 capas para Producción Auténtica:
 *     1. Capa local instantánea: palabras obligatorias + SyntaxEngine
 *        + respuestas modelo con TTS + rúbrica interactiva de autoevaluación.
 *     2. Capa IA opcional (1 micro-llamada bajo demanda): evaluateExamAIAnswers.
 * - Preserva el selector dual superior (TOCFL Band A | Clase (ACCC)).
 * =====================================================
 */

(() => {
    const EXAM_STORAGE_KEY = 'appchino_exam_state_v5';
    const EXAM_PREFS_STORAGE_KEY = 'appchino_exam_prefs_v5';
    const ACCC_HISTORY_STORAGE_KEY = 'appchino_accc_exam_history_v1';
    const EXAM_SIM_MODE_KEY = 'appchino_exam_mode_v1';
    const MAX_LISTENING_PLAYS = 2;

    const AREA_ORDER = ['escucha', 'lexico', 'gramatica', 'lectura', 'produccion'];

    const DEFAULT_COUNTS_BY_LENGTH = {
        corto: {
            listeningMcq: 2, listeningDictation: 2,
            pinyin: 5, classifiers: 4,
            clozeDrag: 3, sentenceScramble: 3, errorSpotting: 2,
            dialogueComplete: 2, readingVF: 1, readingMcq: 1,
            writingPrompts: 1
        },
        medio: {
            listeningMcq: 3, listeningDictation: 3,
            pinyin: 8, classifiers: 6,
            clozeDrag: 4, sentenceScramble: 4, errorSpotting: 3,
            dialogueComplete: 3, readingVF: 1, readingMcq: 1,
            writingPrompts: 2
        },
        largo: {
            listeningMcq: 4, listeningDictation: 4,
            pinyin: 12, classifiers: 8,
            clozeDrag: 6, sentenceScramble: 6, errorSpotting: 4,
            dialogueComplete: 4, readingVF: 2, readingMcq: 2,
            writingPrompts: 3
        }
    };

    const DEFAULT_EXAM_PREFS = {
        selectedLessons: [1],
        includeUnassigned: false,
        areas: {
            escucha: true,
            lexico: true,
            gramatica: true,
            lectura: true,
            produccion: true
        },
        lengthMode: 'medio', // 'corto' | 'medio' | 'largo'
        difficulty: 'estandar' // 'basico' | 'estandar' | 'avanzado'
    };

    let examPrefs = JSON.parse(JSON.stringify(DEFAULT_EXAM_PREFS));
    let acccManifestCache = null;
    let acccBanksCache = new Map();
    let acccManifestPromise = null;
    let selectedClozeChipId = null;
    let activeSortableInstances = [];

    const getSrsWeakHanziSet = () => {
        const weak = new Set();
        if (typeof window === 'undefined' || !window.AppSRS || typeof getAllWords !== 'function') return weak;
        const allWords = getAllWords();
        allWords.forEach(w => {
            if (!w || !w.id || !w.tradicional) return;
            const stP = window.AppSRS.getCardSkillState(w.id, 'production');
            const stL = window.AppSRS.getCardSkillState(w.id, 'listening');
            const isWeak = window.AppSRS.isCardFriction(w.id)
                || stP.lastRating === 'again'
                || stL.lastRating === 'again'
                || stP.status === 'learning'
                || stL.status === 'learning'
                || (stP.lapses || 0) > 0
                || (stL.lapses || 0) > 0;
            if (isWeak) {
                weak.add(w.tradicional.trim());
            }
        });
        return weak;
    };

    const itemMatchesWeakSrs = (item, weakSet) => {
        if (!weakSet || weakSet.size === 0 || !item) return false;
        const targets = item.targetWords || (item.hanzi ? [item.hanzi] : []);
        return targets.some(w => weakSet.has(String(w || '').trim()));
    };

    const openStudyModeDue = () => {
        try {
            localStorage.setItem('appchino_study_only_unmastered_v1', 'true');
        } catch (_) {}
        if (typeof window.navigateTo === 'function') {
            window.navigateTo('estudio');
        }
        if (typeof window.initStudyMode === 'function') {
            window.initStudyMode(['todas']);
        }
    };

    const destroyScrambleSortables = () => {
        activeSortableInstances.forEach(inst => {
            try { inst.destroy(); } catch (_) {}
        });
        activeSortableInstances = [];
    };

    let examSession = createEmptySession();

    function createEmptySession() {
        return {
            status: 'idle', // 'idle' | 'loading' | 'active' | 'completed'
            currentArea: 'escucha',
            activeAreas: [...AREA_ORDER],
            config: JSON.parse(JSON.stringify(DEFAULT_EXAM_PREFS)),
            data: {
                listeningMcq: [],
                listeningDictation: [],
                pinyin: [],
                classifiers: [],
                cloze: { preguntas: [], banco_palabras: [] },
                sentenceScramble: [],
                errorSpotting: [],
                dialogueComplete: [],
                readingVF: [],
                readingMcq: [],
                writingPrompts: []
            },
            answers: {
                listeningMcq: {},
                listeningMcqPlays: {},
                listeningDictation: {},      // id -> string
                listeningDictationMode: {},  // id -> 'hanzi' | 'pinyin'
                pinyin: {},
                classifiers: {},             // id -> optionIdx
                cloze: {},                   // qId -> word
                clozeChips: {},              // qId -> chipId
                sentenceScramble: {},        // id -> Array<number> (indices into shuffledChips)
                errorSpotting: {},           // id -> { segmentIdx: number|null, correctionIdx: number|null }
                dialogueComplete: {},        // id -> optionIdx
                readingVF: {},               // qId -> boolean
                readingMcq: {},              // qId -> optionIdx
                writingPrompts: {}           // id -> string
            },
            results: null,
            aiEvalState: 'idle', // 'idle' | 'loading' | 'done' | 'error'
            aiEvalError: '',
            srsSynced: false
        };
    }

    // ----------------------------------------------------------
    // Helpers
    // ----------------------------------------------------------
    const tExam = (key, params) => (typeof I18N !== 'undefined' && typeof I18N.t === 'function')
        ? I18N.t('exam.' + key, params)
        : key;

    const escapeHtml = (str) => {
        if (str === undefined || str === null) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    };

    const getLocalizedText = (obj) => {
        if (!obj) return '';
        if (typeof obj === 'string') return obj;
        const lang = (typeof I18N !== 'undefined' && typeof I18N.getLanguage === 'function') ? I18N.getLanguage() : 'es';
        return obj[lang] || obj.es || obj.en || Object.values(obj)[0] || '';
    };

    const getLocalizedArray = (obj) => {
        if (!obj) return [];
        if (Array.isArray(obj)) return obj;
        const lang = (typeof I18N !== 'undefined' && typeof I18N.getLanguage === 'function') ? I18N.getLanguage() : 'es';
        const arr = obj[lang] || obj.es || obj.en;
        return Array.isArray(arr) ? arr : [];
    };

    const shuffleArray = (array) => {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    };

    const stripHanziPunct = (str) =>
        String(str || '').replace(/[\s，。？！、；：「」『』（）(),.?!;:'"“”‘’—–-]/g, '');

    const normalizePinyinComparison = (str) => {
        if (!str) return '';
        return String(str)
            .toLowerCase()
            .replace(/[,.?!;:'"“”‘’—–]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    };

    const verifyPinyinAnswer = (expectedPinyin, userAnswer) => {
        const normUser = normalizePinyinComparison(userAnswer);
        if (!normUser) return false;
        const alternatives = String(expectedPinyin || '').split('/').map(a => normalizePinyinComparison(a));
        return alternatives.includes(normUser);
    };

    const getCountsConfig = (prefs = examPrefs) => {
        const baseTable = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.exam?.countsByLength) || DEFAULT_COUNTS_BY_LENGTH;
        return Object.assign({}, baseTable[prefs.lengthMode] || baseTable.medio || DEFAULT_COUNTS_BY_LENGTH.medio);
    };

    const getAreaCounts = (prefs = examPrefs) => {
        const c = getCountsConfig(prefs);
        return {
            escucha: (c.listeningMcq || 0) + (c.listeningDictation || 0),
            lexico: (c.pinyin || 0) + (c.classifiers || 0),
            gramatica: (c.clozeDrag || 0) + (c.sentenceScramble || 0) + (c.errorSpotting || 0),
            lectura: (c.dialogueComplete || 0) + (c.readingVF || 0) + (c.readingMcq || 0),
            produccion: c.writingPrompts || 0
        };
    };

    const computeActiveAreas = (areas = examPrefs.areas) => {
        const list = AREA_ORDER.filter(k => Boolean(areas[k]));
        return list.length > 0 ? list : ['lexico'];
    };

    // ----------------------------------------------------------
    // Persistence (Prefs, Session, Anti-repetition History)
    // ----------------------------------------------------------
    const loadExamPrefs = () => {
        try {
            const raw = localStorage.getItem(EXAM_PREFS_STORAGE_KEY);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return;

            const availableLessons = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getAvailableLessons === 'function')
                ? APP_CONFIG.getAvailableLessons()
                : ((typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.items) || []);
            const validNums = new Set(availableLessons.map(l => Number(l.number)));

            if (Array.isArray(parsed.selectedLessons) && parsed.selectedLessons.length > 0) {
                const filtered = parsed.selectedLessons.map(Number).filter(n => validNums.size === 0 ? n >= 1 : validNums.has(n));
                if (filtered.length > 0) examPrefs.selectedLessons = filtered;
            }
            if (typeof parsed.includeUnassigned === 'boolean') examPrefs.includeUnassigned = parsed.includeUnassigned;
            if (['corto', 'medio', 'largo'].includes(parsed.lengthMode)) examPrefs.lengthMode = parsed.lengthMode;
            if (['basico', 'estandar', 'avanzado'].includes(parsed.difficulty)) examPrefs.difficulty = parsed.difficulty;
            if (parsed.areas && typeof parsed.areas === 'object') {
                examPrefs.areas = {
                    escucha: parsed.areas.escucha !== false,
                    lexico: parsed.areas.lexico !== false,
                    gramatica: parsed.areas.gramatica !== false,
                    lectura: parsed.areas.lectura !== false,
                    produccion: parsed.areas.produccion !== false
                };
                if (!Object.values(examPrefs.areas).some(Boolean)) {
                    examPrefs.areas.lexico = true;
                }
            }
        } catch (e) {
            console.warn('Exam: could not load prefs:', e);
        }
    };

    const saveExamPrefs = () => {
        try {
            localStorage.setItem(EXAM_PREFS_STORAGE_KEY, JSON.stringify(examPrefs));
        } catch (e) {
            console.warn('Exam: could not save prefs:', e);
        }
    };

    const loadExamState = () => {
        loadExamPrefs();
        try {
            const raw = sessionStorage.getItem(EXAM_STORAGE_KEY);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (parsed && parsed.status && parsed.data && parsed.answers) {
                examSession = Object.assign(createEmptySession(), parsed);
                if (!Array.isArray(examSession.activeAreas) || examSession.activeAreas.length === 0) {
                    examSession.activeAreas = computeActiveAreas(examSession.config?.areas || examPrefs.areas);
                }
                if (examSession.status === 'loading') {
                    examSession.status = 'idle';
                }
            }
        } catch (e) {
            console.warn('Exam: could not load session state:', e);
        }
    };

    const saveExamState = () => {
        try {
            sessionStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(examSession));
        } catch (e) {
            console.warn('Exam: could not save session state:', e);
        }
    };

    const loadAcccHistory = () => {
        try {
            const raw = localStorage.getItem(ACCC_HISTORY_STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    return {
                        itemStats: parsed.itemStats && typeof parsed.itemStats === 'object' ? parsed.itemStats : {},
                        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : []
                    };
                }
            }
        } catch (_) {}
        return { itemStats: {}, attempts: [] };
    };

    const saveAcccHistory = (hist) => {
        try {
            localStorage.setItem(ACCC_HISTORY_STORAGE_KEY, JSON.stringify(hist));
        } catch (e) {
            console.warn('Exam: could not save ACCC history:', e);
        }
    };

    const getExamSimulatorMode = () => {
        try {
            const saved = localStorage.getItem(EXAM_SIM_MODE_KEY);
            if (saved === 'accc' || saved === 'tocfl') return saved;
        } catch (_) {}
        return 'tocfl';
    };

    const setExamSimulatorMode = (mode) => {
        try {
            localStorage.setItem(EXAM_SIM_MODE_KEY, mode === 'accc' ? 'accc' : 'tocfl');
        } catch (_) {}
    };

    // ----------------------------------------------------------
    // Local JSON Bank Loading (Lazy + Cached, 0 AI)
    // ----------------------------------------------------------
    const ensureAcccManifestLoaded = async () => {
        if (acccManifestCache) return acccManifestCache;
        if (acccManifestPromise) return acccManifestPromise;

        const manifestPath = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.exam?.manifestPath)
            ? APP_CONFIG.exam.manifestPath
            : 'data/accc/manifest.json';
        const ver = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.app?.dataVersion) || '';
        const withVer = (p) => ver ? `${p}?v=${encodeURIComponent(ver)}` : p;

        acccManifestPromise = fetch(withVer(manifestPath), { cache: 'default' })
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status} loading ${manifestPath}`);
                return res.json();
            })
            .then(data => {
                acccManifestCache = data;
                return data;
            })
            .catch(err => {
                acccManifestPromise = null;
                throw err;
            });

        return acccManifestPromise;
    };

    const loadAcccBanksForLessons = async (selectedLessons = [1]) => {
        const manifest = await ensureAcccManifestLoaded();
        const ver = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.app?.dataVersion) || '';
        const withVer = (p) => ver ? `${p}?v=${encodeURIComponent(ver)}` : p;
        const targetSet = new Set(selectedLessons.map(Number));
        const entries = (manifest.banks || []).filter(b => targetSet.has(Number(b.lesson)));

        // If selected lessons have no bank yet (e.g., L11), fall back gracefully to latest available banks <= max selected
        const entriesToLoad = entries.length > 0
            ? entries
            : (manifest.banks || []).filter(b => Number(b.lesson) <= Math.max(...targetSet, 10)).slice(-2);

        const loaded = [];
        await Promise.all(entriesToLoad.map(async (entry) => {
            if (acccBanksCache.has(entry.id)) {
                loaded.push(acccBanksCache.get(entry.id));
                return;
            }
            try {
                const res = await fetch(withVer(entry.path), { cache: 'default' });
                if (!res.ok) return;
                const json = await res.json();
                acccBanksCache.set(entry.id, json);
                loaded.push(json);
            } catch (e) {
                console.warn(`Could not load ACCC bank ${entry.path}:`, e);
            }
        }));
        return loaded;
    };

    const pickAcccItems = (pool, count, difficulty = 'estandar', itemStats = {}) => {
        if (!Array.isArray(pool) || pool.length === 0 || count <= 0) return [];
        const adjOrder = {
            basico: ['basico', 'estandar', 'avanzado'],
            estandar: ['estandar', 'basico', 'avanzado'],
            avanzado: ['avanzado', 'estandar', 'basico']
        };
        const order = adjOrder[difficulty] || adjOrder.estandar;
        const weakSet = getSrsWeakHanziSet();

        const scoreHistory = (item) => {
            const st = itemStats[item.id];
            const isWeak = itemMatchesWeakSrs(item, weakSet) ? 0 : 1;
            if (!st) return { bucket: isWeak === 0 ? 0 : 1, time: 0 };               // Weak unseen, then unseen
            if (st.lastCorrect === false) return { bucket: 2, time: st.lastSeenAt || 0 }; // Missed
            if (isWeak === 0) return { bucket: 2, time: st.lastSeenAt || 0 };        // Weak in SRS
            return { bucket: 3, time: st.lastSeenAt || 0 };                          // Mastered oldest-first
        };

        const picked = [];
        const usedIds = new Set();

        for (const diff of order) {
            if (picked.length >= count) break;
            const tier = shuffleArray(pool.filter(it => it && !usedIds.has(it.id) && (it.difficulty || 'estandar') === diff));
            tier.sort((a, b) => {
                const sA = scoreHistory(a);
                const sB = scoreHistory(b);
                if (sA.bucket !== sB.bucket) return sA.bucket - sB.bucket;
                return sA.time - sB.time;
            });
            for (const item of tier) {
                if (picked.length >= count) break;
                usedIds.add(item.id);
                picked.push(item);
            }
        }
        return picked;
    };

    // ----------------------------------------------------------
    // Local Core.json Pools & Deterministic Generators
    // ----------------------------------------------------------
    const getExamPools = (prefs = examPrefs) => {
        const selectedSet = new Set((prefs.selectedLessons || [1]).map(Number));
        const maxSelectedLesson = selectedSet.size > 0 ? Math.max(...selectedSet) : 1;
        const allWords = (typeof getAllWords === 'function') ? getAllWords() : [];
        const allStructs = (typeof getAllStructures === 'function') ? getAllStructures() : [];

        const focusWords = allWords.filter(w => {
            const lNum = Number(w.leccion);
            if (lNum && selectedSet.has(lNum)) return true;
            if (!w.leccion && !(w.tocfl && w.tocfl.band) && prefs.includeUnassigned) return true;
            return false;
        });

        const supportWords = allWords.filter(w => {
            const lNum = Number(w.leccion);
            return Boolean(lNum && lNum <= maxSelectedLesson && !selectedSet.has(lNum));
        });

        const focusStructures = allStructs.filter(s => {
            const lNum = Number(s.leccion);
            if (lNum && selectedSet.has(lNum)) return true;
            if (!s.leccion && !(s.tocfl && s.tocfl.band) && prefs.includeUnassigned) return true;
            return false;
        });

        return { focusWords, supportWords, allWords, focusStructures, maxSelectedLesson };
    };

    const generatePinyinLocal = (focusWords = [], supportWords = [], count = 8, difficulty = 'estandar') => {
        if (count <= 0) return [];
        const weakSet = getSrsWeakHanziSet();
        const validFocus = focusWords.filter(w => w.tradicional && w.pinyin);
        const validSupport = supportWords.filter(w => w.tradicional && w.pinyin);

        const weakFocus = shuffleArray(validFocus.filter(w => weakSet.has(w.tradicional.trim())));
        const weakSupport = shuffleArray(validSupport.filter(w => weakSet.has(w.tradicional.trim())));

        let orderedPool = [];
        if (difficulty === 'basico') {
            orderedPool = [
                ...weakFocus,
                ...shuffleArray(validFocus.filter(w => w.tradicional.trim().length <= 2)),
                ...shuffleArray(validFocus.filter(w => w.tradicional.trim().length > 2)),
                ...weakSupport,
                ...shuffleArray(validSupport)
            ];
        } else if (difficulty === 'avanzado') {
            orderedPool = [
                ...weakFocus,
                ...shuffleArray(validFocus.filter(w => w.tradicional.trim().length >= 2)),
                ...shuffleArray(validFocus.filter(w => w.tradicional.trim().length < 2)),
                ...weakSupport,
                ...shuffleArray(validSupport.filter(w => w.tradicional.trim().length >= 2)),
                ...shuffleArray(validSupport)
            ];
        } else {
            orderedPool = [...weakFocus, ...shuffleArray(validFocus), ...weakSupport, ...shuffleArray(validSupport)];
        }

        const picked = [];
        const seen = new Set();
        for (const w of orderedPool) {
            if (picked.length >= count) break;
            const hz = w.tradicional.trim();
            if (seen.has(hz)) continue;
            seen.add(hz);
            picked.push({
                id: `py_${w.id || hz}`,
                hanzi: hz,
                pinyin: w.pinyin.trim(),
                zhuyin: w.zhuyin || '',
                targetWords: [hz]
            });
        }
        return picked;
    };

    const generateClassifiersLocal = (focusWords = [], supportWords = [], allWords = [], count = 6) => {
        if (count <= 0) return [];
        const lookup = (id) => (typeof getWordById === 'function' ? getWordById(id) : allWords.find(w => w.id === id));

        // Build global pool of real classifiers from core.json
        const allClfsMap = new Map();
        allWords.forEach(w => {
            if (w && w.categoria === 'M' && (w.tradicional || '').trim()) {
                const hz = w.tradicional.trim();
                if (!allClfsMap.has(hz)) allClfsMap.set(hz, w);
            }
        });
        const allClfChars = Array.from(allClfsMap.keys());
        if (allClfChars.length < 4) return [];

        const weakSet = getSrsWeakHanziSet();
        const isWeakNoun = (w) => weakSet.has(w.tradicional.trim());
        const focusNouns = focusWords.filter(w => w && w.categoria === 'N' && w.clasificador && (w.tradicional || '').trim());
        const supportNouns = supportWords.filter(w => w && w.categoria === 'N' && w.clasificador && (w.tradicional || '').trim());
        const candidates = [
            ...shuffleArray(focusNouns.filter(isWeakNoun)),
            ...shuffleArray(focusNouns.filter(w => !isWeakNoun(w))),
            ...shuffleArray(supportNouns.filter(isWeakNoun)),
            ...shuffleArray(supportNouns.filter(w => !isWeakNoun(w)))
        ];

        const items = [];
        const seenNouns = new Set();
        for (const noun of candidates) {
            if (items.length >= count) break;
            const nounHz = noun.tradicional.trim();
            if (seenNouns.has(nounHz)) continue;

            const clfWord = lookup(noun.clasificador);
            const correctClf = clfWord ? (clfWord.tradicional || '').trim() : '';
            if (!correctClf) continue;

            const distractors = shuffleArray(allClfChars.filter(c => c !== correctClf)).slice(0, 3);
            if (distractors.length < 3) continue;

            const opts = shuffleArray([correctClf, ...distractors]);
            const ansIdx = opts.indexOf(correctClf);
            const nounMeaning = (typeof I18N !== 'undefined' && typeof I18N.getWordMeaning === 'function')
                ? I18N.getWordMeaning(noun)
                : '';

            seenNouns.add(nounHz);
            items.push({
                id: `clf_${noun.id || nounHz}`,
                noun: nounHz,
                nounPinyin: noun.pinyin || '',
                nounMeaning,
                correctClf,
                correctClfPinyin: clfWord.pinyin || '',
                opciones: opts,
                respuesta_correcta: ansIdx,
                targetWords: [nounHz, correctClf]
            });
        }
        return items;
    };

    const buildClozeFromBankAndFallback = (bankClozeItems, focusWords, supportWords, count, difficulty) => {
        if (count <= 0) return { preguntas: [], banco_palabras: [] };
        const preguntas = bankClozeItems.slice(0, count).map((it, idx) => ({
            id: it.id || `cd_${idx + 1}`,
            oracion: it.oracion,
            palabra_faltante: it.palabra_faltante,
            targetWords: it.targetWords || [it.palabra_faltante],
            explanation: it.explanation || null
        }));

        const distractorPool = [];
        bankClozeItems.forEach(it => {
            (it.distractores || []).forEach(d => {
                if (d && !distractorPool.includes(d)) distractorPool.push(d);
            });
        });

        // Fallback to core.json examples only if bank had fewer items than requested
        if (preguntas.length < count) {
            const usedSentences = new Set(preguntas.map(p => p.oracion));
            const usedWords = new Set(preguntas.map(p => p.palabra_faltante));
            const fallbackWords = shuffleArray([...focusWords, ...supportWords]);
            for (const w of fallbackWords) {
                if (preguntas.length >= count) break;
                const target = (w?.tradicional || '').trim();
                if (!target || target.length > 5 || usedWords.has(target) || !Array.isArray(w.ejemplos)) continue;
                for (const rawEx of w.ejemplos) {
                    const main = String(rawEx || '').split(/\s*[—–]\s*|\s+-\s+/)[0].trim();
                    if (!main || !/[\u4e00-\u9fff]/.test(main) || !main.includes(target) || main.length <= target.length + 2) continue;
                    const masked = main.replace(target, '[ ___ ]');
                    if (usedSentences.has(masked)) continue;
                    usedSentences.add(masked);
                    usedWords.add(target);
                    preguntas.push({
                        id: `cd_fb_${w.id || preguntas.length}`,
                        oracion: masked,
                        palabra_faltante: target,
                        targetWords: [target],
                        explanation: null
                    });
                    break;
                }
            }
        }

        const extraDistractorsCount = difficulty === 'basico' ? 0 : (difficulty === 'avanzado' ? 3 : 2);
        const bankWords = preguntas.map(p => p.palabra_faltante);
        const bankSet = new Set(bankWords);
        for (const d of shuffleArray(distractorPool)) {
            if (bankWords.length >= preguntas.length + extraDistractorsCount) break;
            if (!bankSet.has(d)) {
                bankSet.add(d);
                bankWords.push(d);
            }
        }

        const banco_palabras = shuffleArray(bankWords).map((word, idx) => ({
            chipId: `cloze_chip_${idx + 1}`,
            word
        }));

        return { preguntas, banco_palabras };
    };

    // ----------------------------------------------------------
    // Local Tokenization + SyntaxEngine Check for Writing Prompts
    // ----------------------------------------------------------
    const tokenizeChineseGreedy = (text, wordIndex) => {
        const clean = String(text || '').trim();
        const tokens = [];
        let i = 0;
        while (i < clean.length) {
            let matched = null;
            const maxLen = Math.min(6, clean.length - i);
            for (let len = maxLen; len >= 1; len--) {
                const slice = clean.slice(i, i + len);
                if (wordIndex.has(slice)) {
                    matched = wordIndex.get(slice);
                    break;
                }
            }
            if (matched) {
                tokens.push(matched);
                i += matched.tradicional.length;
            } else {
                const ch = clean[i];
                if (/[\u4e00-\u9fff]/.test(ch)) {
                    tokens.push({ id: `anon_${ch}`, tradicional: ch, categoria: 'N' });
                }
                i += 1;
            }
        }
        return tokens;
    };

    const runLocalSyntaxAudit = (rawAnswer) => {
        if (typeof window === 'undefined' || !window.SyntaxEngine) return [];
        const text = String(rawAnswer || '').trim();
        if (!text || !/[\u4e00-\u9fff]/.test(text)) return [];

        const allWords = (typeof getAllWords === 'function') ? getAllWords() : [];
        const wordIndex = new Map();
        allWords.forEach(w => {
            if (w && w.tradicional) {
                const hz = w.tradicional.trim();
                if (!wordIndex.has(hz)) wordIndex.set(hz, w);
            }
        });

        const clauses = text.split(/[，。？！；、,.?!;\n]+/).map(c => c.trim()).filter(Boolean);
        const foundIssues = [];
        const seenCodes = new Set();

        clauses.forEach(clause => {
            const tokens = tokenizeChineseGreedy(clause, wordIndex);
            if (tokens.length < 2) return;
            try {
                const syntagmas = window.SyntaxEngine.detectSyntagmas(tokens);
                const result = window.SyntaxEngine.validateSlotOrder(syntagmas, tokens);
                (result?.issues || []).forEach(iss => {
                    const key = `${iss.code}_${clause}`;
                    if (!seenCodes.has(key)) {
                        seenCodes.add(key);
                        foundIssues.push({
                            clause,
                            severity: iss.severity || 'warning',
                            title: iss.title || iss.code,
                            message: iss.message || ''
                        });
                    }
                });
            } catch (err) {
                console.warn('SyntaxEngine audit skipped:', err);
            }
        });

        return foundIssues;
    };

    // ----------------------------------------------------------
    // Start New Local-First Exam (0 AI calls)
    // ----------------------------------------------------------
    const startNewExam = async () => {
        loadExamPrefs();
        const pools = getExamPools(examPrefs);
        if (pools.focusWords.length < 3) {
            if (typeof showToast === 'function') showToast(tExam('toasts.selectLessonWithVocab'), 'warning');
            return;
        }

        const activeAreas = computeActiveAreas(examPrefs.areas);
        const counts = getCountsConfig(examPrefs);
        const difficulty = examPrefs.difficulty || 'estandar';
        const hist = loadAcccHistory();

        examSession = createEmptySession();
        examSession.status = 'loading';
        examSession.config = JSON.parse(JSON.stringify(examPrefs));
        examSession.activeAreas = activeAreas;
        examSession.currentArea = activeAreas[0];
        renderExam();

        try {
            const banks = await loadAcccBanksForLessons(examPrefs.selectedLessons);

            const mergeField = (key) => {
                const out = [];
                banks.forEach(b => {
                    if (Array.isArray(b[key])) out.push(...b[key]);
                });
                return out;
            };

            const lmPool = mergeField('listeningMcq');
            const ldPool = mergeField('listeningDictation');
            const cdPool = mergeField('clozeDrag');
            const ssPool = mergeField('sentenceScramble');
            const esPool = mergeField('errorSpotting');
            const dcPool = mergeField('dialogueComplete');
            const rvfPool = mergeField('readingVF');
            const rmPool = mergeField('readingMcq');
            const wrPool = mergeField('writingPrompts');

            examSession.data.listeningMcq = examPrefs.areas.escucha
                ? pickAcccItems(lmPool, counts.listeningMcq, difficulty, hist.itemStats)
                : [];
            examSession.data.listeningDictation = examPrefs.areas.escucha
                ? pickAcccItems(ldPool, counts.listeningDictation, difficulty, hist.itemStats)
                : [];

            examSession.data.pinyin = examPrefs.areas.lexico
                ? generatePinyinLocal(pools.focusWords, pools.supportWords, counts.pinyin, difficulty)
                : [];
            examSession.data.classifiers = examPrefs.areas.lexico
                ? generateClassifiersLocal(pools.focusWords, pools.supportWords, pools.allWords, counts.classifiers)
                : [];

            const pickedCloze = examPrefs.areas.gramatica
                ? pickAcccItems(cdPool, counts.clozeDrag, difficulty, hist.itemStats)
                : [];
            examSession.data.cloze = examPrefs.areas.gramatica
                ? buildClozeFromBankAndFallback(pickedCloze, pools.focusWords, pools.supportWords, counts.clozeDrag, difficulty)
                : { preguntas: [], banco_palabras: [] };
            examSession.data.sentenceScramble = examPrefs.areas.gramatica
                ? pickAcccItems(ssPool, counts.sentenceScramble, difficulty, hist.itemStats).map(it => ({
                    ...it,
                    shuffledFichas: shuffleArray(it.fichas || [])
                }))
                : [];
            examSession.data.errorSpotting = examPrefs.areas.gramatica
                ? pickAcccItems(esPool, counts.errorSpotting, difficulty, hist.itemStats)
                : [];

            examSession.data.dialogueComplete = examPrefs.areas.lectura
                ? pickAcccItems(dcPool, counts.dialogueComplete, difficulty, hist.itemStats)
                : [];
            examSession.data.readingVF = examPrefs.areas.lectura
                ? pickAcccItems(rvfPool, counts.readingVF, difficulty, hist.itemStats)
                : [];
            examSession.data.readingMcq = examPrefs.areas.lectura
                ? pickAcccItems(rmPool, counts.readingMcq, difficulty, hist.itemStats)
                : [];

            examSession.data.writingPrompts = examPrefs.areas.produccion
                ? pickAcccItems(wrPool, counts.writingPrompts, difficulty, hist.itemStats)
                : [];

            // Remove any active area that ended up with 0 items
            const nonEmptyAreas = activeAreas.filter(a => getAreaTotals(a).total > 0);
            if (nonEmptyAreas.length === 0) {
                examSession.status = 'idle';
                if (typeof showToast === 'function') showToast(tExam('toasts.noBankItems'), 'warning');
                renderExam();
                return;
            }

            examSession.activeAreas = nonEmptyAreas;
            examSession.currentArea = nonEmptyAreas[0];
            examSession.status = 'active';
            selectedClozeChipId = null;
            saveExamState();
            renderExam();
            if (typeof showToast === 'function') showToast(tExam('toasts.examReady'), 'success');
        } catch (err) {
            console.error('Error loading local ACCC banks:', err);
            examSession.status = 'idle';
            saveExamState();
            renderExam();
            if (typeof showToast === 'function') showToast(tExam('errors.loadLocalBank'), 'error');
        }
    };

    const getAreaTotals = (areaKey) => {
        const d = examSession.data || {};
        const a = examSession.answers || {};
        let total = 0;
        let answered = 0;

        if (areaKey === 'escucha') {
            (d.listeningMcq || []).forEach(it => { total++; if (a.listeningMcq?.[it.id] !== undefined) answered++; });
            (d.listeningDictation || []).forEach(it => { total++; if ((a.listeningDictation?.[it.id] || '').trim()) answered++; });
        } else if (areaKey === 'lexico') {
            (d.pinyin || []).forEach(it => { total++; if ((a.pinyin?.[it.id] || '').trim()) answered++; });
            (d.classifiers || []).forEach(it => { total++; if (a.classifiers?.[it.id] !== undefined) answered++; });
        } else if (areaKey === 'gramatica') {
            (d.cloze?.preguntas || []).forEach(it => { total++; if ((a.cloze?.[it.id] || '').trim()) answered++; });
            (d.sentenceScramble || []).forEach(it => {
                total++;
                const picked = a.sentenceScramble?.[it.id] || [];
                if (picked.length > 0) answered++;
            });
            (d.errorSpotting || []).forEach(it => {
                total++;
                const st = a.errorSpotting?.[it.id];
                if (st && Number.isInteger(st.segmentIdx) && Number.isInteger(st.correctionIdx)) answered++;
            });
        } else if (areaKey === 'lectura') {
            (d.dialogueComplete || []).forEach(it => { total++; if (a.dialogueComplete?.[it.id] !== undefined) answered++; });
            (d.readingVF || []).forEach(s => (s.verdadero_falso || []).forEach(q => {
                total++;
                if (a.readingVF?.[q.id] !== undefined) answered++;
            }));
            (d.readingMcq || []).forEach(s => (s.opcion_multiple || []).forEach(q => {
                total++;
                if (a.readingMcq?.[q.id] !== undefined) answered++;
            }));
        } else if (areaKey === 'produccion') {
            (d.writingPrompts || []).forEach(it => { total++; if ((a.writingPrompts?.[it.id] || '').trim()) answered++; });
        }

        return { total, answered, completed: total > 0 && answered >= total, label: `${answered}/${total}` };
    };

    // ----------------------------------------------------------
    // Grading (Objective Local + Automatic AI for Writing + Auto SRS)
    // ----------------------------------------------------------
    const finishAndEvaluateExam = async () => {
        if (window.AppTTS && typeof window.AppTTS.stop === 'function') window.AppTTS.stop();
        if (window.AppSTT && typeof window.AppSTT.stop === 'function') window.AppSTT.stop();

        const incomplete = [];
        examSession.activeAreas.forEach(area => {
            const st = getAreaTotals(area);
            if (!st.completed) incomplete.push(`${getAreaLabel(area)} (${st.label})`);
        });
        if (incomplete.length > 0) {
            if (!confirm(tExam('confirm.incompletePhases', { phases: incomplete.join(', ') }))) {
                return;
            }
        }

        const d = examSession.data;
        const a = examSession.answers;
        const hist = loadAcccHistory();
        const now = Date.now();
        const missedWordsMap = new Map(); // hanzi -> Set<'listening'|'production'>
        const missedGrammarSet = new Set();

        const trackHistoryAndMiss = (id, isCorrect, targetWords, targetGrammar, skill) => {
            if (id) {
                const prev = hist.itemStats[id] || { count: 0 };
                hist.itemStats[id] = { lastSeenAt: now, lastCorrect: isCorrect, count: (prev.count || 0) + 1 };
            }
            if (!isCorrect) {
                (targetWords || []).forEach(w => {
                    if (!missedWordsMap.has(w)) missedWordsMap.set(w, new Set());
                    missedWordsMap.get(w).add(skill);
                });
                if (targetGrammar) missedGrammarSet.add(targetGrammar);
            }
        };

        const areaScores = {
            escucha: { score: 0, max: 0 },
            lexico: { score: 0, max: 0 },
            gramatica: { score: 0, max: 0 },
            lectura: { score: 0, max: 0 },
            produccion: { score: 0, max: 0 }
        };

        const details = {
            listeningMcq: [],
            listeningDictation: [],
            pinyin: [],
            classifiers: [],
            cloze: [],
            sentenceScramble: [],
            errorSpotting: [],
            dialogueComplete: [],
            readingVF: [],
            readingMcq: [],
            writingPrompts: []
        };

        // 1. Escucha: MCQ + Dictation
        (d.listeningMcq || []).forEach(it => {
            const userIdx = a.listeningMcq?.[it.id];
            const isCorrect = userIdx === it.respuesta_correcta;
            areaScores.escucha.max += 1;
            if (isCorrect) areaScores.escucha.score += 1;
            trackHistoryAndMiss(it.id, isCorrect, it.targetWords, it.targetGrammar, 'listening');
            details.listeningMcq.push({ item: it, userIdx, isCorrect });
        });

        (d.listeningDictation || []).forEach(it => {
            const mode = a.listeningDictationMode?.[it.id] || 'hanzi';
            const rawAns = String(a.listeningDictation?.[it.id] || '').trim();
            let isCorrect = false;
            if (rawAns) {
                if (mode === 'pinyin') {
                    isCorrect = verifyPinyinAnswer(it.pinyin, rawAns);
                } else {
                    const cleanUser = stripHanziPunct(rawAns);
                    const acceptable = [it.texto, ...(it.aceptables_hanzi || [])].map(stripHanziPunct).filter(Boolean);
                    isCorrect = acceptable.includes(cleanUser);
                }
            }
            areaScores.escucha.max += 1;
            if (isCorrect) areaScores.escucha.score += 1;
            trackHistoryAndMiss(it.id, isCorrect, it.targetWords, it.targetGrammar, 'listening');
            details.listeningDictation.push({ item: it, mode, userAnswer: rawAns, isCorrect });
        });

        // 2. Léxico y Tonos: Pinyin + Classifiers
        (d.pinyin || []).forEach(it => {
            const rawAns = String(a.pinyin?.[it.id] || '').trim();
            const isCorrect = verifyPinyinAnswer(it.pinyin, rawAns);
            areaScores.lexico.max += 1;
            if (isCorrect) areaScores.lexico.score += 1;
            trackHistoryAndMiss(it.id, isCorrect, it.targetWords, null, 'production');
            details.pinyin.push({ item: it, userAnswer: rawAns, isCorrect });
        });

        (d.classifiers || []).forEach(it => {
            const userIdx = a.classifiers?.[it.id];
            const isCorrect = userIdx === it.respuesta_correcta;
            areaScores.lexico.max += 1;
            if (isCorrect) areaScores.lexico.score += 1;
            trackHistoryAndMiss(it.id, isCorrect, it.targetWords, `${it.correctClf} + ${it.noun}`, 'production');
            details.classifiers.push({ item: it, userIdx, isCorrect });
        });

        // 3. Gramática Activa: Cloze + Sentence Scramble + Error Spotting
        (d.cloze?.preguntas || []).forEach(it => {
            const userAns = String(a.cloze?.[it.id] || '').trim();
            const isCorrect = userAns === String(it.palabra_faltante || '').trim();
            areaScores.gramatica.max += 1;
            if (isCorrect) areaScores.gramatica.score += 1;
            trackHistoryAndMiss(it.id, isCorrect, it.targetWords, it.targetGrammar, 'production');
            details.cloze.push({ item: it, userAnswer: userAns, isCorrect });
        });

        (d.sentenceScramble || []).forEach(it => {
            const chosenIndices = Array.isArray(a.sentenceScramble?.[it.id]) ? a.sentenceScramble[it.id] : [];
            const chips = it.shuffledFichas || it.fichas || [];
            const assembled = chosenIndices.map(i => chips[i] || '').join('');
            const cleanAssembled = stripHanziPunct(assembled);
            const validClean = (it.respuestas_validas || []).map(stripHanziPunct).filter(Boolean);
            const isCorrect = Boolean(cleanAssembled) && validClean.includes(cleanAssembled);
            areaScores.gramatica.max += 1;
            if (isCorrect) areaScores.gramatica.score += 1;
            trackHistoryAndMiss(it.id, isCorrect, it.targetWords, it.targetGrammar, 'production');
            details.sentenceScramble.push({ item: it, userAnswer: assembled, isCorrect });
        });

        (d.errorSpotting || []).forEach(it => {
            const st = a.errorSpotting?.[it.id] || { segmentIdx: null, correctionIdx: null };
            const segOk = st.segmentIdx === it.indice_error;
            const corrOk = st.correctionIdx === it.correccion_correcta;
            const pts = (segOk && corrOk) ? 1 : (segOk ? 0.5 : 0);
            areaScores.gramatica.max += 1;
            areaScores.gramatica.score += pts;
            trackHistoryAndMiss(it.id, pts === 1, it.targetWords, it.targetGrammar, 'production');
            details.errorSpotting.push({ item: it, state: st, segOk, corrOk, pts });
        });

        // 4. Lectura y Diálogos
        (d.dialogueComplete || []).forEach(it => {
            const userIdx = a.dialogueComplete?.[it.id];
            const isCorrect = userIdx === it.respuesta_correcta;
            areaScores.lectura.max += 1;
            if (isCorrect) areaScores.lectura.score += 1;
            trackHistoryAndMiss(it.id, isCorrect, it.targetWords, it.targetGrammar, 'production');
            details.dialogueComplete.push({ item: it, userIdx, isCorrect });
        });

        (d.readingVF || []).forEach(story => {
            let storyAllOk = true;
            const qResults = (story.verdadero_falso || []).map(q => {
                const userVal = a.readingVF?.[q.id];
                const isCorrect = userVal === q.es_verdadera;
                areaScores.lectura.max += 1;
                if (isCorrect) areaScores.lectura.score += 1;
                else storyAllOk = false;
                return { question: q, userVal, isCorrect };
            });
            trackHistoryAndMiss(story.id, storyAllOk, story.targetWords, null, 'production');
            details.readingVF.push({ story, qResults });
        });

        (d.readingMcq || []).forEach(story => {
            let storyAllOk = true;
            const qResults = (story.opcion_multiple || []).map(q => {
                const userIdx = a.readingMcq?.[q.id];
                const isCorrect = userIdx === q.respuesta_correcta;
                areaScores.lectura.max += 1;
                if (isCorrect) areaScores.lectura.score += 1;
                else storyAllOk = false;
                return { question: q, userIdx, isCorrect };
            });
            trackHistoryAndMiss(story.id, storyAllOk, story.targetWords, null, 'production');
            details.readingMcq.push({ story, qResults });
        });

        // 5. Escritura — Prepare items (required words + local checks + automatic AI grading)
        (d.writingPrompts || []).forEach(it => {
            const userAns = String(a.writingPrompts?.[it.id] || '').trim();
            const reqWords = it.palabras_obligatorias || [];
            const reqStatus = reqWords.map(w => ({ word: w, present: userAns.includes(w) }));
            const syntaxIssues = runLocalSyntaxAudit(userAns);
            const hasHanzi = /[\u4e00-\u9fff]/.test(userAns);
            const allReqPresent = reqStatus.every(r => r.present);

            let localScore = 0;
            if (hasHanzi) {
                localScore = (allReqPresent && syntaxIssues.every(s => s.severity !== 'error')) ? 1 : 0.5;
            }
            areaScores.produccion.max += 1;
            areaScores.produccion.score += localScore;
            if (!hasHanzi || !allReqPresent) {
                trackHistoryAndMiss(it.id, false, it.targetWords, it.estructura_objetivo, 'production');
            } else {
                trackHistoryAndMiss(it.id, true, it.targetWords, it.estructura_objetivo, 'production');
            }

            details.writingPrompts.push({
                item: it,
                userAnswer: userAns,
                reqStatus,
                syntaxIssues,
                localScore,
                aiEval: null
            });
        });

        // Match missed words against core.json
        const allWords = (typeof getAllWords === 'function') ? getAllWords() : [];
        const matchedMissedCards = [];
        const seenCardIds = new Set();
        missedWordsMap.forEach((skillsSet, hanzi) => {
            const match = allWords.find(w => w.tradicional === hanzi || (w.tradicional || '').split('/').map(s => s.trim()).includes(hanzi));
            if (match && !seenCardIds.has(match.id)) {
                seenCardIds.add(match.id);
                matchedMissedCards.push({ word: match, skills: Array.from(skillsSet) });
            }
        });

        const totalScore = Math.round(Object.values(areaScores).reduce((s, x) => s + x.score, 0) * 10) / 10;
        const maxScore = Object.values(areaScores).reduce((s, x) => s + x.max, 0);
        const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

        hist.attempts.push({
            at: new Date().toISOString(),
            lessons: [...(examSession.config?.selectedLessons || [])],
            difficulty: examSession.config?.difficulty || 'estandar',
            score: totalScore,
            maxScore,
            percentage
        });
        if (hist.attempts.length > 40) hist.attempts = hist.attempts.slice(-40);
        saveAcccHistory(hist);

        examSession.results = {
            areaScores,
            totalScore,
            maxScore,
            percentage,
            details,
            matchedMissedCards,
            missedGrammar: Array.from(missedGrammarSet),
            aiSummary: ''
        };
        examSession.aiEvalState = 'idle';
        examSession.aiEvalError = '';
        examSession.srsSynced = false;

        // Automatic AI grading for answered writing prompts (1 single call)
        const answeredWriting = details.writingPrompts.filter(wp => /[\u4e00-\u9fff]/.test(wp.userAnswer || ''));
        if (answeredWriting.length > 0 && typeof evaluateExamAIAnswers === 'function') {
            examSession.status = 'evaluating';
            examSession.aiEvalState = 'loading';
            destroyScrambleSortables();
            renderExam();
            try {
                const payload = answeredWriting.map(wp => ({
                    id: wp.item.id,
                    escenario: wp.item.escenario,
                    pregunta: wp.item.pregunta,
                    palabras_obligatorias: wp.item.palabras_obligatorias || [],
                    estructura_objetivo: wp.item.estructura_objetivo || '',
                    respuestas_modelo: wp.item.respuestas_modelo || [],
                    respuesta_usuario: wp.userAnswer
                }));
                const aiRes = await evaluateExamAIAnswers(payload);
                const evMap = new Map((aiRes.evaluaciones || []).map(ev => [ev.id, ev]));
                details.writingPrompts.forEach(wp => {
                    if (evMap.has(wp.item.id)) {
                        wp.aiEval = evMap.get(wp.item.id);
                    }
                });
                examSession.results.aiSummary = aiRes.resumen_general || '';
                examSession.aiEvalState = 'done';
                recomputeTotalsFromResults();
            } catch (err) {
                console.warn('Automatic writing AI eval failed:', err);
                examSession.aiEvalState = 'error';
                examSession.aiEvalError = tExam('writing.evalUnavailable');
            }
        }

        // Automatically sync missed words to AppSRS
        if (matchedMissedCards.length > 0) {
            syncMissedWordsToSRS();
        }

        destroyScrambleSortables();
        examSession.status = 'completed';
        saveExamState();
        renderExam();
        if (typeof showToast === 'function') showToast(tExam('toasts.gradedSuccess'), 'success');
    };

    const recomputeTotalsFromResults = () => {
        if (!examSession.results) return;
        const r = examSession.results;
        let prodScore = 0;
        let prodMax = 0;
        (r.details.writingPrompts || []).forEach(wp => {
            prodMax += 1;
            prodScore += wp.aiEval ? Number(wp.aiEval.puntaje || 0) : Number(wp.localScore || 0);
        });
        r.areaScores.produccion = { score: Math.round(prodScore * 10) / 10, max: prodMax };
        r.totalScore = Math.round(Object.values(r.areaScores).reduce((s, x) => s + x.score, 0) * 10) / 10;
        r.maxScore = Object.values(r.areaScores).reduce((s, x) => s + x.max, 0);
        r.percentage = r.maxScore > 0 ? Math.round((r.totalScore / r.maxScore) * 100) : 0;
    };

    const runOptionalAIWritingEvaluation = async () => {
        if (!examSession.results) return;
        const writingEntries = (examSession.results.details.writingPrompts || [])
            .filter(wp => (wp.userAnswer || '').trim().length > 0);
        if (writingEntries.length === 0) return;

        examSession.aiEvalState = 'loading';
        examSession.aiEvalError = '';
        renderExam();

        try {
            const payload = writingEntries.map(wp => ({
                id: wp.item.id,
                escenario: wp.item.escenario,
                pregunta: wp.item.pregunta,
                palabras_obligatorias: wp.item.palabras_obligatorias || [],
                estructura_objetivo: wp.item.estructura_objetivo || '',
                respuestas_modelo: wp.item.respuestas_modelo || [],
                respuesta_usuario: wp.userAnswer
            }));

            const aiRes = await evaluateExamAIAnswers(payload);
            const evMap = new Map((aiRes.evaluaciones || []).map(ev => [ev.id, ev]));
            (examSession.results.details.writingPrompts || []).forEach(wp => {
                if (evMap.has(wp.item.id)) {
                    wp.aiEval = evMap.get(wp.item.id);
                }
            });
            examSession.results.aiSummary = aiRes.resumen_general || '';
            examSession.aiEvalState = 'done';
            recomputeTotalsFromResults();
            saveExamState();
            renderExam();
            if (typeof showToast === 'function') showToast(tExam('writing.aiDoneToast'), 'success');
        } catch (err) {
            console.error('Writing AI eval failed:', err);
            examSession.aiEvalState = 'error';
            examSession.aiEvalError = tExam('writing.evalUnavailable');
            renderExam();
            if (typeof showToast === 'function') showToast(examSession.aiEvalError, 'error');
        }
    };

    const syncMissedWordsToSRS = () => {
        if (!examSession.results || examSession.srsSynced || typeof window === 'undefined' || !window.AppSRS) return 0;
        let synced = 0;
        (examSession.results.matchedMissedCards || []).forEach(({ word, skills }) => {
            if (!window.AppSRS.isCardFriction(word.id)) {
                window.AppSRS.toggleCardFriction(word.id);
            }
            skills.forEach(sk => {
                window.AppSRS.recordReview(word.id, sk === 'listening' ? 'listening' : 'production', 'again');
            });
            synced++;
        });
        examSession.srsSynced = true;
        saveExamState();
        return synced;
    };

    // ----------------------------------------------------------
    // Icons & Labels
    // ----------------------------------------------------------
    const AREA_ICONS = {
        escucha: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
        lexico: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
        gramatica: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
        lectura: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
        produccion: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`
    };

    const ICON_MIC = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;
    const ICON_VOLUME = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

    const getAreaLabel = (areaKey) => tExam(`areas.${areaKey}.title`);

    // ----------------------------------------------------------
    // Root Render & Dual Mode Switcher (Preserves TOCFL)
    // ----------------------------------------------------------
    const renderExam = () => {
        const container = document.getElementById('exam-container');
        if (!container) return;

        if (examSession.status === 'idle') {
            const simMode = (window.TocflExam && window.TocflExam.isBusy && window.TocflExam.isBusy())
                ? 'tocfl'
                : getExamSimulatorMode();

            if (simMode === 'tocfl' && window.TocflExam && typeof window.TocflExam.render === 'function') {
                if (window.TocflExam.isBusy && window.TocflExam.isBusy()) {
                    window.TocflExam.render(container);
                    return;
                }
                container.innerHTML = `
                    <div class="exam-mode-switcher" role="tablist">
                        <button type="button" class="exam-mode-tab active" data-sim-mode="tocfl" role="tab">${tExam('tocfl.modeSwitchTocfl')}</button>
                        <button type="button" class="exam-mode-tab" data-sim-mode="accc" role="tab">${tExam('tocfl.modeSwitchAccc')}</button>
                    </div>
                    <div id="tocfl-exam-mount"></div>
                `;
                container.querySelectorAll('[data-sim-mode]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        setExamSimulatorMode(btn.dataset.simMode);
                        renderExam();
                    });
                });
                window.TocflExam.render(container.querySelector('#tocfl-exam-mount'));
                return;
            }

            container.innerHTML = `
                <div class="exam-mode-switcher" role="tablist">
                    <button type="button" class="exam-mode-tab" data-sim-mode="tocfl" role="tab">${tExam('tocfl.modeSwitchTocfl')}</button>
                    <button type="button" class="exam-mode-tab active" data-sim-mode="accc" role="tab">${tExam('tocfl.modeSwitchAccc')}</button>
                </div>
                <div id="accc-exam-mount"></div>
            `;
            container.querySelectorAll('[data-sim-mode]').forEach(btn => {
                btn.addEventListener('click', () => {
                    setExamSimulatorMode(btn.dataset.simMode);
                    renderExam();
                });
            });
            renderExamWelcome(container.querySelector('#accc-exam-mount'));
        } else if (examSession.status === 'loading') {
            container.innerHTML = `
                <div class="exam-loading-card">
                    <div class="exam-spinner"></div>
                    <h2 class="exam-loading-title">${tExam('loading.preparingTitle')}</h2>
                </div>
            `;
        } else if (examSession.status === 'evaluating') {
            container.innerHTML = `
                <div class="exam-loading-card">
                    <div class="exam-spinner"></div>
                    <h2 class="exam-loading-title">${tExam('loading.evaluatingExam')}</h2>
                </div>
            `;
        } else if (examSession.status === 'active') {
            renderExamActive(container);
        } else if (examSession.status === 'completed') {
            renderExamResults(container);
        }
    };

    // ----------------------------------------------------------
    // Welcome Screen (Lessons + Always-Visible Customization)
    // ----------------------------------------------------------
    const renderExamWelcome = (container) => {
        if (!container) return;
        loadExamPrefs();
        const areaCounts = getAreaCounts(examPrefs);
        const activeAreas = computeActiveAreas(examPrefs.areas);
        const totalQuestions = activeAreas.reduce((sum, k) => sum + (areaCounts[k] || 0), 0);

        const sumForLength = (lengthMode) => {
            const c = getCountsConfig({ ...examPrefs, lengthMode });
            const map = {
                escucha: c.listeningMcq + c.listeningDictation,
                lexico: c.pinyin + c.classifiers,
                gramatica: c.clozeDrag + c.sentenceScramble + c.errorSpotting,
                lectura: c.dialogueComplete + c.readingVF + c.readingMcq,
                produccion: c.writingPrompts
            };
            return activeAreas.reduce((s, k) => s + (map[k] || 0), 0);
        };
        const totalCorto = sumForLength('corto');
        const totalMedio = sumForLength('medio');
        const totalLargo = sumForLength('largo');

        const lessonItems = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getAvailableLessons === 'function')
            ? APP_CONFIG.getAvailableLessons()
            : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => ({ id: String(n), book: 1, number: n, shortLabel: `B1L${n}` }));
        const allLessonNums = lessonItems.map(l => Number(l.number));
        const allSelected = allLessonNums.length > 0 && allLessonNums.every(n => examPrefs.selectedLessons.includes(n));

        const lessonsByBook = new Map();
        lessonItems.forEach(item => {
            const b = Number(item.book) || 1;
            if (!lessonsByBook.has(b)) lessonsByBook.set(b, []);
            lessonsByBook.get(b).push(item);
        });
        const sortedBooks = Array.from(lessonsByBook.keys()).sort((a, b) => a - b);

        const areasDef = AREA_ORDER.map(key => ({
            key,
            featured: key === 'escucha',
            title: tExam(`areas.${key}.title`),
            desc: tExam(`areas.${key}.desc`),
            items: areaCounts[key] || 0
        }));

        const diffLabel = tExam(`difficulty.${examPrefs.difficulty}`);

        container.innerHTML = `
            <div class="exam-studio-card">
                <div class="exam-studio-header">
                    <div>
                        <h1 class="exam-studio-title">${tExam('welcome.title')}</h1>
                        <p class="exam-studio-subtitle">${tExam('welcome.subtitle')}</p>
                    </div>
                </div>

                <!-- 1. Lessons -->
                <div class="exam-studio-block">
                    <div class="exam-block-top">
                        <span class="exam-block-label">${tExam('welcome.stepLessons')}</span>
                        <div class="exam-block-tools">
                            <button type="button" class="btn btn-ghost btn-sm exam-select-all-btn" id="btn-exam-all-lessons">
                                ${allSelected ? tExam('welcome.onlyLatest') : tExam('welcome.selectAll')}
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
                                : tExam('common.bookLabel', { num: bookNum });
                            return `
                                <div class="exam-book-row">
                                    <button type="button" class="exam-book-tag ${allBookActive ? 'active' : ''}" data-exam-book="${bookNum}" title="${tExam('welcome.toggleBookTooltip', { book: bookName })}">
                                        ${bookName}
                                    </button>
                                    <div class="exam-lesson-pill-list">
                                        ${items.map(it => {
                                            const num = Number(it.number);
                                            const isActive = examPrefs.selectedLessons.includes(num);
                                            const lbl = bookNum > 1 ? `B${bookNum}L${num}` : `L${num}`;
                                            return `<button type="button" class="exam-lesson-pill ${isActive ? 'active' : ''}" data-lesson="${num}" aria-pressed="${isActive}">${lbl}</button>`;
                                        }).join('')}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    <p class="exam-lesson-scope-note">${tExam('welcome.lessonScopeNote')}</p>
                </div>

                <!-- 2. Areas -->
                <div class="exam-studio-block">
                    <div class="exam-block-top">
                        <span class="exam-block-label">${tExam('welcome.stepAreas')}</span>
                    </div>
                    <div class="exam-areas-grid exam-studio-areas" id="exam-areas-grid">
                        ${areasDef.map(area => {
                            const isActive = Boolean(examPrefs.areas[area.key]);
                            return `
                                <button type="button" class="exam-skill-card ${area.featured ? 'exam-area-card-featured' : ''} ${isActive ? 'active' : ''}" data-area="${area.key}" aria-pressed="${isActive}">
                                    <span class="exam-skill-icon">${AREA_ICONS[area.key]}</span>
                                    <span class="exam-skill-body">
                                        <span class="exam-skill-head">
                                            <strong class="exam-skill-title">${area.title}</strong>
                                            <span class="exam-skill-count">${tExam('welcome.questionsShort', { count: area.items })}</span>
                                        </span>
                                        <span class="exam-skill-desc">${area.desc}</span>
                                    </span>
                                    <span class="exam-skill-check" aria-hidden="true">✓</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- 3. Length & 4. Difficulty -->
                <div class="exam-studio-row-2col">
                    <div class="exam-studio-block">
                        <div class="exam-block-top">
                            <span class="exam-block-label">${tExam('welcome.stepLength')}</span>
                        </div>
                        <div class="exam-pill-segmented" id="exam-length-group">
                            <button type="button" class="exam-pill-seg ${examPrefs.lengthMode === 'corto' ? 'active' : ''}" data-length="corto">
                                <strong>${tExam('length.corto')}</strong>
                                <span>${tExam('welcome.questionsShort', { count: totalCorto })}</span>
                            </button>
                            <button type="button" class="exam-pill-seg ${examPrefs.lengthMode === 'medio' ? 'active' : ''}" data-length="medio">
                                <strong>${tExam('length.medio')}</strong>
                                <span>${tExam('welcome.questionsShort', { count: totalMedio })}</span>
                            </button>
                            <button type="button" class="exam-pill-seg ${examPrefs.lengthMode === 'largo' ? 'active' : ''}" data-length="largo">
                                <strong>${tExam('length.largo')}</strong>
                                <span>${tExam('welcome.questionsShort', { count: totalLargo })}</span>
                            </button>
                        </div>
                    </div>

                    <div class="exam-studio-block">
                        <div class="exam-block-top">
                            <span class="exam-block-label">${tExam('welcome.stepDifficulty')}</span>
                        </div>
                        <div class="exam-pill-segmented" id="exam-difficulty-group">
                            <button type="button" class="exam-pill-seg ${examPrefs.difficulty === 'basico' ? 'active' : ''}" data-diff="basico"><strong>${tExam('difficulty.basico')}</strong></button>
                            <button type="button" class="exam-pill-seg ${examPrefs.difficulty === 'estandar' ? 'active' : ''}" data-diff="estandar"><strong>${tExam('difficulty.estandar')}</strong></button>
                            <button type="button" class="exam-pill-seg ${examPrefs.difficulty === 'avanzado' ? 'active' : ''}" data-diff="avanzado"><strong>${tExam('difficulty.avanzado')}</strong></button>
                        </div>
                    </div>
                </div>

                <div class="exam-launch-bar">
                    <div class="exam-launch-summary">
                        <span>${tExam('welcome.activeAreas', { count: activeAreas.length })}</span>
                        <span class="exam-pool-sep">·</span>
                        <span><strong>${totalQuestions}</strong> ${tExam('welcome.questions', { count: totalQuestions })}</span>
                        <span class="exam-pool-sep">·</span>
                        <span>${diffLabel}</span>
                    </div>
                    <button type="button" class="btn btn-primary btn-lg" id="btn-start-exam">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                        <span>${tExam('welcome.startExam')}</span>
                    </button>
                </div>
            </div>
        `;

        // Listeners
        container.querySelector('#exam-lesson-pills')?.addEventListener('click', (e) => {
            const bookBtn = e.target.closest('.exam-book-tag[data-exam-book]');
            if (bookBtn) {
                const bNum = parseInt(bookBtn.dataset.examBook, 10);
                const bookNums = (lessonsByBook.get(bNum) || []).map(i => Number(i.number));
                const allBookActive = bookNums.every(n => examPrefs.selectedLessons.includes(n));
                if (allBookActive) {
                    const rem = examPrefs.selectedLessons.filter(n => !bookNums.includes(n));
                    if (rem.length === 0) {
                        if (typeof showToast === 'function') showToast(tExam('toasts.minOneLesson'), 'warning');
                        return;
                    }
                    examPrefs.selectedLessons = rem;
                } else {
                    examPrefs.selectedLessons = Array.from(new Set([...examPrefs.selectedLessons, ...bookNums])).sort((a, b) => a - b);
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
                    if (typeof showToast === 'function') showToast(tExam('toasts.minOneLesson'), 'warning');
                    return;
                }
                examPrefs.selectedLessons = examPrefs.selectedLessons.filter(n => n !== num);
            } else {
                examPrefs.selectedLessons = [...examPrefs.selectedLessons, num].sort((a, b) => a - b);
            }
            saveExamPrefs();
            renderExamWelcome(container);
        });

        container.querySelector('#btn-exam-all-lessons')?.addEventListener('click', () => {
            examPrefs.selectedLessons = allSelected ? [allLessonNums[allLessonNums.length - 1] || 1] : [...allLessonNums];
            saveExamPrefs();
            renderExamWelcome(container);
        });

        container.querySelector('#exam-areas-grid')?.addEventListener('click', (e) => {
            const card = e.target.closest('.exam-skill-card[data-area]');
            if (!card) return;
            const key = card.dataset.area;
            examPrefs.areas[key] = !examPrefs.areas[key];
            if (!Object.values(examPrefs.areas).some(Boolean)) {
                examPrefs.areas[key] = true;
                if (typeof showToast === 'function') showToast(tExam('toasts.minOneArea'), 'warning');
                return;
            }
            saveExamPrefs();
            renderExamWelcome(container);
        });

        container.querySelectorAll('#exam-length-group [data-length]').forEach(btn => {
            btn.addEventListener('click', () => {
                examPrefs.lengthMode = btn.dataset.length;
                saveExamPrefs();
                renderExamWelcome(container);
            });
        });

        container.querySelectorAll('#exam-difficulty-group [data-diff]').forEach(btn => {
            btn.addEventListener('click', () => {
                examPrefs.difficulty = btn.dataset.diff;
                saveExamPrefs();
                renderExamWelcome(container);
            });
        });

        container.querySelector('#btn-start-exam')?.addEventListener('click', startNewExam);
    };

    // ----------------------------------------------------------
    // Active Exam Shell (Up to 5 Areas Stepper)
    // ----------------------------------------------------------
    const setExamArea = (areaKey) => {
        if (!examSession.activeAreas.includes(areaKey)) return;
        if (window.AppTTS && typeof window.AppTTS.stop === 'function') window.AppTTS.stop();
        if (window.AppSTT && typeof window.AppSTT.stop === 'function') window.AppSTT.stop();
        destroyScrambleSortables();
        selectedClozeChipId = null;
        examSession.currentArea = areaKey;
        saveExamState();
        renderExam();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const updateStepperIndicators = () => {
        document.querySelectorAll('.exam-step-btn[data-area-step]').forEach(btn => {
            const key = btn.dataset.areaStep;
            const st = getAreaTotals(key);
            const lbl = btn.querySelector('.step-label');
            if (lbl) lbl.textContent = st.label;
            btn.classList.toggle('completed', st.completed);
        });
        const footerSpan = document.querySelector('.exam-footer-info span');
        if (footerSpan) {
            footerSpan.textContent = tExam('active.answeredProgress', { label: getAreaTotals(examSession.currentArea).label });
        }
    };

    const renderExamActive = (container) => {
        const active = examSession.activeAreas;
        const current = active.includes(examSession.currentArea) ? examSession.currentArea : active[0];
        examSession.currentArea = current;
        const idx = active.indexOf(current);
        const prev = idx > 0 ? active[idx - 1] : null;
        const next = idx < active.length - 1 ? active[idx + 1] : null;
        const lessonsLabel = (examSession.config?.selectedLessons || [1]).join(', L');

        container.innerHTML = `
            <div class="exam-active-layout">
                <div class="exam-active-header">
                    <div class="exam-header-top">
                        <div class="exam-active-title">
                            <h2>${tExam('active.examTitle', { lessons: lessonsLabel })}</h2>
                            <span class="exam-phase-indicator">${getAreaLabel(current)}</span>
                        </div>
                        <div class="exam-header-actions">
                            <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-exam">${tExam('active.leave')}</button>
                        </div>
                    </div>
                    <div class="exam-stepper" style="--stepper-cols: ${Math.max(1, active.length)};">
                        ${active.map(key => {
                            const st = getAreaTotals(key);
                            return `
                                <button type="button" class="exam-step-btn ${key === current ? 'active' : ''} ${st.completed ? 'completed' : ''}" data-area-step="${key}">
                                    <span class="step-num">${getAreaLabel(key)}</span>
                                    <span class="step-label">${st.label}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div class="exam-phase-content" id="exam-phase-content">
                    ${renderAreaBody(current)}
                </div>

                <div class="exam-active-footer">
                    <button type="button" class="btn btn-secondary" id="btn-prev-area" ${prev === null ? 'disabled' : ''}>&larr; ${tExam('active.previous')}</button>
                    <div class="exam-footer-info">
                        <span>${tExam('active.answeredProgress', { label: getAreaTotals(current).label })}</span>
                    </div>
                    ${next !== null ? `
                        <button type="button" class="btn btn-primary" id="btn-next-area">${tExam('active.next')} &rarr;</button>
                    ` : `
                        <button type="button" class="btn btn-primary btn-submit-exam" id="btn-finish-exam">${tExam('active.submitAndGrade')}</button>
                    `}
                </div>
            </div>
        `;

        container.querySelectorAll('.exam-step-btn[data-area-step]').forEach(btn => {
            btn.addEventListener('click', () => setExamArea(btn.dataset.areaStep));
        });
        container.querySelector('#btn-cancel-exam')?.addEventListener('click', () => {
            if (!confirm(tExam('confirm.leaveExam'))) return;
            if (window.AppTTS?.stop) window.AppTTS.stop();
            if (window.AppSTT?.stop) window.AppSTT.stop();
            destroyScrambleSortables();
            examSession = createEmptySession();
            saveExamState();
            renderExam();
        });
        if (prev) container.querySelector('#btn-prev-area')?.addEventListener('click', () => setExamArea(prev));
        if (next) container.querySelector('#btn-next-area')?.addEventListener('click', () => setExamArea(next));
        container.querySelector('#btn-finish-exam')?.addEventListener('click', finishAndEvaluateExam);

        initAreaListeners(current, container);
    };

    // ----------------------------------------------------------
    // Area Bodies
    // ----------------------------------------------------------
    const renderAreaBody = (areaKey) => {
        switch (areaKey) {
            case 'escucha': return renderListeningArea();
            case 'lexico': return renderLexicoArea();
            case 'gramatica': return renderGramaticaArea();
            case 'lectura': return renderLecturaArea();
            case 'produccion': return renderProduccionArea();
            default: return '';
        }
    };

    const renderListeningArea = () => {
        const mcqs = examSession.data.listeningMcq || [];
        const dictations = examSession.data.listeningDictation || [];
        const playsMap = examSession.answers.listeningMcqPlays || {};
        const ansMcq = examSession.answers.listeningMcq || {};
        const ansDict = examSession.answers.listeningDictation || {};
        const modeDict = examSession.answers.listeningDictationMode || {};

        let html = '';
        if (mcqs.length > 0) {
            html += `
                <div class="phase-container">
                    <div class="phase-header-banner">
                        <h3>${tExam('sub.listeningMcqTitle')}</h3>
                        <p>${tExam('phase1.instructions')}</p>
                    </div>
                    <div class="phase-questions-list">
                        ${mcqs.map((q, idx) => {
                            const used = Number(playsMap[q.id] || 0);
                            const rem = Math.max(0, MAX_LISTENING_PLAYS - used);
                            const chosen = ansMcq[q.id];
                            return `
                                <div class="exam-question-card" data-lm-id="${escapeHtml(q.id)}">
                                    <div class="q-header"><span class="q-number">${idx + 1} / ${mcqs.length}</span></div>
                                    <div class="listening-player-box">
                                        <button type="button" class="btn btn-primary listening-play-btn" data-lm-play="${escapeHtml(q.id)}" ${rem <= 0 ? 'disabled' : ''}>
                                            ${ICON_VOLUME}
                                            <span class="listening-btn-text">${rem <= 0 ? tExam('phase1.noReplays') : (used > 0 ? tExam('phase1.replayAudio') : tExam('phase1.playAudio'))}</span>
                                        </button>
                                        <span class="listening-plays-badge ${rem <= 0 ? 'is-exhausted' : ''}" data-lm-badge="${escapeHtml(q.id)}">${rem}/${MAX_LISTENING_PLAYS}</span>
                                    </div>
                                    <div class="phase7-mcq-prompt listening-q-prompt chinese-text">${escapeHtml(q.pregunta)}</div>
                                    <div class="phase4-options-list">
                                        ${(q.opciones || []).map((opt, optIdx) => `
                                            <button type="button" class="phase4-opt-btn ${chosen === optIdx ? 'selected' : ''}" data-lm-opt="${escapeHtml(q.id)}" data-idx="${optIdx}">
                                                <span class="opt-letter">${String.fromCharCode(65 + optIdx)}</span>
                                                <span class="opt-text chinese-text">${escapeHtml(opt)}</span>
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }

        if (dictations.length > 0) {
            html += `
                <div class="phase-container" style="${mcqs.length > 0 ? 'margin-top:1.75rem;' : ''}">
                    <div class="phase-header-banner">
                        <h3>${tExam('sub.dictationTitle')}</h3>
                        <p>${tExam('sub.dictationDesc')}</p>
                    </div>
                    <div class="phase-questions-list">
                        ${dictations.map((q, idx) => {
                            const mode = modeDict[q.id] || 'hanzi';
                            const val = ansDict[q.id] || '';
                            return `
                                <div class="exam-question-card accc-dictation-card" data-ld-id="${escapeHtml(q.id)}">
                                    <div class="q-header">
                                        <span class="q-number">${idx + 1} / ${dictations.length}</span>
                                        <div class="accc-mode-toggle" role="group">
                                            <button type="button" class="accc-mini-toggle ${mode === 'hanzi' ? 'active' : ''}" data-ld-mode="${escapeHtml(q.id)}" data-mode="hanzi">漢字</button>
                                            <button type="button" class="accc-mini-toggle ${mode === 'pinyin' ? 'active' : ''}" data-ld-mode="${escapeHtml(q.id)}" data-mode="pinyin">Pinyin</button>
                                        </div>
                                    </div>
                                    <div class="listening-player-box">
                                        <button type="button" class="btn btn-primary btn-sm" data-ld-play="${escapeHtml(q.id)}" data-rate="1.0">${ICON_VOLUME} <span>1.0x</span></button>
                                        <button type="button" class="btn btn-secondary btn-sm" data-ld-play="${escapeHtml(q.id)}" data-rate="0.75">0.75x</button>
                                    </div>
                                    <p class="accc-hint-line"><strong>${tExam('sub.hintLabel')}</strong> ${escapeHtml(getLocalizedText(q.pista))}</p>
                                    <input type="text" class="form-control phase2-pinyin-input ${mode === 'hanzi' ? 'chinese-text' : ''}"
                                           data-ld-input="${escapeHtml(q.id)}"
                                           placeholder="${mode === 'pinyin' ? tExam('phase2.placeholder') : tExam('sub.dictationHanziPh')}"
                                           value="${escapeHtml(val)}"
                                           autocomplete="off" spellcheck="false">
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
        return html;
    };

    const renderLexicoArea = () => {
        const pinyinItems = examSession.data.pinyin || [];
        const classifiers = examSession.data.classifiers || [];
        let html = '';

        if (pinyinItems.length > 0) {
            html += `
                <div class="phase-container">
                    <div class="phase-header-banner">
                        <h3>${tExam('phase2.title')}</h3>
                        <p>${tExam('phase2.instructions')}</p>
                    </div>
                    <div class="phase-questions-list">
                        ${pinyinItems.map((q, idx) => `
                            <div class="exam-question-card phase2-card">
                                <div class="q-header"><span class="q-number">${idx + 1} / ${pinyinItems.length}</span></div>
                                <div class="phase2-hanzi-banner"><div class="phase2-hanzi chinese-text">${escapeHtml(q.hanzi)}</div></div>
                                <div class="phase2-input-wrapper">
                                    <input type="text" class="form-control phase2-pinyin-input" data-py-input="${escapeHtml(q.id)}"
                                           placeholder="${tExam('phase2.placeholder')}"
                                           value="${escapeHtml(examSession.answers.pinyin?.[q.id] || '')}"
                                           autocomplete="off" spellcheck="false">
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        if (classifiers.length > 0) {
            html += `
                <div class="phase-container" style="${pinyinItems.length > 0 ? 'margin-top:1.75rem;' : ''}">
                    <div class="phase-header-banner">
                        <h3>${tExam('sub.classifiersTitle')}</h3>
                        <p>${tExam('sub.classifiersDesc')}</p>
                    </div>
                    <div class="phase-questions-list">
                        ${classifiers.map((q, idx) => {
                            const chosen = examSession.answers.classifiers?.[q.id];
                            return `
                                <div class="exam-question-card accc-classifier-card">
                                    <div class="q-header"><span class="q-number">${idx + 1} / ${classifiers.length}</span></div>
                                    <div class="accc-clf-prompt chinese-text">
                                        一 <span class="accc-clf-blank">${chosen !== undefined ? escapeHtml(q.opciones[chosen]) : '___'}</span> ${escapeHtml(q.noun)}
                                        ${q.nounMeaning ? `<small class="accc-clf-meaning">(${escapeHtml(q.nounMeaning)})</small>` : ''}
                                    </div>
                                    <div class="accc-clf-options">
                                        ${(q.opciones || []).map((opt, optIdx) => `
                                            <button type="button" class="accc-clf-btn chinese-text ${chosen === optIdx ? 'selected' : ''}" data-clf-opt="${escapeHtml(q.id)}" data-idx="${optIdx}">
                                                ${escapeHtml(opt)}
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
        return html;
    };

    const renderClozeSection = () => {
        const questions = examSession.data.cloze?.preguntas || [];
        const bank = examSession.data.cloze?.banco_palabras || [];
        if (questions.length === 0) return '';
        const usedChips = new Set(Object.values(examSession.answers.clozeChips || {}).filter(Boolean));

        return `
            <div class="phase-container" id="accc-cloze-section">
                <div class="phase-header-banner">
                    <h3>${tExam('phase3.title')}</h3>
                    <p>${tExam('phase3.instructions')}</p>
                </div>
                <div class="phase3-word-bank" id="phase3-word-bank">
                    ${bank.map(item => {
                        const isUsed = usedChips.has(item.chipId);
                        const isSel = selectedClozeChipId === item.chipId;
                        return `
                            <button type="button" class="phase3-word-chip chinese-text ${isUsed ? 'used' : ''} ${isSel ? 'selected' : ''}"
                                    data-chip-id="${escapeHtml(item.chipId)}" data-word="${escapeHtml(item.word)}"
                                    draggable="${isUsed ? 'false' : 'true'}" ${isUsed ? 'disabled' : ''}>
                                ${escapeHtml(item.word)}
                            </button>
                        `;
                    }).join('')}
                </div>
                <div class="phase-questions-list">
                    ${questions.map((q, idx) => {
                        const placed = examSession.answers.cloze?.[q.id] || '';
                        const parts = String(q.oracion || '').split('[ ___ ]');
                        const slotHtml = placed
                            ? `<span class="phase3-drop-slot filled chinese-text" data-cloze-id="${escapeHtml(q.id)}" draggable="true" title="${tExam('phase3.slotReturnTooltip')}">${escapeHtml(placed)}</span>`
                            : `<span class="phase3-drop-slot" data-cloze-id="${escapeHtml(q.id)}">&nbsp;</span>`;
                        const sentenceHtml = parts.length >= 2 ? `${escapeHtml(parts[0])}${slotHtml}${escapeHtml(parts.slice(1).join('[ ___ ]'))}` : `${escapeHtml(q.oracion)} ${slotHtml}`;
                        return `
                            <div class="exam-question-card phase3-dnd-card">
                                <div class="q-header"><span class="q-number">${idx + 1} / ${questions.length}</span></div>
                                <div class="phase3-sentence-box"><div class="phase3-chinese-text chinese-text">${sentenceHtml}</div></div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    };

    const renderScrambleSection = () => {
        const list = examSession.data.sentenceScramble || [];
        if (list.length === 0) return '';
        return `
            <div class="phase-container" id="accc-scramble-section" style="margin-top:1.75rem;">
                <div class="phase-header-banner">
                    <h3>${tExam('sub.scrambleTitle')}</h3>
                    <p>${tExam('sub.scrambleDesc')}</p>
                </div>
                <div class="phase-questions-list">
                    ${list.map((q, idx) => {
                        const chips = q.shuffledFichas || q.fichas || [];
                        const chosenIdx = Array.isArray(examSession.answers.sentenceScramble?.[q.id]) ? examSession.answers.sentenceScramble[q.id] : [];
                        const chosenSet = new Set(chosenIdx);
                        const remainingIdx = chips.map((_, ci) => ci).filter(ci => !chosenSet.has(ci));
                        return `
                            <div class="exam-question-card accc-scramble-card" data-ss-card="${escapeHtml(q.id)}">
                                <div class="q-header">
                                    <span class="q-number">${idx + 1} / ${list.length}</span>
                                    <div class="accc-scramble-actions">
                                        <button type="button" class="btn btn-ghost btn-sm" data-ss-undo="${escapeHtml(q.id)}" ${chosenIdx.length === 0 ? 'disabled' : ''}>${tExam('sub.undo')}</button>
                                        <button type="button" class="btn btn-ghost btn-sm" data-ss-clear="${escapeHtml(q.id)}" ${chosenIdx.length === 0 ? 'disabled' : ''}>${tExam('sub.clear')}</button>
                                    </div>
                                </div>
                                <div class="accc-scramble-tray ${chosenIdx.length === 0 ? 'is-empty' : ''}" data-ss-tray="${escapeHtml(q.id)}" data-placeholder="${escapeHtml(tExam('sub.scrambleTrayPh'))}">
                                    ${chosenIdx.map(ci => `<button type="button" class="accc-chip is-placed chinese-text" data-ci="${ci}">${escapeHtml(chips[ci])}</button>`).join('')}
                                </div>
                                <div class="accc-scramble-bank" data-ss-bank="${escapeHtml(q.id)}">
                                    ${remainingIdx.map(ci => `<button type="button" class="accc-chip chinese-text" data-ci="${ci}">${escapeHtml(chips[ci])}</button>`).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    };

    const renderErrorSpottingSection = () => {
        const list = examSession.data.errorSpotting || [];
        if (list.length === 0) return '';
        return `
            <div class="phase-container" id="accc-error-section" style="margin-top:1.75rem;">
                <div class="phase-header-banner">
                    <h3>${tExam('sub.errorSpotTitle')}</h3>
                    <p>${tExam('sub.errorSpotDesc')}</p>
                </div>
                <div class="phase-questions-list">
                    ${list.map((q, idx) => {
                        const st = examSession.answers.errorSpotting?.[q.id] || { segmentIdx: null, correctionIdx: null };
                        const hasSeg = Number.isInteger(st.segmentIdx);
                        return `
                            <div class="exam-question-card accc-error-card" data-es-card="${escapeHtml(q.id)}">
                                <div class="q-header"><span class="q-number">${idx + 1} / ${list.length}</span></div>
                                <div class="accc-error-sentence-box chinese-text">
                                    ${(q.segmentos || []).map((seg, si) => `
                                        <button type="button" class="accc-inline-seg ${st.segmentIdx === si ? 'selected' : ''}" data-es-seg="${escapeHtml(q.id)}" data-si="${si}">
                                            <span class="accc-inline-seg-text">${escapeHtml(seg)}</span>
                                            <span class="accc-inline-seg-tag">${String.fromCharCode(65 + si)}</span>
                                        </button>
                                    `).join('')}
                                </div>
                                ${hasSeg ? `
                                    <div class="accc-error-corrections">
                                        <div class="accc-corr-label">${tExam('sub.errorPickFix', { seg: String.fromCharCode(65 + st.segmentIdx) })}</div>
                                        <div class="phase4-options-list">
                                            ${(q.correcciones || []).map((fix, fi) => `
                                                <button type="button" class="phase4-opt-btn ${st.correctionIdx === fi ? 'selected' : ''}" data-es-fix="${escapeHtml(q.id)}" data-fi="${fi}">
                                                    <span class="opt-letter">${String.fromCharCode(65 + fi)}</span>
                                                    <span class="opt-text chinese-text">${escapeHtml(fix)}</span>
                                                </button>
                                            `).join('')}
                                        </div>
                                    </div>
                                ` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    };

    const renderGramaticaArea = () => `${renderClozeSection()}${renderScrambleSection()}${renderErrorSpottingSection()}`;

    const renderLecturaArea = () => {
        const dialogues = examSession.data.dialogueComplete || [];
        const vfs = examSession.data.readingVF || [];
        const mcqs = examSession.data.readingMcq || [];
        let html = '';

        if (dialogues.length > 0) {
            html += `
                <div class="phase-container">
                    <div class="phase-header-banner">
                        <h3>${tExam('sub.dialogueTitle')}</h3>
                        <p>${tExam('sub.dialogueDesc')}</p>
                    </div>
                    <div class="phase-questions-list">
                        ${dialogues.map((q, idx) => {
                            const chosen = examSession.answers.dialogueComplete?.[q.id];
                            return `
                                <div class="exam-question-card">
                                    <div class="q-header"><span class="q-number">${idx + 1} / ${dialogues.length}</span></div>
                                    <div class="accc-dialogue-box">
                                        ${(q.turnos || []).map(t => `
                                            <div class="accc-dialogue-turn ${t.hueco ? 'is-blank' : ''}">
                                                <span class="accc-speaker-pill">${escapeHtml(t.hablante)}</span>
                                                <span class="chinese-text">${t.hueco ? (chosen !== undefined ? escapeHtml(q.opciones[chosen]) : '＿＿＿＿＿＿') : escapeHtml(t.texto)}</span>
                                            </div>
                                        `).join('')}
                                    </div>
                                    <div class="phase4-options-list">
                                        ${(q.opciones || []).map((opt, optIdx) => `
                                            <button type="button" class="phase4-opt-btn ${chosen === optIdx ? 'selected' : ''}" data-dc-opt="${escapeHtml(q.id)}" data-idx="${optIdx}">
                                                <span class="opt-letter">${String.fromCharCode(65 + optIdx)}</span>
                                                <span class="opt-text chinese-text">${escapeHtml(opt)}</span>
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }

        if (vfs.length > 0) {
            html += `
                <div class="phase-container" style="${dialogues.length > 0 ? 'margin-top:1.75rem;' : ''}">
                    <div class="phase-header-banner">
                        <h3>${tExam('phase7.title')}</h3>
                        <p>${tExam('phase7.instructions')}</p>
                    </div>
                    ${vfs.map(story => `
                        <div class="phase7-story-card">
                            <h4 class="accc-story-title chinese-text">${escapeHtml(story.titulo)}</h4>
                            <p class="phase7-story-chinese chinese-text">${escapeHtml(story.historia).replace(/\n/g, '<br>')}</p>
                        </div>
                        <div class="phase-questions-list" style="margin-bottom:1.25rem;">
                            ${(story.verdadero_falso || []).map((q, idx) => {
                                const chosen = examSession.answers.readingVF?.[q.id];
                                return `
                                    <div class="exam-question-card">
                                        <div class="q-header"><span class="q-number">${idx + 1} / ${story.verdadero_falso.length}</span></div>
                                        <div class="phase7-statement-text chinese-text">${escapeHtml(q.afirmacion)}</div>
                                        <div class="phase7-vf-buttons">
                                            <button type="button" class="btn-vf ${chosen === true ? 'selected-true' : ''}" data-rvf-btn="${escapeHtml(q.id)}" data-val="true">✓ 是 (${tExam('eval.trueLabel')})</button>
                                            <button type="button" class="btn-vf ${chosen === false ? 'selected-false' : ''}" data-rvf-btn="${escapeHtml(q.id)}" data-val="false">✗ 否 (${tExam('eval.falseLabel')})</button>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `).join('')}
                </div>
            `;
        }

        if (mcqs.length > 0) {
            html += `
                <div class="phase-container" style="${(dialogues.length > 0 || vfs.length > 0) ? 'margin-top:1.75rem;' : ''}">
                    <div class="phase-header-banner">
                        <h3>${tExam('phase8.title')}</h3>
                        <p>${tExam('phase8.instructions')}</p>
                    </div>
                    ${mcqs.map(story => `
                        <div class="phase7-story-card">
                            <h4 class="accc-story-title chinese-text">${escapeHtml(story.titulo)}</h4>
                            <p class="phase7-story-chinese chinese-text">${escapeHtml(story.historia).replace(/\n/g, '<br>')}</p>
                        </div>
                        <div class="phase-questions-list" style="margin-bottom:1.25rem;">
                            ${(story.opcion_multiple || []).map((q, idx) => {
                                const chosen = examSession.answers.readingMcq?.[q.id];
                                return `
                                    <div class="exam-question-card">
                                        <div class="q-header"><span class="q-number">${idx + 1} / ${story.opcion_multiple.length}</span></div>
                                        <div class="phase7-mcq-prompt chinese-text">${escapeHtml(q.pregunta)}</div>
                                        <div class="phase4-options-list">
                                            ${(q.opciones || []).map((opt, optIdx) => `
                                                <button type="button" class="phase4-opt-btn ${chosen === optIdx ? 'selected' : ''}" data-rm-opt="${escapeHtml(q.id)}" data-idx="${optIdx}">
                                                    <span class="opt-letter">${String.fromCharCode(65 + optIdx)}</span>
                                                    <span class="opt-text chinese-text">${escapeHtml(opt)}</span>
                                                </button>
                                            `).join('')}
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `).join('')}
                </div>
            `;
        }
        return html;
    };

    const renderProduccionArea = () => {
        const prompts = examSession.data.writingPrompts || [];
        const sttSupported = Boolean(window.AppSTT && typeof window.AppSTT.isSupported === 'function' && window.AppSTT.isSupported());

        return `
            <div class="phase-container">
                <div class="phase-header-banner">
                    <h3>${tExam('writing.title')}</h3>
                    <p>${tExam('writing.instructions')}</p>
                </div>
                <div class="phase-questions-list">
                    ${prompts.map((q, idx) => {
                        const typed = examSession.answers.writingPrompts?.[q.id] || '';
                        const reqWords = q.palabras_obligatorias || [];
                        return `
                            <div class="exam-question-card accc-writing-card" data-wr-card="${escapeHtml(q.id)}">
                                <div class="q-header">
                                    <span class="q-number">${idx + 1} / ${prompts.length}</span>
                                    <span class="accc-grammar-pill">${escapeHtml(q.estructura_objetivo)}</span>
                                </div>
                                <div class="phase5-scenario-desc">${escapeHtml(getLocalizedText(q.escenario))}</div>
                                <div class="phase5-question-box"><div class="phase5-chinese-q chinese-text">${escapeHtml(q.pregunta)}</div></div>
                                <div class="accc-req-words-row">
                                    <span class="accc-req-label">${tExam('writing.requiredWordsLabel')}</span>
                                    ${reqWords.map(w => `
                                        <span class="accc-req-badge chinese-text ${typed.includes(w) ? 'is-met' : ''}" data-wr-req="${escapeHtml(q.id)}" data-word="${escapeHtml(w)}">
                                            ${typed.includes(w) ? '✓ ' : ''}${escapeHtml(w)}
                                        </span>
                                    `).join('')}
                                </div>
                                <div class="accc-writing-input-row">
                                    <textarea class="form-control phase5-textarea chinese-text" rows="3"
                                              data-wr-input="${escapeHtml(q.id)}"
                                              placeholder="${tExam('writing.placeholder')}">${escapeHtml(typed)}</textarea>
                                    ${sttSupported ? `
                                        <button type="button" class="btn btn-secondary btn-sm accc-mic-btn" data-wr-mic="${escapeHtml(q.id)}" title="${tExam('writing.micTooltip')}">
                                            ${ICON_MIC} <span>${tExam('writing.micBtn')}</span>
                                        </button>
                                    ` : ''}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    };

    // ----------------------------------------------------------
    // Listeners for Active Area
    // ----------------------------------------------------------
    const refreshSubSection = (selector, renderFn, initFn) => {
        const el = document.querySelector(selector);
        if (!el) return;
        const tmp = document.createElement('div');
        tmp.innerHTML = renderFn();
        const nextEl = tmp.firstElementChild;
        if (nextEl) {
            el.replaceWith(nextEl);
            updateStepperIndicators();
            initFn();
        }
    };

    const initClozeListeners = () => {
        const bank = examSession.data.cloze?.banco_palabras || [];
        const chipMap = new Map(bank.map(c => [c.chipId, c.word]));
        const section = document.getElementById('accc-cloze-section');
        if (!section) return;

        const placeChip = (qId, chipId, word) => {
            if (!examSession.answers.cloze) examSession.answers.cloze = {};
            if (!examSession.answers.clozeChips) examSession.answers.clozeChips = {};
            Object.keys(examSession.answers.clozeChips).forEach(existingId => {
                if (examSession.answers.clozeChips[existingId] === chipId) {
                    delete examSession.answers.clozeChips[existingId];
                    delete examSession.answers.cloze[existingId];
                }
            });
            examSession.answers.cloze[qId] = word;
            examSession.answers.clozeChips[qId] = chipId;
            selectedClozeChipId = null;
            saveExamState();
            refreshSubSection('#accc-cloze-section', renderClozeSection, initClozeListeners);
        };

        section.querySelectorAll('.phase3-word-chip').forEach(chip => {
            const chipId = chip.dataset.chipId;
            const word = chip.dataset.word;
            chip.addEventListener('dragstart', (e) => {
                if (chip.disabled) return;
                e.dataTransfer.setData('text/plain', JSON.stringify({ chipId, word }));
                e.dataTransfer.effectAllowed = 'move';
            });
            chip.addEventListener('click', () => {
                if (chip.disabled) return;
                selectedClozeChipId = (selectedClozeChipId === chipId) ? null : chipId;
                section.querySelectorAll('.phase3-word-chip').forEach(c => c.classList.toggle('selected', c.dataset.chipId === selectedClozeChipId));
            });
        });

        section.querySelectorAll('.phase3-drop-slot').forEach(slot => {
            const qId = slot.dataset.clozeId;
            slot.addEventListener('dragover', (e) => { e.preventDefault(); slot.classList.add('drag-over'); });
            slot.addEventListener('dragleave', () => slot.classList.remove('drag-over'));
            slot.addEventListener('drop', (e) => {
                e.preventDefault();
                slot.classList.remove('drag-over');
                try {
                    const p = JSON.parse(e.dataTransfer.getData('text/plain') || '{}');
                    if (p.chipId && p.word) placeChip(qId, p.chipId, p.word);
                } catch (_) {}
            });
            slot.addEventListener('click', () => {
                if (selectedClozeChipId && chipMap.has(selectedClozeChipId)) {
                    placeChip(qId, selectedClozeChipId, chipMap.get(selectedClozeChipId));
                } else if (examSession.answers.cloze?.[qId]) {
                    delete examSession.answers.cloze[qId];
                    delete examSession.answers.clozeChips[qId];
                    saveExamState();
                    refreshSubSection('#accc-cloze-section', renderClozeSection, initClozeListeners);
                }
            });
        });
    };

    const initScrambleListeners = () => {
        destroyScrambleSortables();
        const sec = document.getElementById('accc-scramble-section');
        if (!sec) return;

        const syncTrayState = (id, cardEl) => {
            const tray = cardEl.querySelector(`[data-ss-tray="${id}"]`);
            const bank = cardEl.querySelector(`[data-ss-bank="${id}"]`);
            if (!tray || !bank) return;
            const trayChips = Array.from(tray.querySelectorAll('.accc-chip'));
            const indices = trayChips.map(el => parseInt(el.dataset.ci, 10)).filter(Number.isInteger);
            trayChips.forEach(el => el.classList.add('is-placed'));
            bank.querySelectorAll('.accc-chip').forEach(el => el.classList.remove('is-placed'));

            examSession.answers.sentenceScramble[id] = indices;
            tray.classList.toggle('is-empty', indices.length === 0);
            const undoBtn = cardEl.querySelector(`[data-ss-undo="${id}"]`);
            const clearBtn = cardEl.querySelector(`[data-ss-clear="${id}"]`);
            if (undoBtn) undoBtn.disabled = indices.length === 0;
            if (clearBtn) clearBtn.disabled = indices.length === 0;
            saveExamState();
            updateStepperIndicators();
        };

        sec.querySelectorAll('[data-ss-card]').forEach(cardEl => {
            const id = cardEl.dataset.ssCard;
            const tray = cardEl.querySelector(`[data-ss-tray="${id}"]`);
            const bank = cardEl.querySelector(`[data-ss-bank="${id}"]`);
            if (!tray || !bank) return;

            if (typeof window.Sortable === 'function') {
                const groupName = `scramble-${id}`;
                activeSortableInstances.push(
                    window.Sortable.create(tray, {
                        group: groupName,
                        animation: 150,
                        draggable: '.accc-chip',
                        ghostClass: 'sortable-ghost',
                        chosenClass: 'sortable-chosen',
                        onAdd: () => syncTrayState(id, cardEl),
                        onUpdate: () => syncTrayState(id, cardEl),
                        onRemove: () => syncTrayState(id, cardEl)
                    }),
                    window.Sortable.create(bank, {
                        group: groupName,
                        animation: 150,
                        sort: false,
                        draggable: '.accc-chip',
                        ghostClass: 'sortable-ghost',
                        chosenClass: 'sortable-chosen'
                    })
                );
            }

            // Click-to-move fallback & convenience
            cardEl.addEventListener('click', (e) => {
                const chip = e.target.closest('.accc-chip');
                if (!chip) return;
                if (chip.parentElement === bank) {
                    tray.appendChild(chip);
                    syncTrayState(id, cardEl);
                } else if (chip.parentElement === tray) {
                    bank.appendChild(chip);
                    syncTrayState(id, cardEl);
                }
            });

            cardEl.querySelector(`[data-ss-undo="${id}"]`)?.addEventListener('click', () => {
                const trayChips = tray.querySelectorAll('.accc-chip');
                if (trayChips.length === 0) return;
                bank.appendChild(trayChips[trayChips.length - 1]);
                syncTrayState(id, cardEl);
            });

            cardEl.querySelector(`[data-ss-clear="${id}"]`)?.addEventListener('click', () => {
                Array.from(tray.querySelectorAll('.accc-chip')).forEach(el => bank.appendChild(el));
                syncTrayState(id, cardEl);
            });
        });
    };

    const initErrorSpottingListeners = () => {
        const sec = document.getElementById('accc-error-section');
        if (!sec) return;
        const refresh = () => refreshSubSection('#accc-error-section', renderErrorSpottingSection, initErrorSpottingListeners);

        sec.querySelectorAll('[data-es-seg]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.esSeg;
                const si = parseInt(btn.dataset.si, 10);
                const prev = examSession.answers.errorSpotting[id] || {};
                examSession.answers.errorSpotting[id] = { segmentIdx: si, correctionIdx: prev.segmentIdx === si ? prev.correctionIdx : null };
                saveExamState();
                refresh();
            });
        });
        sec.querySelectorAll('[data-es-fix]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.esFix;
                const fi = parseInt(btn.dataset.fi, 10);
                const prev = examSession.answers.errorSpotting[id] || {};
                examSession.answers.errorSpotting[id] = { segmentIdx: prev.segmentIdx, correctionIdx: fi };
                saveExamState();
                refresh();
            });
        });
    };

    const initAreaListeners = (areaKey, container) => {
        if (areaKey === 'escucha') {
            container.querySelectorAll('[data-lm-play]').forEach(btn => {
                btn.addEventListener('click', async () => {
                    const id = btn.dataset.lmPlay;
                    const q = (examSession.data.listeningMcq || []).find(x => x.id === id);
                    if (!q) return;
                    const used = Number(examSession.answers.listeningMcqPlays[id] || 0);
                    if (used >= MAX_LISTENING_PLAYS) return;
                    examSession.answers.listeningMcqPlays[id] = used + 1;
                    const rem = Math.max(0, MAX_LISTENING_PLAYS - examSession.answers.listeningMcqPlays[id]);
                    saveExamState();
                    const badge = container.querySelector(`[data-lm-badge="${id}"]`);
                    if (badge) { badge.textContent = `${rem}/${MAX_LISTENING_PLAYS}`; badge.classList.toggle('is-exhausted', rem <= 0); }
                    btn.disabled = true;
                    const txt = btn.querySelector('.listening-btn-text');
                    if (txt) txt.textContent = tExam('phase1.playing');
                    if (window.AppTTS?.speakSequence) {
                        await window.AppTTS.speakSequence(q.turnos || [], { rate: 1.0, buttonEl: btn });
                    }
                    if (rem <= 0) {
                        btn.disabled = true;
                        if (txt) txt.textContent = tExam('phase1.noReplays');
                    } else {
                        btn.disabled = false;
                        if (txt) txt.textContent = tExam('phase1.replayAudio');
                    }
                });
            });

            container.querySelectorAll('[data-lm-opt]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.lmOpt;
                    const idx = parseInt(btn.dataset.idx, 10);
                    examSession.answers.listeningMcq[id] = idx;
                    saveExamState();
                    btn.closest('.exam-question-card')?.querySelectorAll('[data-lm-opt]').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    updateStepperIndicators();
                });
            });

            container.querySelectorAll('[data-ld-play]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.ldPlay;
                    const rate = parseFloat(btn.dataset.rate || '1') || 1;
                    const q = (examSession.data.listeningDictation || []).find(x => x.id === id);
                    if (q && window.AppTTS?.speak) {
                        window.AppTTS.speak(q.texto, { rate, buttonEl: btn });
                    }
                });
            });

            container.querySelectorAll('[data-ld-mode]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.ldMode;
                    examSession.answers.listeningDictationMode[id] = btn.dataset.mode;
                    saveExamState();
                    renderExam();
                });
            });

            container.querySelectorAll('[data-ld-input]').forEach(input => {
                const id = input.dataset.ldInput;
                if ((examSession.answers.listeningDictationMode?.[id] || 'hanzi') === 'pinyin' && typeof window.attachPinyinToneInput === 'function') {
                    window.attachPinyinToneInput(input);
                }
                input.addEventListener('input', (e) => {
                    examSession.answers.listeningDictation[id] = e.target.value;
                    saveExamState();
                    updateStepperIndicators();
                });
            });
        } else if (areaKey === 'lexico') {
            container.querySelectorAll('[data-py-input]').forEach(input => {
                if (typeof window.attachPinyinToneInput === 'function') window.attachPinyinToneInput(input);
                input.addEventListener('input', (e) => {
                    examSession.answers.pinyin[input.dataset.pyInput] = e.target.value;
                    saveExamState();
                    updateStepperIndicators();
                });
            });

            container.querySelectorAll('[data-clf-opt]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.clfOpt;
                    const idx = parseInt(btn.dataset.idx, 10);
                    examSession.answers.classifiers[id] = idx;
                    saveExamState();
                    const card = btn.closest('.exam-question-card');
                    card?.querySelectorAll('[data-clf-opt]').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    const blank = card?.querySelector('.accc-clf-blank');
                    if (blank) blank.textContent = btn.textContent.trim();
                    updateStepperIndicators();
                });
            });
        } else if (areaKey === 'gramatica') {
            initClozeListeners();
            initScrambleListeners();
            initErrorSpottingListeners();
        } else if (areaKey === 'lectura') {
            container.querySelectorAll('[data-dc-opt]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.dcOpt;
                    const idx = parseInt(btn.dataset.idx, 10);
                    examSession.answers.dialogueComplete[id] = idx;
                    saveExamState();
                    const card = btn.closest('.exam-question-card');
                    card?.querySelectorAll('[data-dc-opt]').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    const blank = card?.querySelector('.accc-dialogue-turn.is-blank span:last-child');
                    if (blank) blank.textContent = btn.querySelector('.opt-text')?.textContent || '';
                    updateStepperIndicators();
                });
            });

            container.querySelectorAll('[data-rvf-btn]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.rvfBtn;
                    const val = btn.dataset.val === 'true';
                    examSession.answers.readingVF[id] = val;
                    saveExamState();
                    const card = btn.closest('.exam-question-card');
                    card?.querySelectorAll('[data-rvf-btn]').forEach(b => b.classList.remove('selected-true', 'selected-false'));
                    btn.classList.add(val ? 'selected-true' : 'selected-false');
                    updateStepperIndicators();
                });
            });

            container.querySelectorAll('[data-rm-opt]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.rmOpt;
                    const idx = parseInt(btn.dataset.idx, 10);
                    examSession.answers.readingMcq[id] = idx;
                    saveExamState();
                    btn.closest('.exam-question-card')?.querySelectorAll('[data-rm-opt]').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    updateStepperIndicators();
                });
            });
        } else if (areaKey === 'produccion') {
            const updateReqBadges = (card, id, text) => {
                card.querySelectorAll(`[data-wr-req="${id}"]`).forEach(badge => {
                    const word = badge.dataset.word;
                    const met = text.includes(word);
                    badge.classList.toggle('is-met', met);
                    badge.textContent = met ? `✓ ${word}` : word;
                });
            };

            container.querySelectorAll('[data-wr-input]').forEach(ta => {
                ta.addEventListener('input', (e) => {
                    const id = ta.dataset.wrInput;
                    const val = e.target.value;
                    examSession.answers.writingPrompts[id] = val;
                    saveExamState();
                    updateReqBadges(ta.closest('.exam-question-card'), id, val);
                    updateStepperIndicators();
                });
            });

            container.querySelectorAll('[data-wr-mic]').forEach(btn => {
                btn.addEventListener('click', () => {
                    if (!window.AppSTT) return;
                    const id = btn.dataset.wrMic;
                    const ta = container.querySelector(`[data-wr-input="${id}"]`);
                    if (!ta) return;

                    if (window.AppSTT.isListening()) {
                        window.AppSTT.stop();
                        btn.classList.remove('is-listening');
                        return;
                    }

                    const baseText = ta.value;
                    btn.classList.add('is-listening');
                    window.AppSTT.start({
                        lang: 'zh-TW',
                        onInterim: (txt) => {
                            ta.value = baseText ? `${baseText}${txt}` : txt;
                            updateReqBadges(ta.closest('.exam-question-card'), id, ta.value);
                        },
                        onResult: (finalTxt) => {
                            const merged = baseText ? `${baseText}${finalTxt}` : finalTxt;
                            ta.value = merged;
                            examSession.answers.writingPrompts[id] = merged;
                            saveExamState();
                            updateReqBadges(ta.closest('.exam-question-card'), id, merged);
                            updateStepperIndicators();
                        },
                        onError: (_code, msg) => {
                            btn.classList.remove('is-listening');
                            if (typeof showToast === 'function' && msg) showToast(msg, 'warning');
                        },
                        onEnd: () => {
                            btn.classList.remove('is-listening');
                        }
                    });
                });
            });
        }
    };

    // ----------------------------------------------------------
    // Results Screen (Layer 1 Local + Optional AI + SRS Bridge)
    // ----------------------------------------------------------
    const renderExamResults = (container) => {
        const res = examSession.results;
        if (!res) {
            container.innerHTML = `<p>${tExam('results.noResults')}</p>`;
            return;
        }
        const isPassing = res.percentage >= 60;
        const letters = ['A', 'B', 'C', 'D'];
        const answeredWritingCount = (res.details.writingPrompts || []).filter(w => (w.userAnswer || '').trim().length > 0).length;

        const breakdownCards = examSession.activeAreas.map(key => {
            const sc = res.areaScores[key] || { score: 0, max: 0 };
            return `
                <div class="breakdown-card">
                    <div class="b-phase">${getAreaLabel(key)}</div>
                    <div class="b-score">${sc.score} / ${sc.max} pts</div>
                </div>
            `;
        }).join('');

        const renderReviewList = (areaKey) => {
            const d = res.details;
            if (areaKey === 'escucha') {
                const lmHtml = (d.listeningMcq || []).map((x, idx) => `
                    <div class="review-item ${x.isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-item-header">
                            <span class="chinese-text">${idx + 1}. ${escapeHtml(x.item.pregunta)}</span>
                            <span class="review-status">${x.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                        </div>
                        <div class="review-listening-transcript">
                            <div class="review-transcript-header">
                                <strong>${tExam('review.transcript')}</strong>
                                <button type="button" class="btn btn-secondary btn-sm review-listening-play-btn" data-rev-lm="${escapeHtml(x.item.id)}">${ICON_VOLUME} <span>${tExam('review.listenAgain')}</span></button>
                            </div>
                            ${(x.item.turnos || []).map(t => `<div class="review-transcript-line"><span class="transcript-speaker">${t.genero === 'male' ? '👨' : '👩'} ${escapeHtml(t.hablante)}:</span><span class="transcript-chinese chinese-text">${escapeHtml(t.texto)}</span></div>`).join('')}
                        </div>
                        <div class="review-content-row chinese-text">
                            <div>${tExam('review.yourAnswer')} <strong>${x.userIdx !== undefined ? `(${letters[x.userIdx]}) ${escapeHtml(x.item.opciones[x.userIdx])}` : tExam('eval.noAnswer')}</strong></div>
                            <div>${tExam('review.correctAnswer')} <strong class="text-success">(${letters[x.item.respuesta_correcta]}) ${escapeHtml(x.item.opciones[x.item.respuesta_correcta])}</strong></div>
                        </div>
                        <p class="review-explanation">${escapeHtml(getLocalizedText(x.item.explanation))}</p>
                    </div>
                `).join('');

                const ldHtml = (d.listeningDictation || []).map((x, idx) => `
                    <div class="review-item ${x.isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-item-header">
                            <span>${tExam('sub.dictationTitle')} #${idx + 1}</span>
                            <span class="review-status">${x.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                        </div>
                        <div class="review-content-row chinese-text">
                            <div>${tExam('review.yourAnswer')} <strong>${escapeHtml(x.userAnswer || tExam('eval.noAnswer'))}</strong></div>
                            <div>${tExam('review.correctAnswer')} <strong class="text-success">${escapeHtml(x.item.texto)}</strong> (<code>${escapeHtml(x.item.pinyin)}</code>)</div>
                        </div>
                        <button type="button" class="btn btn-ghost btn-sm tts-btn" data-tts-text="${escapeHtml(x.item.texto)}" data-tts-rate="1">${ICON_VOLUME} <span>${tExam('review.listenAgain')}</span></button>
                        <p class="review-explanation">${escapeHtml(getLocalizedText(x.item.explanation))}</p>
                    </div>
                `).join('');
                return lmHtml + ldHtml;
            }

            if (areaKey === 'lexico') {
                const pyHtml = (d.pinyin || []).map((x, idx) => `
                    <div class="review-item ${x.isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-item-header">
                            <span>${idx + 1}. <strong class="chinese-text" style="font-size:1.2rem;">${escapeHtml(x.item.hanzi)}</strong></span>
                            <span class="review-status">${x.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                        </div>
                        <div class="review-content-row">
                            <div>${tExam('review.yourPinyin')} <code>${escapeHtml(x.userAnswer || tExam('eval.noAnswer'))}</code></div>
                            <div>${tExam('review.expectedPinyin')} <code>${escapeHtml(x.item.pinyin)}</code></div>
                        </div>
                    </div>
                `).join('');
                const clfHtml = (d.classifiers || []).map((x, idx) => `
                    <div class="review-item ${x.isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-item-header">
                            <span class="chinese-text">${tExam('sub.classifiersTitle')} #${idx + 1} · 一 [ ___ ] ${escapeHtml(x.item.noun)}</span>
                            <span class="review-status">${x.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                        </div>
                        <div class="review-content-row chinese-text">
                            <div>${tExam('review.yourChoice')} <strong>${x.userIdx !== undefined ? escapeHtml(x.item.opciones[x.userIdx]) : tExam('eval.noAnswer')}</strong></div>
                            <div>${tExam('review.correctOption')} <strong class="text-success">${escapeHtml(x.item.correctClf)}</strong> (${escapeHtml(x.item.correctClfPinyin)})</div>
                        </div>
                    </div>
                `).join('');
                return pyHtml + clfHtml;
            }

            if (areaKey === 'gramatica') {
                const cdHtml = (d.cloze || []).map((x, idx) => `
                    <div class="review-item ${x.isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-item-header">
                            <span class="chinese-text">${idx + 1}. ${escapeHtml(x.item.oracion)}</span>
                            <span class="review-status">${x.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                        </div>
                        <div class="review-content-row chinese-text">
                            <div>${tExam('review.yourAnswer')} <strong>${escapeHtml(x.userAnswer || tExam('eval.noAnswer'))}</strong></div>
                            <div>${tExam('review.correctAnswer')} <strong class="text-success">${escapeHtml(x.item.palabra_faltante)}</strong></div>
                        </div>
                        ${x.item.explanation ? `<p class="review-explanation">${escapeHtml(getLocalizedText(x.item.explanation))}</p>` : ''}
                    </div>
                `).join('');
                const ssHtml = (d.sentenceScramble || []).map((x, idx) => `
                    <div class="review-item ${x.isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-item-header">
                            <span>${tExam('sub.scrambleTitle')} #${idx + 1} · ${escapeHtml(getLocalizedText(x.item.pista))}</span>
                            <span class="review-status">${x.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                        </div>
                        <div class="review-content-row chinese-text">
                            <div>${tExam('review.yourSentence')} <strong>${escapeHtml(x.userAnswer || tExam('eval.noAnswer'))}</strong></div>
                            <div>${tExam('review.correctAnswer')} <strong class="text-success">${escapeHtml((x.item.respuestas_validas || [])[0] || '')}</strong></div>
                        </div>
                        <p class="review-explanation">${escapeHtml(getLocalizedText(x.item.explanation))}</p>
                    </div>
                `).join('');
                const esHtml = (d.errorSpotting || []).map((x, idx) => `
                    <div class="review-item ${x.pts === 1 ? 'correct' : (x.pts > 0 ? 'partial' : 'incorrect')}">
                        <div class="review-item-header">
                            <span class="chinese-text">${tExam('sub.errorSpotTitle')} #${idx + 1} · ${escapeHtml((x.item.segmentos || []).join(' '))}</span>
                            <span class="review-status">${x.pts} / 1 pt</span>
                        </div>
                        <div class="review-content-row chinese-text">
                            <div>${tExam('review.yourChoice')} <strong>${Number.isInteger(x.state.segmentIdx) ? `${letters[x.state.segmentIdx]}` : tExam('eval.noAnswer')}${Number.isInteger(x.state.correctionIdx) ? ` → ${escapeHtml(x.item.correcciones[x.state.correctionIdx])}` : ''}</strong></div>
                            <div>${tExam('review.correctAnswer')} <strong class="text-success">${letters[x.item.indice_error]} → ${escapeHtml(x.item.correcciones[x.item.correccion_correcta])}</strong> (${escapeHtml(x.item.oracion_corregida)})</div>
                        </div>
                        <p class="review-explanation">${escapeHtml(getLocalizedText(x.item.explanation))}</p>
                    </div>
                `).join('');
                return cdHtml + ssHtml + esHtml;
            }

            if (areaKey === 'lectura') {
                const dcHtml = (d.dialogueComplete || []).map((x, idx) => `
                    <div class="review-item ${x.isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-item-header">
                            <span>${tExam('sub.dialogueTitle')} #${idx + 1}</span>
                            <span class="review-status">${x.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                        </div>
                        <div class="review-content-row chinese-text">
                            <div>${tExam('review.yourChoice')} <strong>${x.userIdx !== undefined ? escapeHtml(x.item.opciones[x.userIdx]) : tExam('eval.noAnswer')}</strong></div>
                            <div>${tExam('review.correctOption')} <strong class="text-success">${escapeHtml(x.item.opciones[x.item.respuesta_correcta])}</strong></div>
                        </div>
                        <p class="review-explanation">${escapeHtml(getLocalizedText(x.item.explanation))}</p>
                    </div>
                `).join('');
                const vfHtml = (d.readingVF || []).map(st => (st.qResults || []).map((qr, idx) => `
                    <div class="review-item ${qr.isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-item-header">
                            <span class="chinese-text">${escapeHtml(st.story.titulo)} #${idx + 1} · ${escapeHtml(qr.question.afirmacion)}</span>
                            <span class="review-status">${qr.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                        </div>
                        <div class="review-content-row">
                            <div>${tExam('review.yourAnswer')} <strong>${qr.userVal === undefined ? tExam('eval.noAnswer') : (qr.userVal ? tExam('eval.trueLabel') : tExam('eval.falseLabel'))}</strong></div>
                            <div>${tExam('review.correctAnswer')} <strong class="text-success">${qr.question.es_verdadera ? tExam('eval.trueLabel') : tExam('eval.falseLabel')}</strong></div>
                        </div>
                        <p class="review-explanation">${escapeHtml(getLocalizedText(qr.question.explanation))}</p>
                    </div>
                `).join('')).join('');
                const rmHtml = (d.readingMcq || []).map(st => (st.qResults || []).map((qr, idx) => `
                    <div class="review-item ${qr.isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-item-header">
                            <span class="chinese-text">${escapeHtml(st.story.titulo)} #${idx + 1} · ${escapeHtml(qr.question.pregunta)}</span>
                            <span class="review-status">${qr.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                        </div>
                        <div class="review-content-row chinese-text">
                            <div>${tExam('review.yourChoice')} <strong>${qr.userIdx !== undefined ? escapeHtml(qr.question.opciones[qr.userIdx]) : tExam('eval.noAnswer')}</strong></div>
                            <div>${tExam('review.correctOption')} <strong class="text-success">${escapeHtml(qr.question.opciones[qr.question.respuesta_correcta])}</strong></div>
                        </div>
                        <p class="review-explanation">${escapeHtml(getLocalizedText(qr.question.explanation))}</p>
                    </div>
                `).join('')).join('');
                return dcHtml + vfHtml + rmHtml;
            }

            if (areaKey === 'produccion') {
                return (d.writingPrompts || []).map((wp, idx) => {
                    const effectiveScore = wp.aiEval ? wp.aiEval.puntaje : wp.localScore;
                    return `
                        <div class="review-item accc-writing-review ${effectiveScore >= 1 ? 'correct' : (effectiveScore > 0 ? 'partial' : 'incorrect')}">
                            <div class="review-item-header">
                                <span>${idx + 1}. ${escapeHtml(getLocalizedText(wp.item.escenario))}</span>
                                <span class="review-status">${effectiveScore} / 1 pt</span>
                            </div>
                            <div class="review-q-prompt chinese-text">${escapeHtml(wp.item.pregunta)}</div>
                            <div class="review-content-row">
                                <div>${tExam('review.yourSentence')} <strong class="chinese-text">${escapeHtml(wp.userAnswer || tExam('eval.noAnswer'))}</strong></div>
                            </div>

                            <div class="accc-req-words-row">
                                ${wp.reqStatus.map(r => `<span class="accc-req-badge chinese-text ${r.present ? 'is-met' : 'is-missing'}">${r.present ? '✓' : '✗'} ${escapeHtml(r.word)}</span>`).join('')}
                            </div>

                            ${wp.aiEval ? `
                                <div class="review-ai-feedback">
                                    <p><strong>${tExam('writing.feedbackLabel')}</strong> ${escapeHtml(wp.aiEval.comentario)}</p>
                                    ${wp.aiEval.correccion_sugerida ? `
                                        <div class="accc-model-row">
                                            <p style="margin:0;"><strong>${tExam('review.modelAnswer')}</strong> <span class="chinese-text">${escapeHtml(wp.aiEval.correccion_sugerida)}</span></p>
                                            <button type="button" class="btn btn-ghost btn-sm tts-btn" data-tts-text="${escapeHtml(wp.aiEval.correccion_sugerida)}" data-tts-rate="1">${ICON_VOLUME}</button>
                                        </div>
                                    ` : ''}
                                </div>
                            ` : ((wp.syntaxIssues || []).length > 0 ? `
                                <div class="accc-syntax-alerts">
                                    <strong>${tExam('writing.grammarNotesTitle')}</strong>
                                    ${wp.syntaxIssues.map(iss => `<div class="accc-syntax-alert-item"><span>${escapeHtml(iss.title)}</span>: ${escapeHtml(iss.message)}</div>`).join('')}
                                </div>
                            ` : '')}

                            <div class="accc-models-box">
                                <strong>${tExam('writing.modelAnswersTitle')}</strong>
                                ${(wp.item.respuestas_modelo || []).map(m => `
                                    <div class="accc-model-row">
                                        <span class="chinese-text">${escapeHtml(m)}</span>
                                        <button type="button" class="btn btn-ghost btn-sm tts-btn" data-tts-text="${escapeHtml(m)}" data-tts-rate="1">${ICON_VOLUME}</button>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `;
                }).join('');
            }
            return '';
        };

        const firstTab = examSession.activeAreas[0] || 'lexico';

        container.innerHTML = `
            <div class="exam-results-container">
                <div class="exam-score-hero ${isPassing ? 'passing' : 'failing'}">
                    <div class="score-badge">${isPassing ? tExam('results.passedBadge') : tExam('results.failedBadge')}</div>
                    <div class="score-circle">
                        <span class="score-number">${res.percentage}%</span>
                        <span class="score-points">${res.totalScore} / ${res.maxScore} pts</span>
                    </div>
                    <p class="score-feedback-text">${escapeHtml(res.aiSummary || tExam('eval.defaultSummary'))}</p>
                    <div class="results-actions">
                        <button type="button" class="btn btn-primary" id="btn-configure-new-exam">${tExam('results.newExam')}</button>
                        <button type="button" class="btn btn-secondary" id="btn-review-library">${tExam('results.goToLibrary')}</button>
                    </div>
                </div>

                ${(answeredWritingCount > 0 && examSession.aiEvalState === 'error') ? `
                    <div class="accc-optional-ai-banner">
                        <div>
                            <p class="accc-ai-err" style="margin:0;">${escapeHtml(examSession.aiEvalError || tExam('writing.evalUnavailable'))}</p>
                        </div>
                        <button type="button" class="btn btn-secondary btn-sm" id="btn-eval-writing-ai">${tExam('writing.retryEvalBtn')}</button>
                    </div>
                ` : ''}

                ${((res.matchedMissedCards || []).length > 0 || (res.missedGrammar || []).length > 0) ? `
                    <div class="tocfl-weakness-panel">
                        <div class="tocfl-weakness-header">
                            <div>
                                <h3>${tExam('tocfl.results.weaknessTitle')}</h3>
                                ${res.matchedMissedCards.length > 0 ? `<span class="accc-srs-auto-badge">${tExam('srs.autoAddedNotice', { count: res.matchedMissedCards.length })}</span>` : ''}
                            </div>
                            ${res.matchedMissedCards.length > 0 ? `
                                <button type="button" class="btn btn-primary btn-sm" id="btn-accc-review-study">
                                    ${tExam('srs.reviewInStudyBtn')} &rarr;
                                </button>
                            ` : ''}
                        </div>
                        ${res.matchedMissedCards.length > 0 ? `
                            <div class="tocfl-weakness-chips">
                                ${res.matchedMissedCards.map(({ word }) => `<span class="tocfl-weak-word chinese-text">${escapeHtml(word.tradicional)} <small>(${escapeHtml(word.pinyin)})</small></span>`).join('')}
                            </div>
                        ` : ''}
                        ${res.missedGrammar.length > 0 ? `
                            <div class="tocfl-weakness-grammar">
                                <strong>${tExam('tocfl.results.grammarToReview')}:</strong>
                                ${res.missedGrammar.map(g => `<span class="tocfl-grammar-tag chinese-text">${escapeHtml(g)}</span>`).join(' ')}
                            </div>
                        ` : ''}
                    </div>
                ` : ''}

                <div class="exam-breakdown-cards">${breakdownCards}</div>

                <div class="exam-review-section">
                    <h3 class="review-title">${tExam('results.detailedReview')}</h3>
                    <div class="review-tabs">
                        ${examSession.activeAreas.map((key, idx) => `
                            <button type="button" class="review-tab-btn ${idx === 0 ? 'active' : ''}" data-review-area="${key}">${getAreaLabel(key)}</button>
                        `).join('')}
                    </div>
                    <div class="review-phase-details" id="review-area-details">
                        ${renderReviewList(firstTab)}
                    </div>
                </div>
            </div>
        `;

        const bindReviewDynamicHandlers = () => {
            container.querySelectorAll('[data-rev-lm]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const entry = (res.details.listeningMcq || []).find(x => x.item.id === btn.dataset.revLm);
                    if (entry && window.AppTTS?.speakSequence) {
                        window.AppTTS.speakSequence(entry.item.turnos || [], { rate: 1.0, buttonEl: btn });
                    }
                });
            });
        };
        bindReviewDynamicHandlers();

        container.querySelectorAll('[data-review-area]').forEach(btn => {
            btn.addEventListener('click', () => {
                container.querySelectorAll('[data-review-area]').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const detailsEl = container.querySelector('#review-area-details');
                if (detailsEl) {
                    detailsEl.innerHTML = renderReviewList(btn.dataset.reviewArea);
                    bindReviewDynamicHandlers();
                }
            });
        });

        container.querySelector('#btn-configure-new-exam')?.addEventListener('click', () => {
            examSession = createEmptySession();
            saveExamState();
            renderExam();
        });
        container.querySelector('#btn-review-library')?.addEventListener('click', () => {
            if (typeof navigateTo === 'function') navigateTo('biblioteca');
        });
        container.querySelector('#btn-eval-writing-ai')?.addEventListener('click', runOptionalAIWritingEvaluation);
        container.querySelector('#btn-accc-review-study')?.addEventListener('click', openStudyModeDue);
    };

    const initExamMode = () => {
        loadExamState();
        renderExam();
    };

    window.initExamMode = initExamMode;
    window.renderExam = renderExam;
})();
