/**
 * =====================================================
 * AppChino (Formosa Notes) — config.js
 * ÚNICA FUENTE DE VERDAD (Single Source of Truth)
 * 
 * Basado en el estándar pedagógico de Taiwán (TOCFL / 詞類表):
 * 1. Categorías Gramaticales: N, V, Adv, Conj, Prep, M, Ptc, Det, Num, Phr
 * 2. Subclasificación Verbal de 12 tipos (動詞分類): V, Vi, V-sep, Vs, Vst, Vs-attr, Vs-pred, Vs-sep, Vaux, Vp, Vpt, Vp-sep
 * 3. Configuración del Motor de Sintagmas Magnéticos y Slots Canónicos SVO Chino
 * 4. Lecciones, Idiomas (Lazy Load), Fuentes, Parámetros UI e IA Generativa
 * =====================================================
 */

const LESSON_COUNT = 12;

const APP_CONFIG = {
    app: {
        name: 'Formosa Notes',
        version: '5.8.4',
        dataVersion: '5.8.4',
        coreDataPath: 'data/core.json',
        // IDs de tarjetas semilla eliminadas: se purgan del localStorage al migrar
        removedSeedIds: [
            'id_n_yundong_sport',
            'id_n_weibo_micro',
            'id_mty015_chenyuemei',
            'id_mty016_liminghua',
            'id_mty017_wangkaiwen',
            'id_mty018_zhangyijun',
            'id_mty019_maantong',
            'id_mty028_tianzhong',
            'id_l3_bairuyu',
            'id_l11_lin'
        ],
    },

    // =====================================================
    // 0. FEATURE FLAGS POR ENTORNO
    // =====================================================
    features: {
        // Modo Conversación en pruebas: solo visible/accesible desde localhost
        quickOral: typeof location !== 'undefined' &&
            ['localhost', '127.0.0.1', '::1'].includes(location.hostname)
    },

    // =====================================================
    // 1. IDIOMAS SOPORTADOS (i18n v2 — Modular JSON + Overlays)
    // =====================================================
    languages: {
        default: 'es',
        fallback: 'es',
        storageKey: 'appchino_lang',
        uiNamespaces: ['ui', 'exam', 'oral', 'syntax', 'ai'],
        available: {
            es: {
                code: 'es',
                bcp47: 'es-ES',
                dir: 'ltr',
                name: 'Español',
                flag: '🇪🇸',
                localesDir: 'locales/es',
                contentPath: 'locales/es/content.json',
                aiLangName: 'español'
            },
            en: {
                code: 'en',
                bcp47: 'en-US',
                dir: 'ltr',
                name: 'English',
                flag: '🇺🇸',
                localesDir: 'locales/en',
                contentPath: 'locales/en/content.json',
                aiLangName: 'English'
            }
        }
    },

    // =====================================================
    // 2. LIBROS Y LECCIONES (B#L# — Escalable a Libro 2+)
    // =====================================================
    books: {
        allFilterId: 'todos',
        items: [
            {
                id: '1',
                number: 1,
                shortLabel: 'B1'
            }
        ]
    },

    lessons: {
        count: LESSON_COUNT,
        allFilterId: 'todas',
        allowUnassigned: true,
        unassignedFilterId: 'ninguna',
        unassignedSymbol: '/',
        items: Array.from({ length: LESSON_COUNT }, (_, idx) => {
            const num = idx + 1;
            return {
                id: String(num),
                book: 1,
                number: num,
                shortLabel: `B1L${num}`
            };
        })
    },

    // =====================================================
    // 2B. CLASIFICACIÓN PARALELA TOCFL (Band A+, W1–W2+, Escalable)
    // =====================================================
    tocfl: {
        allFilterId: 'todos',
        unassignedFilterId: 'sin_tocfl',
        manifestPath: 'data/tocfl/manifest.json',
        officialTargets: {
            A1: { words: 750, labelKey: 'tocflTargetA1', passAccuracy: 60 },
            A2: { words: 1200, labelKey: 'tocflTargetA2', passAccuracy: 80, maxErrors50: 10 }
        },
        bands: [
            { id: 'A', shortLabel: 'Band A', order: 2, color: '#B33A3A', bgLight: '#FADBD8' }
        ],
        sets: [
            { id: 'A-W1', band: 'A', week: 1, shortLabel: 'W1' },
            { id: 'A-W2', band: 'A', week: 2, shortLabel: 'W2' }
        ]
    },

    // =====================================================
    // 3. CATEGORÍAS GRAMATICALES OFICIALES (N, V, Adv, Conj, Prep, M, Ptc, Det, Num, Phr)
    // =====================================================
    categories: [
        {
            id: 'N',
            symbol: 'N',
            dbCollection: 'palabras',
            order: 1,
            icon: '🔵',
            cssVar: '--color-pos-n',
            cssLightVar: '--color-pos-n-light',
            color: '#2E78B7',
            bgLight: '#EBF3FA',
            badgeTextColor: '#1E5A8A',
            pdfColor: '#2E78B7',
            isClassifier: false,
            allowsClassifier: true
        },
        {
            id: 'V',
            symbol: 'V',
            dbCollection: 'verbos',
            order: 2,
            icon: '🟠',
            cssVar: '--color-pos-v',
            cssLightVar: '--color-pos-v-light',
            color: '#D4760A',
            bgLight: '#FDF2E4',
            badgeTextColor: '#B45309',
            pdfColor: '#D4760A',
            isClassifier: false,
            allowsClassifier: false
        },
        {
            id: 'Adv',
            symbol: 'Adv',
            dbCollection: 'adverbios',
            order: 3,
            icon: '🟢',
            cssVar: '--color-pos-adv',
            cssLightVar: '--color-pos-adv-light',
            color: '#1E8C5E',
            bgLight: '#E6F6EF',
            badgeTextColor: '#047857',
            pdfColor: '#1E8C5E',
            isClassifier: false,
            allowsClassifier: false
        },
        {
            id: 'Conj',
            symbol: 'Conj',
            dbCollection: 'conjunciones',
            order: 4,
            icon: '🩵',
            cssVar: '--color-pos-conj',
            cssLightVar: '--color-pos-conj-light',
            color: '#0E7490',
            bgLight: '#E6F4F8',
            badgeTextColor: '#0E7490',
            pdfColor: '#0E7490',
            isClassifier: false,
            allowsClassifier: false
        },
        {
            id: 'Prep',
            symbol: 'Prep',
            dbCollection: 'preposiciones',
            order: 5,
            icon: '🔷',
            cssVar: '--color-pos-prep',
            cssLightVar: '--color-pos-prep-light',
            color: '#4F46E5',
            bgLight: '#EEF2FF',
            badgeTextColor: '#4338CA',
            pdfColor: '#4F46E5',
            isClassifier: false,
            allowsClassifier: false
        },
        {
            id: 'M',
            symbol: 'M',
            dbCollection: 'clasificadores',
            order: 6,
            icon: '🟤',
            cssVar: '--color-pos-m',
            cssLightVar: '--color-pos-m-light',
            color: '#8D5B4C',
            bgLight: '#F3ECEA',
            badgeTextColor: '#734638',
            pdfColor: '#8D5B4C',
            isClassifier: true,
            allowsClassifier: false
        },
        {
            id: 'Ptc',
            symbol: 'Ptc',
            dbCollection: 'particulas',
            order: 7,
            icon: '🟣',
            cssVar: '--color-pos-ptc',
            cssLightVar: '--color-pos-ptc-light',
            color: '#7D54B5',
            bgLight: '#F2EBF9',
            badgeTextColor: '#6B3FA0',
            pdfColor: '#7D54B5',
            isClassifier: false,
            allowsClassifier: false
        },
        {
            id: 'Det',
            symbol: 'Det',
            dbCollection: 'determinantes',
            order: 8,
            icon: '🟡',
            cssVar: '--color-pos-det',
            cssLightVar: '--color-pos-det-light',
            color: '#B45309',
            bgLight: '#FEF6E4',
            badgeTextColor: '#92400E',
            pdfColor: '#B45309',
            isClassifier: false,
            allowsClassifier: false
        },
        {
            id: 'Num',
            symbol: 'Num',
            dbCollection: 'numerales',
            order: 9,
            icon: '🔢',
            cssVar: '--color-pos-num',
            cssLightVar: '--color-pos-num-light',
            color: '#D97706',
            bgLight: '#FEF3C7',
            badgeTextColor: '#92400E',
            pdfColor: '#D97706',
            isClassifier: false,
            allowsClassifier: false
        },
        {
            id: 'Phr',
            symbol: 'Phr',
            dbCollection: 'frases',
            order: 10,
            icon: '🔴',
            cssVar: '--color-pos-phr',
            cssLightVar: '--color-pos-phr-light',
            color: '#C83E3B',
            bgLight: '#FDECEC',
            badgeTextColor: '#A82825',
            pdfColor: '#C83E3B',
            isClassifier: false,
            allowsClassifier: false
        }
    ],

    // =====================================================
    // 3B. SUBCLASIFICACIÓN DE VERBOS (12 Subtipos)
    // =====================================================
    verbSubtypes: {
        'V':       { symbol: 'V',       type: 'action',    transitive: true,  separable: false, takesDegreeAdv: false, color: '#D4760A' },
        'Vi':      { symbol: 'Vi',      type: 'action',    transitive: false, separable: false, takesDegreeAdv: false, color: '#E07A1F' },
        'V-sep':   { symbol: 'V-sep',   type: 'action',    transitive: false, separable: true,  takesDegreeAdv: false, color: '#C2410C' },
        'Vs':      { symbol: 'Vs',      type: 'state',     transitive: false, separable: false, takesDegreeAdv: true,  color: '#C9971A' },
        'Vst':     { symbol: 'Vst',     type: 'state',     transitive: true,  separable: false, takesDegreeAdv: true,  color: '#B45309' },
        'Vs-attr': { symbol: 'Vs-attr', type: 'state',     transitive: false, separable: false, attributiveOnly: true, takesDegreeAdv: false, color: '#A16207' },
        'Vs-pred': { symbol: 'Vs-pred', type: 'state',     transitive: false, separable: false, predicativeOnly: true, takesDegreeAdv: true,  color: '#CA8A04' },
        'Vs-sep':  { symbol: 'Vs-sep',  type: 'state',     transitive: false, separable: true,  takesDegreeAdv: true,  color: '#9A3412' },
        'Vaux':    { symbol: 'Vaux',    type: 'auxiliary', transitive: false, separable: false, takesDegreeAdv: true,  color: '#0D9488' },
        'Vp':      { symbol: 'Vp',      type: 'process',   transitive: false, separable: false, takesDegreeAdv: false, color: '#9333EA' },
        'Vpt':     { symbol: 'Vpt',     type: 'process',   transitive: true,  separable: false, takesDegreeAdv: false, color: '#7E22CE' },
        'Vp-sep':  { symbol: 'Vp-sep',  type: 'process',   transitive: false, separable: true,  takesDegreeAdv: false, color: '#6B21A8' }
    },

    // =====================================================
    // 3C. SLOTS CANÓNICOS SVO CHINO & SINTAGMAS MAGNÉTICOS
    // =====================================================
    canonicalSlots: [
        { id: 'TOPIC_SUBJ', order: 1, color: '#2E78B7', bgSoft: '#EEF5FB' },
        { id: 'TIME',       order: 2, color: '#6366F1', bgSoft: '#EEF2FF' },
        { id: 'COMPANY',    order: 3, color: '#0E7490', bgSoft: '#ECFEFF' },
        { id: 'PLACE',      order: 4, color: '#3B6998', bgSoft: '#EBF3FA' },
        { id: 'ADV_MODAL',  order: 5, color: '#0D9488', bgSoft: '#F0FDFA' },
        { id: 'VERB_STATE', order: 6, color: '#D4760A', bgSoft: '#FEF6EB' },
        { id: 'OBJECT',     order: 7, color: '#8D5B4C', bgSoft: '#F7F1EF' },
        { id: 'FINAL_PTC',  order: 8, color: '#7D54B5', bgSoft: '#F5EFFB' }
    ],

    // Mapeo de compatibilidad para categorías antiguas
    legacyCategoryMap: {
        sustantivo: 'N',
        pronombre: 'N',
        verbo: 'V',
        adjetivo: 'V',
        adverbio: 'Adv',
        conjuncion: 'Conj',
        preposicion: 'Prep',
        clasificador: 'M',
        particula: 'Ptc',
        determinante: 'Det',
        numeral: 'Num',
        numero: 'Num',
        expresion: 'Phr',
        frase: 'Phr'
    },

    // Meta-categorías adicionales (ej. estructuras gramaticales)
    metaCategories: {
        estructura: {
            id: 'estructura',
            cssVar: '--color-structure',
            cssLightVar: '--color-structure-light',
            color: '#C2527A',
            bgLight: '#F9E0EA',
            badgeTextColor: '#C2527A',
            pdfColor: '#C2527A'
        }
    },

    // =====================================================
    // 4. FUENTES DE CARACTERES CHINOS
    // =====================================================
    fonts: {
        default: 'kaiti',
        storageKey: 'appchino_chinese_font',
        stacks: {
            kaiti: "'DFKai-SB', '標楷體', 'BiauKai', 'BiauKai TC', 'KaiTi', 'STKaiti', serif",
            serif: "'Noto Serif TC', 'PMingLiU', '新細明體', serif",
            sans: "'Noto Sans TC', 'Microsoft JhengHei', '微軟正黑體', sans-serif"
        }
    },

    // =====================================================
    // 5. PARÁMETROS DE INTERFAZ Y LAZY RENDERING
    // =====================================================
    ui: {
        initialCardBatchSize: 36,
        scrollBatchSize: 24,
        initialStructureBatchSize: 12,
        structureScrollBatchSize: 12,
        skeletonCount: 12,
        miniSkeletonCount: 24,
        cardsPerPrintPage: 6,
        defaultCategoryId: 'N'
    },

    // =====================================================
    // 6. PARÁMETROS DE EXAMEN Y CONVERSACIÓN
    // =====================================================
    exam: {
        manifestPath: 'data/accc/manifest.json',
        minWordsRequired: 5,
        defaultMaxLesson: LESSON_COUNT,
        includeUnassignedByDefault: false,
        countsByLength: {
            corto: {
                listeningMcq: 2,
                listeningDictation: 2,
                pinyin: 5,
                classifiers: 4,
                clozeDrag: 3,
                sentenceScramble: 3,
                errorSpotting: 2,
                dialogueComplete: 2,
                readingVF: 1,
                readingMcq: 1,
                writingPrompts: 1
            },
            medio: {
                listeningMcq: 3,
                listeningDictation: 3,
                pinyin: 8,
                classifiers: 6,
                clozeDrag: 4,
                sentenceScramble: 4,
                errorSpotting: 3,
                dialogueComplete: 3,
                readingVF: 1,
                readingMcq: 1,
                writingPrompts: 2
            },
            largo: {
                listeningMcq: 4,
                listeningDictation: 4,
                pinyin: 12,
                classifiers: 8,
                clozeDrag: 6,
                sentenceScramble: 6,
                errorSpotting: 4,
                dialogueComplete: 4,
                readingVF: 2,
                readingMcq: 2,
                writingPrompts: 3
            }
        }
    },

    practice: {
        maxTargetStructures: 5,
        challengesCount: 5
    },

    // =====================================================
    // 7. CONFIGURACIÓN DE IA GENERATIVA (GEMINI)
    // =====================================================
    ai: {
        apiKeyStorageKey: 'appchino_gemini_key',
        models: [
            'gemini-3.5-flash-lite',
            'gemini-4-neon',
            'gemini-2.5-flash',
            'gemini-2.5-flash-lite',
            'gemini-2.0-flash'
        ],
        temperatures: {
            sentenceCheck: 0.1,
            practiceGen: 0.35,
            practiceEval: 0.1,
            convoStart: 0.4,
            convoContinue: 0.25,
            examEval: 0.1
        },
        maxTokens: {
            sentenceCheck: 1024,
            examEval: 2048
        },
        thinking: {
            examEval: { thinkingLevel: 'LOW', thinkingBudget: 0 }
        }
    },

    // =====================================================
    // 8. MAPEO DE ALIAS DE CLASIFICADORES (MIGRACIÓN)
    // =====================================================
    classifierAliases: {
        '個': 'id_mtfhewfx_gtw3b',
        '个': 'id_mtfhewfx_gtw3b',
        '個 (gè)': 'id_mtfhewfx_gtw3b',
        '張': 'id_mty004_zhang',
        '张': 'id_mty004_zhang',
        '隻': 'id_mtfigeht_eqxfj',
        '只': 'id_mtfigeht_eqxfj',
        '隻 (zhī)': 'id_mtfigeht_eqxfj',
        '本': 'id_clf_ben',
        '杯': 'id_clf_bei',
        '杯 (bēi)': 'id_clf_bei',
        '位': 'id_clf_wei',
        '瓶': 'id_clf_ping',
        '棟': 'id_clf_dong',
        '栋': 'id_clf_dong',
        '歲': 'id_mtgn2mv8_7ji91',
        '岁': 'id_mtgn2mv8_7ji91',
        '顆': 'id_clf_ke',
        '颗': 'id_clf_ke',
        '間': 'id_clf_jian',
        '间': 'id_clf_jian',
        '朵': 'id_clf_duo',
        '門': 'id_clf_men',
        '门': 'id_clf_men',
        '次': 'id_clf_ci',
        '點': 'id_clf_dian',
        '点': 'id_clf_dian',
        '分': 'id_clf_fen',
        '刻': 'id_clf_ke_time',
        '日': 'id_clf_ri',
        '些': 'id_clf_xie',
        '支': 'id_clf_zhi_phone',
        '塊': 'id_clf_kuai',
        '块': 'id_clf_kuai',
        '種': 'id_clf_zhong',
        '种': 'id_clf_zhong',
        '家': 'id_clf_jia_shop',
        '碗': 'id_clf_wan'
    }
};

