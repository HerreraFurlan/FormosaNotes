/**
 * =====================================================
 * AppChino (Formosa Notes) — i18n.js (v2.0)
 * Motor de Internacionalización Modular (N idiomas)
 *
 * - Carga diferida (fetch + caché) de namespaces JSON (locales/{lang}/*.json)
 * - Separación de datos núcleo (data/core.json) y overlays de contenido (locales/{lang}/content.json)
 * - Autodetección del idioma del navegador (navigator.languages)
 * - Pluralización nativa con Intl.PluralRules
 * - Formateo localizado con Intl.NumberFormat / Intl.DateTimeFormat
 * - Bus de eventos desacoplado: CustomEvent('i18n:change')
 * =====================================================
 */

const uiBundlesCache = {};       // { [lang]: { flatKey: "...", nested: { ... } } }
const contentOverlaysCache = {}; // { [lang]: { words: {}, structures: {} } }
let coreDataCache = null;

const localeLoadPromises = {};
let coreLoadPromise = null;
let isLanguageLoading = false;

/**
 * Devuelve la configuración de idiomas desde APP_CONFIG o valores por defecto.
 */
const getLanguagesConfig = () => {
    if (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.languages) {
        return APP_CONFIG.languages;
    }
    return {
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
    };
};

/**
 * Detecta el idioma preferido del navegador que coincida con los idiomas soportados.
 * @returns {string}
 */
const detectBrowserLanguage = () => {
    const cfg = getLanguagesConfig();
    const available = cfg.available || {};
    if (typeof navigator !== 'undefined') {
        const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
            ? navigator.languages
            : (navigator.language ? [navigator.language] : []);
        for (const raw of candidates) {
            const norm = String(raw || '').toLowerCase().trim();
            if (available[norm]) return norm;
            const base = norm.split('-')[0];
            if (available[base]) return base;
        }
    }
    return cfg.default || 'es';
};

/**
 * Devuelve el código de idioma activo (ej. 'es', 'en', etc.).
 * @returns {string}
 */
const getLanguage = () => {
    const cfg = getLanguagesConfig();
    try {
        const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(cfg.storageKey) : null;
        if (saved && cfg.available[saved]) {
            return saved;
        }
    } catch (_) {
        // Ignorar errores de acceso a localStorage en entornos restringidos
    }
    return detectBrowserLanguage();
};

/**
 * Devuelve los metadatos del idioma indicado o del idioma activo.
 * @param {string} [langCode]
 * @returns {object}
 */
const getLanguageMeta = (langCode = getLanguage()) => {
    const cfg = getLanguagesConfig();
    return cfg.available[langCode] || cfg.available[cfg.default] || Object.values(cfg.available)[0];
};

/**
 * Devuelve el nombre del idioma para prompts de IA (ej. 'español', 'English', 'français').
 * @param {string} [langCode]
 * @returns {string}
 */
const getAILangName = (langCode = getLanguage()) => {
    const meta = getLanguageMeta(langCode);
    return meta?.aiLangName || meta?.name || 'English';
};

/**
 * Construye una URL con cache-busting basado en APP_CONFIG.app.dataVersion.
 * @param {string} path
 * @returns {string}
 */
const withVersionQuery = (path) => {
    const ver = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.app?.dataVersion) || '';
    if (!ver) return path;
    const sep = path.includes('?') ? '&' : '?';
    return `${path}${sep}v=${encodeURIComponent(ver)}`;
};

/**
 * Descarga un archivo JSON con manejo de errores consistente.
 * @param {string} url
 * @returns {Promise<object>}
 */
const fetchJSON = async (url) => {
    const res = await fetch(withVersionQuery(url), { cache: 'default' });
    if (!res.ok) {
        throw new Error(`HTTP ${res.status} loading ${url}`);
    }
    return res.json();
};

/**
 * Carga data/core.json (datos inmutables chinos) una única vez.
 * @returns {Promise<object>}
 */
const ensureCoreDataLoaded = () => {
    if (coreDataCache) return Promise.resolve(coreDataCache);
    if (coreLoadPromise) return coreLoadPromise;

    const corePath = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.app?.coreDataPath) || 'data/core.json';
    coreLoadPromise = fetchJSON(corePath)
        .then(data => {
            coreDataCache = data || {};
            return coreDataCache;
        })
        .catch(err => {
            coreLoadPromise = null;
            console.error(`Error loading core data (${corePath}):`, err);
            throw err;
        });

    return coreLoadPromise;
};

