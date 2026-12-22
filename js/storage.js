/**
 * =====================================================
 * AppChino (Formosa Notes) — storage.js (v2.1)
 * Capa de datos unificada en memoria (Core + Locale Overlay)
 * con indexación O(1) por ID y cero duplicación en localStorage.
 * =====================================================
 */

const LEGACY_STORAGE_KEYS = ['appchino_db', 'appchino_db_en', 'appchino_custom_packs_v1'];

// Caché en memoria por código de idioma ('es', 'en', ...)
const memoryDBCache = {};
const cachedWordsList = {};
const cachedWordsByIdMap = {};

// Limpieza única de claves legacy (>1.2 MB) en localStorage
(() => {
    if (typeof localStorage === 'undefined') return;
    try {
        LEGACY_STORAGE_KEYS.forEach(k => {
            if (localStorage.getItem(k) !== null) {
                localStorage.removeItem(k);
            }
        });
    } catch (_) {
        // Ignorar en entornos sin acceso a localStorage
    }
})();

/**
 * Invalida la caché en memoria para un idioma específico o todos.
 * @param {string|null} [specificLang]
 */
const invalidateStorageCache = (specificLang = null) => {
    if (specificLang) {
        delete memoryDBCache[specificLang];
        delete cachedWordsList[specificLang];
        delete cachedWordsByIdMap[specificLang];
    } else {
        Object.keys(memoryDBCache).forEach(k => delete memoryDBCache[k]);
        Object.keys(cachedWordsList).forEach(k => delete cachedWordsList[k]);
        Object.keys(cachedWordsByIdMap).forEach(k => delete cachedWordsByIdMap[k]);
    }
};
if (typeof window !== 'undefined') {
    window.invalidateStorageCache = invalidateStorageCache;
}

/**
 * Obtiene el código de idioma activo.
 * @returns {string}
 */
const getActiveLangCode = () => {
    if (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getLanguage === 'function') {
        return window.I18N.getLanguage();
    }
    try {
        return localStorage.getItem('appchino_lang') || 'es';
    } catch {
        return 'es';
    }
};

/**
 * Obtiene la lista de colecciones de palabras desde APP_CONFIG.
 * @returns {Array<string>}
 */
const getStorageCollections = () => {
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getDBCollections === 'function') {
        return APP_CONFIG.getDBCollections();
    }
    return [
        'palabras', 'verbos', 'adverbios', 'conjunciones', 'preposiciones',
        'clasificadores', 'particulas', 'determinantes', 'numerales', 'frases'
    ];
};

/**
 * Obtiene todas las colecciones excepto 'clasificadores'.
 * @returns {Array<string>}
 */
const getNonClassifierCollections = () => {
    return getStorageCollections().filter(c => c !== 'clasificadores');
};

/**
 * Mapea una categoría gramatical a su colección en la base de datos.
 * @param {string} categoria
 * @returns {string}
 */
const getCategoryKey = (categoria) => {
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getCategoryToDBMap === 'function') {
        const map = APP_CONFIG.getCategoryToDBMap();
        if (map[categoria]) return map[categoria];
    }
    const fallbackMap = {
        N: 'palabras', V: 'verbos', Adv: 'adverbios', Conj: 'conjunciones',
        Prep: 'preposiciones', M: 'clasificadores', Ptc: 'particulas',
        Det: 'determinantes', Num: 'numerales', Phr: 'frases',
        sustantivo: 'palabras', pronombre: 'palabras', clasificador: 'clasificadores',
        verbo: 'verbos', adjetivo: 'verbos', adverbio: 'adverbios',
        conjuncion: 'conjunciones', preposicion: 'preposiciones',
        determinante: 'determinantes', numeral: 'numerales', numero: 'numerales',
        expresion: 'frases', frase: 'frases', particula: 'particulas'
    };
    return fallbackMap[categoria] || 'palabras';
};

/**
 * Sincroniza las lecciones disponibles en APP_CONFIG con las palabras y estructuras cargadas.
 * @param {object} data
 */
const syncConfigLessonsWithDB = (data) => {
    if (typeof APP_CONFIG === 'undefined' || typeof APP_CONFIG.syncLessonsFromData !== 'function' || !data) return;
    const collections = getStorageCollections();
    const allWords = [];
    collections.forEach(col => {
        if (Array.isArray(data[col])) allWords.push(...data[col]);
    });
    APP_CONFIG.syncLessonsFromData(allWords, data.estructuras || []);
    if (typeof APP_CONFIG.syncTocflFromData === 'function') {
        APP_CONFIG.syncTocflFromData(allWords, data.estructuras || []);
    }
};