// =====================================================
// FUNCIONES HELPER GLOBALES DERIVADAS DE APP_CONFIG
// =====================================================

/**
 * Normaliza una clave de categoría (case-insensitive y convierte claves antiguas como 'sustantivo' -> 'N').
 * @param {string} catId
 * @returns {string}
 */
APP_CONFIG.normalizeCategoryId = (catId) => {
    if (!catId) return 'N';
    const str = String(catId).trim();
    const match = APP_CONFIG.categories.find(c => c.id.toLowerCase() === str.toLowerCase());
    if (match) return match.id;
    return APP_CONFIG.legacyCategoryMap[str.toLowerCase()] || 'N';
};

/**
 * Genera un ID único para nuevas entradas.
 * @returns {string}
 */
const generateId = () => 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);

/**
 * Obtiene la definición de una categoría por su ID.
 * @param {string} catId
 * @returns {object|null}
 */
APP_CONFIG.getCategory = (catId) => {
    const norm = APP_CONFIG.normalizeCategoryId(catId);
    return APP_CONFIG.categories.find(c => c.id === norm) || APP_CONFIG.metaCategories[catId] || null;
};

/**
 * Obtiene la definición de un subtipo verbal (V, Vi, V-sep, Vs, Vst, Vaux, Vp, etc.).
 * @param {string} subtype
 * @returns {object|null}
 */