/**
 * Fusiona múltiples objetos de namespaces en un único diccionario del idioma.
 * Las claves de 'ui' viven en la raíz (para compatibilidad) y los demás namespaces
 * viven bajo su propio prefijo (ej. exam.*, oral.*, syntax.*).
 * @param {Array<{ns: string, data: object}>} entries
 * @returns {object}
 */
const mergeNamespaces = (entries) => {
    const bundle = {};
    for (const { ns, data } of entries) {
        if (!data || typeof data !== 'object') continue;
        if (ns === 'ui') {
            Object.assign(bundle, data);
        } else {
            bundle[ns] = data;
        }
    }
    return bundle;
};

/**
 * Carga en paralelo:
 * 1) data/core.json (si no está en caché)
 * 2) todos los namespaces UI de locales/{lang}/*.json
 * 3) locales/{lang}/content.json (traducciones de palabras y estructuras)
 * @param {string} [langCode]
 * @returns {Promise<{core: object, ui: object, content: object}>}
 */
const ensureLanguageDataLoaded = (langCode = getLanguage()) => {
    const cfg = getLanguagesConfig();
    const langMeta = getLanguageMeta(langCode);
    const code = langMeta.code;

    if (coreDataCache && uiBundlesCache[code] && contentOverlaysCache[code]) {
        return Promise.resolve({
            core: coreDataCache,
            ui: uiBundlesCache[code],
            content: contentOverlaysCache[code]
        });
    }

    if (localeLoadPromises[code]) {
        return localeLoadPromises[code];
    }

    isLanguageLoading = true;
    if (typeof document !== 'undefined') {
        document.body?.classList.add('is-loading-language');
    }

    const namespaces = Array.isArray(cfg.uiNamespaces) && cfg.uiNamespaces.length > 0
        ? cfg.uiNamespaces
        : ['ui'];
    const localesDir = langMeta.localesDir || `locales/${code}`;
    const contentPath = langMeta.contentPath || `${localesDir}/content.json`;

    const uiPromises = namespaces.map(ns =>
        fetchJSON(`${localesDir}/${ns}.json`)
            .then(data => ({ ns, data }))
            .catch(err => {
                console.warn(`[i18n] Could not load namespace "${ns}" for "${code}":`, err);
                return { ns, data: {} };
            })
    );

    const contentPromise = fetchJSON(contentPath).catch(err => {
        console.error(`[i18n] Could not load content overlay (${contentPath}):`, err);
        return { words: {}, structures: {} };
    });

    localeLoadPromises[code] = Promise.all([
        ensureCoreDataLoaded(),
        Promise.all(uiPromises),
        contentPromise
    ])
        .then(([core, nsEntries, content]) => {
            uiBundlesCache[code] = mergeNamespaces(nsEntries);
            contentOverlaysCache[code] = content || { words: {}, structures: {} };
            isLanguageLoading = false;
            if (typeof document !== 'undefined') {
                document.body?.classList.remove('is-loading-language');
            }
            return {
                core,
                ui: uiBundlesCache[code],
                content: contentOverlaysCache[code]
            };
        })
        .catch(err => {
            isLanguageLoading = false;
            if (typeof document !== 'undefined') {
                document.body?.classList.remove('is-loading-language');
            }
            delete localeLoadPromises[code];
            throw err;
        });

    return localeLoadPromises[code];
};

/**
 * Resuelve una ruta con notación de punto o clave plana dentro de un diccionario.
 * @param {object} obj
 * @param {string} key
 * @returns {string|undefined}
 */
const resolveKeyInBundle = (obj, key) => {
    if (!obj || !key) return undefined;
    if (Object.prototype.hasOwnProperty.call(obj, key) && typeof obj[key] === 'string') {
        return obj[key];
    }
    if (key.includes('.')) {
        const parts = key.split('.');
        let cur = obj;
        for (const p of parts) {
            if (cur && typeof cur === 'object' && Object.prototype.hasOwnProperty.call(cur, p)) {
                cur = cur[p];
            } else {
                return undefined;
            }
        }
        if (typeof cur === 'string') return cur;
    }
    return undefined;
};