/**
 * Hidrata en memoria la base de datos combinando:
 * 1) data/core.json (datos inmutables chinos)
 * 2) locales/{lang}/content.json (overlay de traducciones del idioma activo)
 * @returns {object}
 */
const loadDB = () => {
    const lang = getActiveLangCode();
    if (memoryDBCache[lang]) {
        return memoryDBCache[lang];
    }

    const core = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getCoreData === 'function')
        ? window.I18N.getCoreData()
        : null;
    const overlay = (typeof window !== 'undefined' && window.I18N && typeof window.I18N.getContentOverlay === 'function')
        ? window.I18N.getContentOverlay(lang)
        : null;

    const collections = getStorageCollections();
    const data = {
        meta: {
            version: (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.app?.dataVersion) || '5.0.0',
            lang
        },
        estructuras: []
    };
    collections.forEach(col => { data[col] = []; });

    if (!core || Object.keys(core).length === 0) {
        return data;
    }

    const removedIds = new Set((typeof APP_CONFIG !== 'undefined' && APP_CONFIG.app?.removedSeedIds) || []);
    const wordsOverlay = overlay?.words || {};
    const structsOverlay = overlay?.structures || {};

    collections.forEach(col => {
        const list = Array.isArray(core[col]) ? core[col] : [];
        data[col] = list
            .filter(w => w && w.id && !removedIds.has(w.id))
            .map(w => {
                const ov = wordsOverlay[w.id] || {};
                const meaning = ov.meaning || '';
                return {
                    ...w,
                    meaning,
                    espanol: meaning,
                    notas: ov.notas || '',
                    radicales: Array.isArray(ov.radicales) ? ov.radicales : [],
                    ejemplos: Array.isArray(ov.ejemplos) ? ov.ejemplos : []
                };
            });
    });

    if (Array.isArray(core.estructuras)) {
        data.estructuras = core.estructuras.map(s => {
            const ov = structsOverlay[s.id] || {};
            const translation = ov.ejemplo_traduccion || '';
            return {
                ...s,
                nombre: ov.nombre || s.id,
                formula: ov.formula || '',
                ejemplo_traduccion: translation,
                ejemplo_espanol: translation,
                notas: ov.notas || ''
            };
        });
    }

    syncConfigLessonsWithDB(data);

    memoryDBCache[lang] = data;
    return data;
};

// --------------------------------------------------
// Query helpers (O(1) cached)
// --------------------------------------------------

/**
 * Devuelve un arreglo plano y ordenado de TODAS las palabras.
 * @returns {Array<object>}
 */
const getAllWords = () => {
    const lang = getActiveLangCode();
    if (cachedWordsList[lang]) {
        return cachedWordsList[lang];
    }

    const db = loadDB();
    const collections = getStorageCollections();
    const words = [];

    collections.forEach(col => {
        if (Array.isArray(db[col])) {
            words.push(...db[col]);
        }
    });

    const order = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getCategoryOrderMap === 'function')
        ? APP_CONFIG.getCategoryOrderMap()
        : { N: 1, V: 2, Adv: 3, Conj: 4, Prep: 5, M: 6, Ptc: 7, Det: 8, Num: 9, Phr: 10 };

    words.sort((a, b) => (order[a.categoria] || 99) - (order[b.categoria] || 99));

    if (memoryDBCache[lang]) {
        cachedWordsList[lang] = words;
        const idMap = new Map();
        words.forEach(w => idMap.set(w.id, w));
        cachedWordsByIdMap[lang] = idMap;
    }

    return words;
};

/**
 * Búsqueda O(1) de una palabra por ID.
 * @param {string} id
 * @returns {object|undefined}
 */
const getWordById = (id) => {
    if (!id) return undefined;
    const lang = getActiveLangCode();
    if (!cachedWordsByIdMap[lang]) {
        getAllWords();
    }
    if (cachedWordsByIdMap[lang]) {
        return cachedWordsByIdMap[lang].get(id);
    }
    return getAllWords().find(w => w.id === id);
};
if (typeof window !== 'undefined') {
    window.getWordById = getWordById;
}

/**
 * Devuelve todos los clasificadores registrados.
 * @returns {Array<object>}
 */
const getAllClassifiers = () => {
    const db = loadDB();
    return db.clasificadores || [];
};

/**
 * Devuelve todas las estructuras gramaticales.
 * @returns {Array<object>}
 */
const getAllStructures = () => {
    const db = loadDB();
    return db.estructuras || [];
};

/**
 * Exporta la vista actual de la base de datos como JSON (fallback si SRS no está disponible).
 * @returns {string}
 */
const getExportData = () => {
    return JSON.stringify(loadDB(), null, 2);
};