APP_CONFIG.getVerbSubtypeInfo = (subtype) => {
    if (!subtype) return null;
    return APP_CONFIG.verbSubtypes[subtype] || null;
};

/**
 * Obtiene la etiqueta traducida de una categoría desde I18N (locales/{lang}/ui.json).
 * @param {string} catId
 * @param {string} [_lang]
 * @param {boolean} [plural=false]
 * @returns {string}
 */
APP_CONFIG.getCategoryLabel = (catId, _lang = null, plural = false) => {
    const cat = APP_CONFIG.getCategory(catId);
    const id = cat ? cat.id : catId;
    if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function') {
        const key = `config.categories.${id}.${plural ? 'plural' : 'short'}`;
        const val = window.I18N.t(key);
        if (val && val !== key) return val;
    }
    return id;
};

/**
 * Obtiene la etiqueta traducida de un slot canónico SVO desde I18N.
 * @param {string} slotId
 * @param {boolean} [short=true]
 * @returns {string}
 */
APP_CONFIG.getCanonicalSlotLabel = (slotId, short = true) => {
    if (!slotId) return '';
    if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function') {
        const key = `config.canonicalSlots.${slotId}.${short ? 'short' : 'label'}`;
        const val = window.I18N.t(key);
        if (val && val !== key) return val;
    }
    return slotId;
};