/**
 * Obtiene una cadena traducida con soporte de:
 * - Notación de punto (ej. 'exam.phase1.title') o clave plana ('navLibrary')
 * - Pluralización vía Intl.PluralRules cuando se pasa params.count
 * - Interpolación de parámetros {nombre}
 * - Fallback al idioma por defecto si la clave falta en el idioma activo
 * @param {string} key
 * @param {object} [params]
 * @returns {string}
 */
const t = (key, params = {}) => {
    const cfg = getLanguagesConfig();
    const lang = getLanguage();
    const fallbackLang = cfg.fallback || cfg.default || 'es';
    const activeBundle = uiBundlesCache[lang];
    const fallbackBundle = uiBundlesCache[fallbackLang];

    let str;

    // Pluralización automática con Intl.PluralRules si params.count es numérico
    if (params && typeof params.count === 'number' && !Number.isNaN(params.count)) {
        let pluralRule = params.count === 1 ? 'one' : 'other';
        try {
            const bcp47 = getLanguageMeta(lang)?.bcp47 || lang;
            pluralRule = new Intl.PluralRules(bcp47).select(params.count);
        } catch (_) {
            // fallback simple
        }
        str = resolveKeyInBundle(activeBundle, `${key}_${pluralRule}`)
            ?? resolveKeyInBundle(activeBundle, `${key}_other`)
            ?? resolveKeyInBundle(activeBundle, key)
            ?? resolveKeyInBundle(fallbackBundle, `${key}_${pluralRule}`)
            ?? resolveKeyInBundle(fallbackBundle, `${key}_other`)
            ?? resolveKeyInBundle(fallbackBundle, key);
    } else {
        str = resolveKeyInBundle(activeBundle, key)
            ?? resolveKeyInBundle(fallbackBundle, key);
    }

    if (typeof str !== 'string') {
        return key;
    }

    if (params && typeof params === 'object') {
        for (const [paramKey, paramVal] of Object.entries(params)) {
            str = str.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramVal ?? ''));
        }
    }
    return str;
};

/**
 * Formatea un número según la configuración regional BCP-47 activa.
 * @param {number} value
 * @param {Intl.NumberFormatOptions} [options]
 * @returns {string}
 */
const formatNumber = (value, options = {}) => {
    try {
        const bcp47 = getLanguageMeta()?.bcp47 || getLanguage();
        return new Intl.NumberFormat(bcp47, options).format(value);
    } catch (_) {
        return String(value);
    }
};

/**
 * Formatea una fecha según la configuración regional BCP-47 activa.
 * @param {Date|number|string} value
 * @param {Intl.DateTimeFormatOptions} [options]
 * @returns {string}
 */
const formatDate = (value, options = {}) => {
    try {
        const date = value instanceof Date ? value : new Date(value);
        const bcp47 = getLanguageMeta()?.bcp47 || getLanguage();
        return new Intl.DateTimeFormat(bcp47, options).format(date);
    } catch (_) {
        return String(value);
    }
};

/**
 * Resuelve la etiqueta de categoría según el idioma activo desde locales/{lang}/ui.json.
 * @param {string} cat
 * @param {boolean} [plural=false]
 * @returns {string}
 */
const getCategoryLabel = (cat, plural = false) => {
    if (!cat) return '';
    const catStr = String(cat).trim();
    const normId = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getCategory === 'function')
        ? (APP_CONFIG.getCategory(catStr)?.id || catStr)
        : catStr;

    const key = `config.categories.${normId}.${plural ? 'plural' : 'short'}`;
    const resolved = t(key);
    if (resolved && resolved !== key) {
        return resolved;
    }

    if (typeof CATEGORY_LABELS !== 'undefined' && CATEGORY_LABELS[catStr]) {
        return CATEGORY_LABELS[catStr];
    }
    return cat;
};
if (typeof window !== 'undefined') {
    window.getCategoryLabel = getCategoryLabel;
}

/**
 * Resuelve la etiqueta de libro según el idioma activo.
 * @param {string|number} bookId
 * @returns {string}
 */
const getBookLabel = (bookId) => {
    if (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.books && Array.isArray(APP_CONFIG.books.items)) {
        const found = APP_CONFIG.books.items.find(
            item => String(item.id) === String(bookId) || Number(item.number) === Number(bookId)
        );
        if (found) {
            return t('bookLabel', { num: found.number });
        }
    }
    return t('bookLabel', { num: bookId });
};

/**
 * Resuelve la etiqueta de lección según el idioma activo.
 * @param {string|number} lessonId
 * @param {boolean} [short=false]
 * @returns {string}
 */
const getLessonLabel = (lessonId, short = false) => {
    if (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons && Array.isArray(APP_CONFIG.lessons.items)) {
        const found = APP_CONFIG.lessons.items.find(
            item => String(item.id) === String(lessonId) || Number(item.number) === Number(lessonId)
        );
        if (found) {
            if (short) return found.shortLabel || `L${found.number}`;
            return (found.book && Number(found.book) > 1)
                ? t('config.bookLessonLabel', { book: found.book, num: found.number })
                : t('examLessonLabel', { num: found.number });
        }
    }
    return short ? `L${lessonId}` : t('examLessonLabel', { num: lessonId });
};

/**
 * Devuelve el significado localizado de una palabra (soporta formato nuevo 'meaning' y legacy 'espanol'/'english').
 * @param {object} word
 * @returns {string}
 */
const getWordMeaning = (word) => {
    if (!word) return '';
    if (word.meaning) return word.meaning;
    const lang = getLanguage();
    if (word.meanings && typeof word.meanings === 'object') {
        const fallbackLang = getLanguagesConfig().fallback || 'es';
        return word.meanings[lang] || word.meanings[fallbackLang] || Object.values(word.meanings)[0] || '';
    }
    return word.espanol || word.english || '';
};

/**
 * Devuelve las notas localizadas de una palabra.
 * @param {object} word
 * @returns {string}
 */
const getWordNotes = (word) => {
    if (!word) return '';
    return word.notas || word.notes || '';
};

/**
 * Devuelve la traducción localizada de una estructura gramatical.
 * @param {object} struct
 * @returns {string}
 */
const getStructureTranslation = (struct) => {
    if (!struct) return '';
    return struct.ejemplo_traduccion || struct.ejemplo_espanol || struct.ejemplo_english || '';
};

/**
 * Actualiza el objeto global CATEGORY_LABELS según el idioma activo.
 */
const updateCategoryLabels = () => {
    if (typeof CATEGORY_LABELS === 'undefined') return;

    if (typeof APP_CONFIG !== 'undefined' && Array.isArray(APP_CONFIG.categories)) {
        APP_CONFIG.categories.forEach(cat => {
            CATEGORY_LABELS[cat.id] = getCategoryLabel(cat.id, false);
        });
        Object.values(APP_CONFIG.metaCategories || {}).forEach(metaCat => {
            CATEGORY_LABELS[metaCat.id] = getCategoryLabel(metaCat.id, false);
        });
    }
};

/**
 * Aplica las traducciones activas a todos los elementos declarativos del DOM.
 */
const applyI18nToDOM = () => {
    if (typeof document === 'undefined') return;
    const lang = getLanguage();
    const langMeta = getLanguageMeta(lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta?.dir || 'ltr';
    document.title = t('appTitle');

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        const desc = t('appDescription');
        if (desc && desc !== 'appDescription') {
            metaDesc.setAttribute('content', desc);
        }
    }

    // Contenido de texto
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        el.textContent = t(key);
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.dataset.i18nPh;
        el.placeholder = t(key);
    });

    // Atributos title
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.dataset.i18nTitle;
        el.title = t(key);
    });

    // Tooltips (data-tooltip + title)
    document.querySelectorAll('[data-i18n-tooltip]').forEach(el => {
        const key = el.dataset.i18nTooltip;
        const val = t(key);
        el.dataset.tooltip = val;
        el.title = val;
    });

    // Accesibilidad (aria-label)
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.dataset.i18nAria;
        el.setAttribute('aria-label', t(key));
    });

    // Atributo alt en imágenes
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const key = el.dataset.i18nAlt;
        el.setAttribute('alt', t(key));
    });

    // Etiquetas dinámicas generadas desde APP_CONFIG
    document.querySelectorAll('[data-cat-label]').forEach(el => {
        const catId = el.dataset.catLabel;
        const isPlural = el.dataset.catPlural === 'true';
        el.textContent = getCategoryLabel(catId, isPlural);
    });

    document.querySelectorAll('[data-book-label]').forEach(el => {
        const bookId = el.dataset.bookLabel;
        el.textContent = getBookLabel(bookId);
    });

    document.querySelectorAll('[data-lesson-label]').forEach(el => {
        const lessonId = el.dataset.lessonLabel;
        const isShort = el.dataset.lessonShort === 'true';
        el.textContent = getLessonLabel(lessonId, isShort);
    });

    // Selector de idioma en sidebar / configuración
    const langToggleText = document.getElementById('lang-toggle-text');
    if (langToggleText) {
        langToggleText.textContent = langMeta?.name || lang;
    }

    document.querySelectorAll('.lang-choice-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
};