/**
 * Obtiene la etiqueta corta para la insignia de la tarjeta (ej. "Vs · Verbo de estado" o "N · Sustantivo").
 * @param {object} word
 * @returns {{ code: string, label: string, shortLabel: string, tooltip: string, color: string, isSeparable: boolean }}
 */
APP_CONFIG.getWordPOSBadgeInfo = (word) => {
    if (!word) return { code: 'N', label: 'N', shortLabel: 'N', tooltip: '', color: '#2E78B7', isSeparable: false };
    const catId = APP_CONFIG.normalizeCategoryId(word.categoria);
    const cat = APP_CONFIG.getCategory(catId) || APP_CONFIG.categories[0];
    const tFn = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.t === 'function')
        ? window.I18N.t
        : (k) => k;

    const subtypeKey = (word.posSymbol && APP_CONFIG.verbSubtypes[word.posSymbol])
        ? word.posSymbol
        : (word.verbSubtype && APP_CONFIG.verbSubtypes[word.verbSubtype] ? word.verbSubtype : null);

    if (catId === 'V' && subtypeKey && APP_CONFIG.verbSubtypes[subtypeKey]) {
        const sub = APP_CONFIG.verbSubtypes[subtypeKey];
        const shortKey = `config.verbSubtypes.${sub.symbol}.short`;
        const fullKey = `config.verbSubtypes.${sub.symbol}.full`;
        const shortVal = tFn(shortKey);
        const fullVal = tFn(fullKey);
        const shortName = shortVal !== shortKey ? shortVal : sub.symbol;
        const tooltip = fullVal !== fullKey ? fullVal : shortName;
        return {
            code: sub.symbol,
            label: `${sub.symbol} · ${shortName}`,
            shortLabel: sub.symbol,
            tooltip: `${sub.symbol}: ${tooltip}`,
            color: sub.color || cat.color,
            isSeparable: !!sub.separable
        };
    }

    const catKey = `config.categories.${cat.id}.short`;
    const catVal = tFn(catKey);
    const shortText = catVal !== catKey ? catVal : cat.symbol;
    return {
        code: word.posSymbol || cat.symbol,
        label: shortText,
        shortLabel: word.posSymbol || cat.symbol,
        tooltip: shortText,
        color: cat.color,
        isSeparable: false
    };
};