/**
 * Cambia el idioma activo, carga sus paquetes JSON bajo demanda,
 * actualiza la interfaz y emite el evento 'i18n:change'.
 * @param {string} newLang
 * @returns {Promise<void>}
 */
const setLanguage = async (newLang) => {
    const cfg = getLanguagesConfig();
    if (!cfg.available[newLang]) return;

    const prevLang = getLanguage();
    try {
        localStorage.setItem(cfg.storageKey, newLang);
    } catch (_) {}

    // Mostrar estado skeleton mientras cargan los paquetes JSON del nuevo idioma
    if (typeof window !== 'undefined' && typeof window.showLanguageSkeletonState === 'function') {
        window.showLanguageSkeletonState();
    }

    try {
        await ensureLanguageDataLoaded(newLang);
        if (prevLang !== newLang) {
            await new Promise(r => requestAnimationFrame(() => setTimeout(r, 120)));
        }
    } catch (err) {
        console.error('[i18n] Failed switching language:', err);
    }

    if (typeof invalidateStorageCache === 'function') {
        invalidateStorageCache();
    }

    updateCategoryLabels();
    applyI18nToDOM();

    // Emitir evento estándar para módulos desacoplados
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('i18n:change', {
            detail: { lang: newLang, prevLang }
        }));
    }

    // Refresco de vistas principales
    if (typeof renderConfigurableFiltersAndInputs === 'function') renderConfigurableFiltersAndInputs();
    if (typeof refreshAll === 'function') refreshAll();
    if (typeof updateStudyToolbarUI === 'function') updateStudyToolbarUI();
    if (typeof initStudyMode === 'function') initStudyMode();
    if (typeof renderWordBank === 'function') renderWordBank();
    if (typeof updateAllDropdownTriggers === 'function') updateAllDropdownTriggers();
    if (typeof updateMobileTopbarTitle === 'function') updateMobileTopbarTitle();
    if (typeof updateExportCount === 'function') updateExportCount();
    if (typeof renderExam === 'function') renderExam();
    if (typeof renderQuickOralPanel === 'function' && (typeof APP_CONFIG === 'undefined' || APP_CONFIG.features?.quickOral !== false)) {
        renderQuickOralPanel();
    }

    if (typeof showToast === 'function' && prevLang !== newLang) {
        showToast(t('toastLangChanged'));
    }
};

// Exportación global
if (typeof window !== 'undefined') {
    window.I18N = {
        getLanguage,
        getLanguageMeta,
        getAILangName,
        setLanguage,
        t,
        formatNumber,
        formatDate,
        ensureCoreDataLoaded,
        ensureLanguageDataLoaded,
        getCoreData: () => coreDataCache,
        getContentOverlay: (lang = getLanguage()) => contentOverlaysCache[lang] || null,
        isLanguageLoading: () => isLanguageLoading,
        updateCategoryLabels,
        applyI18nToDOM,
        getCategoryLabel,
        getBookLabel,
        getLessonLabel,
        getWordMeaning,
        getWordNotes,
        getStructureTranslation,
        getBundle: (lang = getLanguage()) => uiBundlesCache[lang] || {}
    };
}

// Configuración inicial
updateCategoryLabels();