/**
 * Obtiene la definición de una lección desde APP_CONFIG.lessons.items.
 * @param {string|number} lessonIdOrNum
 * @returns {object|null}
 */
APP_CONFIG.getLessonItem = (lessonIdOrNum) => {
    if (lessonIdOrNum === undefined || lessonIdOrNum === null || lessonIdOrNum === '') return null;
    const str = String(lessonIdOrNum).trim();
    const num = Number(str);
    return (APP_CONFIG.lessons?.items || []).find(
        item => String(item.id) === str || (!Number.isNaN(num) && Number(item.number) === num && (!item.book || item.book === 1))
    ) || null;
};

/**
 * Registra dinámicamente una nueva lección (ej. L10–L15 o Libro 2) si aún no existe.
 * @param {string|number} lessonIdOrNum
 * @param {object} [meta] - { book?: number, number?: number, shortLabel?: string, labels?: { es, en } }
 * @returns {object|null}
 */
APP_CONFIG.registerLesson = (lessonIdOrNum, meta = {}) => {
    if (lessonIdOrNum === undefined || lessonIdOrNum === null || lessonIdOrNum === '') return null;
    const book = Number(meta.book) || 1;
    const parsedNum = Number(meta.number !== undefined ? meta.number : lessonIdOrNum);
    const id = book > 1 && !String(lessonIdOrNum).startsWith('B')
        ? `B${book}L${parsedNum}`
        : String(lessonIdOrNum).trim();

    const existing = APP_CONFIG.getLessonItem(id);
    if (existing) return existing;

    const num = Number.isFinite(parsedNum) ? parsedNum : (APP_CONFIG.lessons.items.length + 1);
    const shortLabel = meta.shortLabel || `B${book}L${num}`;

    // Ensure book exists in APP_CONFIG.books.items
    if (APP_CONFIG.books && Array.isArray(APP_CONFIG.books.items)) {
        if (!APP_CONFIG.books.items.some(b => Number(b.number) === book)) {
            APP_CONFIG.books.items.push({
                id: String(book),
                number: book,
                shortLabel: `B${book}`
            });
            APP_CONFIG.books.items.sort((a, b) => a.number - b.number);
        }
    }

    const newItem = { id, book, number: num, shortLabel };
    APP_CONFIG.lessons.items.push(newItem);
    APP_CONFIG.lessons.items.sort((a, b) => {
        const bookDiff = (a.book || 1) - (b.book || 1);
        if (bookDiff !== 0) return bookDiff;
        return (Number(a.number) || 0) - (Number(b.number) || 0);
    });
    APP_CONFIG.lessons.count = APP_CONFIG.lessons.items.length;
    return newItem;
};

/**
 * Devuelve la lista ordenada de libros disponibles.
 * @returns {Array<object>}
 */
APP_CONFIG.getAvailableBooks = () => {
    return (APP_CONFIG.books?.items || []).slice();
};

/**
 * Evalúa si un elemento (palabra o estructura) coincide con el filtro de libros activo.
 * @param {object} item
 * @param {Array<string>} activeBookIds
 * @returns {boolean}
 */
APP_CONFIG.matchesBookFilter = (item, activeBookIds) => {
    const allKey = APP_CONFIG.books?.allFilterId || 'todos';
    if (!Array.isArray(activeBookIds) || activeBookIds.length === 0 || activeBookIds.includes(allKey)) {
        return true;
    }
    const itemBook = item?.libro || item?.book || (item?.leccion ? (APP_CONFIG.getLessonItem(item.leccion)?.book || 1) : null);
    if (!itemBook) return false;
    return activeBookIds.includes(String(itemBook));
};

/**
 * Devuelve la lista ordenada de lecciones disponibles (semilla + L10+ / Libro 2).
 * @returns {Array<object>}
 */
APP_CONFIG.getAvailableLessons = () => {
    return (APP_CONFIG.lessons?.items || []).slice();
};

/**
 * Sincroniza dinámicamente `APP_CONFIG.lessons.items` a partir de palabras y estructuras.
 */
APP_CONFIG.syncLessonsFromData = (words = [], structures = []) => {
    let added = false;
    const registerIfNew = (val, meta = {}) => {
        if (val === undefined || val === null || val === '') return;
        if (!APP_CONFIG.getLessonItem(val)) {
            APP_CONFIG.registerLesson(val, meta);
            added = true;
        }
    };

    (words || []).forEach(w => {
        if (w && w.leccion !== undefined && w.leccion !== null && w.leccion !== '') {
            registerIfNew(w.leccion, { book: w.libro || w.book || 1 });
        }
    });
    (structures || []).forEach(s => {
        if (s && s.leccion !== undefined && s.leccion !== null && s.leccion !== '') {
            registerIfNew(s.leccion, { book: s.libro || s.book || 1 });
        }
    });

    return added;
};

/**
 * Devuelve la etiqueta corta de la lección en formato B#L# (ej. "B1L9") o "/" si no tiene lección.
 * @param {string|number} lessonIdOrNum
 * @param {number} [bookNum]
 * @returns {string}
 */
APP_CONFIG.getLessonShortLabel = (lessonIdOrNum, bookNum = null) => {
    const found = APP_CONFIG.getLessonItem(lessonIdOrNum);
    if (found) {
        const b = Number(bookNum) || found.book || 1;
        return found.shortLabel || `B${b}L${found.number}`;
    }
    if (lessonIdOrNum !== undefined && lessonIdOrNum !== null && lessonIdOrNum !== '') {
        const str = String(lessonIdOrNum).trim();
        if (/^B\d+L\d+$/i.test(str)) return str.toUpperCase();
        const b = Number(bookNum) || 1;
        return `B${b}L${str}`;
    }
    return APP_CONFIG.lessons?.unassignedSymbol || '/';
};

/**
 * Evalúa si un elemento (palabra o estructura gramatical) coincide con los filtros de lección activos.
 * Consume directamente APP_CONFIG.lessons (allFilterId, unassignedFilterId, items).
 * @param {object} item - Objeto con propiedad opcional `leccion`
 * @param {Array<string>} activeFilterIds - Lista de IDs de filtro activos
 * @returns {boolean}
 */
APP_CONFIG.matchesLessonFilter = (item, activeFilterIds) => {
    const allKey = APP_CONFIG.lessons?.allFilterId || 'todas';
    const unassignedKey = APP_CONFIG.lessons?.unassignedFilterId || 'ninguna';
    if (!Array.isArray(activeFilterIds) || activeFilterIds.length === 0 || activeFilterIds.includes(allKey)) {
        return true;
    }

    const tocflIds = activeFilterIds
        .filter(id => String(id).startsWith('tocfl:'))
        .map(id => String(id).slice(6));
    const lessonIds = activeFilterIds.filter(id => !String(id).startsWith('tocfl:'));

    if (tocflIds.length > 0 && typeof APP_CONFIG.matchesTocflFilter === 'function') {
        if (APP_CONFIG.matchesTocflFilter(item, tocflIds)) {
            return true;
        }
    }

    if (lessonIds.length === 0) {
        return false;
    }

    const rawLesson = item?.leccion;
    if (rawLesson === undefined || rawLesson === null || rawLesson === '') {
        // Las tarjetas exclusivas de TOCFL (sin lección ACCC) no se mezclan en "Sin lección asignada"
        return lessonIds.includes(unassignedKey) && !(item?.tocfl && item.tocfl.band);
    }

    const itemBook = Number(item?.libro || item?.book) || 1;
    let foundLesson = null;
    if (itemBook > 1 && !String(rawLesson).toUpperCase().startsWith('B')) {
        foundLesson = APP_CONFIG.getLessonItem(`B${itemBook}L${rawLesson}`);
    }
    if (!foundLesson) {
        foundLesson = APP_CONFIG.getLessonItem(rawLesson);
    }
    if (!foundLesson) {
        return lessonIds.includes(unassignedKey);
    }

    const lessonBook = Number(foundLesson.book) || 1;
    if (lessonIds.includes(String(foundLesson.id))) {
        return true;
    }
    // Only match bare numeric lesson filter for Book 1 to prevent B1L1 colliding with B2L1
    if (lessonBook === 1 && lessonIds.includes(String(foundLesson.number))) {
        return true;
    }
    return false;
};

/**
 * Evalúa si un elemento (palabra o estructura gramatical) entra en el rango acumulativo de examen.
 * @param {object} item - Objeto con propiedad opcional `leccion`
 * @param {number} maxLesson - Lección máxima seleccionada
 * @param {boolean} includeUnassigned - Incluir elementos sin lección asignada
 * @returns {boolean}
 */
APP_CONFIG.matchesCumulativeLesson = (item, maxLesson, includeUnassigned = false) => {
    const foundLesson = APP_CONFIG.getLessonItem(item?.leccion);
    if (foundLesson) {
        return Number(foundLesson.number) <= Number(maxLesson);
    }
    return !!includeUnassigned && !(item?.tocfl && item.tocfl.band);
};

// =====================================================
// HELPERS DINÁMICOS TOCFL (BANDAS Y SEMANAS PARALELAS)
// =====================================================

APP_CONFIG.getAvailableTocflBands = () => {
    return (APP_CONFIG.tocfl?.bands || []).slice();
};

APP_CONFIG.getAvailableTocflSets = () => {
    return (APP_CONFIG.tocfl?.sets || []).slice();
};

APP_CONFIG.registerTocflSet = (setId, meta = {}) => {
    if (!setId || !APP_CONFIG.tocfl) return null;
    const strId = String(setId).trim();
    const existing = (APP_CONFIG.tocfl.sets || []).find(s => s.id === strId);
    if (existing) return existing;

    const match = strId.match(/^([A-Za-z0-9]+)-W(\d+)$/i);
    const band = String(meta.band || (match ? match[1] : 'A')).toUpperCase();
    const week = Number.isFinite(Number(meta.week)) ? Number(meta.week) : (match ? parseInt(match[2], 10) : (APP_CONFIG.tocfl.sets.length + 1));
    const shortLabel = meta.shortLabel || `W${week}`;

    if (!APP_CONFIG.tocfl.bands.some(b => b.id === band)) {
        const bandOrderMap = { NOVICE: 1, A: 2, B: 3, C: 4 };
        APP_CONFIG.tocfl.bands.push({
            id: band,
            shortLabel: band === 'NOVICE' ? 'Novice' : `Band ${band}`,
            order: bandOrderMap[band] || 10,
            color: '#B33A3A',
            bgLight: '#FADBD8'
        });
        APP_CONFIG.tocfl.bands.sort((a, b) => (a.order || 99) - (b.order || 99));
    }

    const item = { id: strId, band, week, shortLabel };
    APP_CONFIG.tocfl.sets.push(item);
    APP_CONFIG.tocfl.sets.sort((a, b) => {
        if (a.band !== b.band) return a.band.localeCompare(b.band);
        return (a.week || 0) - (b.week || 0);
    });
    return item;
};

APP_CONFIG.syncTocflFromData = (words = [], structures = []) => {
    let added = false;
    const scan = (list) => {
        (list || []).forEach(it => {
            const tocfl = it?.tocfl;
            if (!tocfl) return;
            const sets = Array.isArray(tocfl.sets) ? tocfl.sets : [];
            sets.forEach(sid => {
                if (sid && !(APP_CONFIG.tocfl?.sets || []).some(s => s.id === sid)) {
                    APP_CONFIG.registerTocflSet(sid, { band: tocfl.band });
                    added = true;
                }
            });
        });
    };
    scan(words);
    scan(structures);
    return added;
};

APP_CONFIG.matchesTocflFilter = (item, activeFilterIds) => {
    const allKey = APP_CONFIG.tocfl?.allFilterId || 'todos';
    const unassignedKey = APP_CONFIG.tocfl?.unassignedFilterId || 'sin_tocfl';
    if (!Array.isArray(activeFilterIds) || activeFilterIds.length === 0 || activeFilterIds.includes(allKey)) {
        return true;
    }

    const tocfl = item?.tocfl;
    if (!tocfl || !tocfl.band) {
        return activeFilterIds.includes(unassignedKey);
    }

    if (activeFilterIds.includes(`band:${tocfl.band}`)) {
        return true;
    }

    const sets = Array.isArray(tocfl.sets) ? tocfl.sets : [];
    return sets.some(sid => activeFilterIds.includes(sid));
};

APP_CONFIG.getTocflShortLabel = (item) => {
    const tocfl = item?.tocfl;
    if (!tocfl || !tocfl.band) return '';
    const sets = Array.isArray(tocfl.sets) ? tocfl.sets : [];
    if (sets.length === 0) return `TOCFL ${tocfl.band}`;
    const shortWeeks = sets.map(sid => {
        const found = (APP_CONFIG.tocfl?.sets || []).find(s => s.id === sid);
        return found ? found.shortLabel : sid.replace(/^[A-Za-z]+-/, '');
    });
    return `TOCFL ${tocfl.band} · ${shortWeeks.join('·')}`;
};

APP_CONFIG.getDBCollections = () => {
    const cols = new Set();
    APP_CONFIG.categories.forEach(c => {
        if (c.dbCollection) cols.add(c.dbCollection);
    });
    return Array.from(cols);
};

/**
 * Obtiene las colecciones de la base de datos que NO son clasificadores.
 * @returns {Array<string>}
 */
APP_CONFIG.getNonClassifierCollections = () => {
    const cols = new Set();
    APP_CONFIG.categories.forEach(c => {
        if (!c.isClassifier && c.dbCollection) cols.add(c.dbCollection);
    });
    return Array.from(cols);
};

/**
 * Mapa de categoría -> orden de visualización.
 * @returns {Object<string, number>}
 */
APP_CONFIG.getCategoryOrderMap = () => {
    const map = {};
    APP_CONFIG.categories.forEach((c, idx) => {
        map[c.id] = c.order || (idx + 1);
    });
    Object.entries(APP_CONFIG.legacyCategoryMap).forEach(([oldKey, newId]) => {
        if (map[newId]) map[oldKey] = map[newId];
    });
    return map;
};

/**
 * Mapa de categoría -> nombre de colección en localStorage/SEED_DATA.
 * @returns {Object<string, string>}
 */
APP_CONFIG.getCategoryToDBMap = () => {
    const map = {};
    APP_CONFIG.categories.forEach(c => {
        map[c.id] = c.dbCollection;
    });
    // Compatibilidad con claves antiguas
    Object.entries(APP_CONFIG.legacyCategoryMap).forEach(([oldKey, newId]) => {
        const cat = APP_CONFIG.categories.find(c => c.id === newId);
        if (cat) map[oldKey] = cat.dbCollection;
    });
    return map;
};

/**
 * Mapas globales de compatibilidad (`CATEGORY_COLORS`, `CATEGORY_LABELS`, `PDF_COLORS`).
 */
const CATEGORY_COLORS = {};
const CATEGORY_LABELS = {};
const PDF_COLORS = {};

APP_CONFIG.categories.forEach(cat => {
    CATEGORY_COLORS[cat.id] = `var(${cat.cssVar}, ${cat.color})`;
    CATEGORY_LABELS[cat.id] = cat.symbol;
    PDF_COLORS[cat.id] = cat.pdfColor || cat.color;
});

Object.entries(APP_CONFIG.legacyCategoryMap).forEach(([oldKey, newId]) => {
    const cat = APP_CONFIG.categories.find(c => c.id === newId);
    if (cat) {
        CATEGORY_COLORS[oldKey] = `var(${cat.cssVar}, ${cat.color})`;
        CATEGORY_LABELS[oldKey] = cat.symbol;
        PDF_COLORS[oldKey] = cat.pdfColor || cat.color;
    }
});

Object.values(APP_CONFIG.metaCategories).forEach(meta => {
    CATEGORY_COLORS[meta.id] = `var(${meta.cssVar}, ${meta.color})`;
    CATEGORY_LABELS[meta.id] = meta.id;
    PDF_COLORS[meta.id] = meta.pdfColor || meta.color;
});

/**
 * Inyecta dinámicamente las variables CSS y clases de categoría en el documento.
 */
APP_CONFIG.injectDynamicCategoryStyles = () => {
    if (typeof document === 'undefined') return;
    let styleEl = document.getElementById('app-config-dynamic-styles');
    if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'app-config-dynamic-styles';
        document.head.appendChild(styleEl);
    }

    const rootVars = [];
    const rules = [];

    APP_CONFIG.categories.forEach(cat => {
        rootVars.push(`${cat.cssVar}: ${cat.color};`);
        rootVars.push(`${cat.cssLightVar}: ${cat.bgLight};`);

        rules.push(`
            .badge-${cat.id} {
                background: var(${cat.cssLightVar}, ${cat.bgLight});
                color: ${cat.badgeTextColor || cat.color};
            }
            .flashcard-wrapper[data-category="${cat.id}"],
            .mini-card[data-categoria="${cat.id}"] {
                --card-color: var(${cat.cssVar}, ${cat.color});
                --card-color-light: var(${cat.cssLightVar}, ${cat.bgLight});
            }
        `);
    });

    Object.values(APP_CONFIG.metaCategories).forEach(meta => {
        rootVars.push(`${meta.cssVar}: ${meta.color};`);
        rootVars.push(`${meta.cssLightVar}: ${meta.bgLight};`);
    });

    styleEl.textContent = `:root {\n    ${rootVars.join('\n    ')}\n}\n${rules.join('\n')}`;
};

if (typeof window !== 'undefined') {
    window.APP_CONFIG = APP_CONFIG;
    window.generateId = generateId;
    window.CATEGORY_COLORS = CATEGORY_COLORS;
    window.CATEGORY_LABELS = CATEGORY_LABELS;
    window.PDF_COLORS = PDF_COLORS;
}
