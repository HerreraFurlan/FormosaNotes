/**
 * =====================================================
 * AppChino — app.js
 * Main controller: configurable UI generation, lazy rendering
 * (IntersectionObserver), skeleton loading states, navigation,
 * dialogs, event bindings, and application bootstrap.
 * =====================================================
 */

// ==========================================================
// CONFIGURACIÓN (SETTINGS) & FUENTES DESDE APP_CONFIG
// ==========================================================

const CHINESE_FONTS = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.fonts?.stacks)
    ? APP_CONFIG.fonts.stacks
    : {
        kaiti: "'DFKai-SB', '標楷體', 'BiauKai', 'BiauKai TC', 'KaiTi', 'STKaiti', serif",
        serif: "'Noto Serif TC', 'PMingLiU', '新細明體', serif",
        sans: "'Noto Sans TC', 'Microsoft JhengHei', '微軟正黑體', sans-serif"
    };

const CHINESE_FONT_STORAGE_KEY = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.fonts?.storageKey)
    ? APP_CONFIG.fonts.storageKey
    : 'appchino_chinese_font';

/**
 * Applies the selected Chinese font stack globally.
 */
const applyChineseFont = (fontKey) => {
    const defaultFont = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.fonts?.default) || 'kaiti';
    const validKey = CHINESE_FONTS[fontKey] ? fontKey : defaultFont;
    const fontStack = CHINESE_FONTS[validKey];
    document.documentElement.style.setProperty('--font-chinese', fontStack);
    localStorage.setItem(CHINESE_FONT_STORAGE_KEY, validKey);

    document.querySelectorAll('.settings-font-card').forEach(card => {
        const val = card.dataset.font;
        const radio = card.querySelector('input[type="radio"]');
        const isActive = val === validKey;
        card.classList.toggle('active', isActive);
        if (radio) radio.checked = isActive;
    });
};

// Apply font immediately on script execution to avoid layout shift
try {
    const defaultFont = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.fonts?.default) || 'kaiti';
    const savedFont = localStorage.getItem(CHINESE_FONT_STORAGE_KEY) || defaultFont;
    applyChineseFont(savedFont);
} catch (e) {
    console.warn("Could not load initial font preference:", e);
}

// ==========================================================
// FILTER & RENDERING STATE
// ==========================================================

let currentCategoriesFilter = ['todos'];
let currentBookFilter = ['todos'];
let currentLessonFilter = ['todas'];
let currentTocflFilter = ['todos'];
let currentStructLessonFilter = ['todas'];
let currentStructTocflFilter = ['todos'];
let currentBankCategories = ['todos'];
let currentBankBooks = ['todos'];
let currentBankLessons = ['todas'];
let currentBankTocfl = ['todos'];
let currentPrintBooks = ['todos'];
let currentPrintLessons = ['todas'];
let currentPrintTocfl = ['todos'];
let currentSearch = '';
let currentStructSearch = '';
let currentPrintSearch = '';

window.currentBankCategories = currentBankCategories;
window.currentBankBooks = currentBankBooks;
window.currentBankLessons = currentBankLessons;
window.currentBankTocfl = currentBankTocfl;

let libraryGridObserver = null;
let exportGridObserver = null;
let structuresObserver = null;

// Set of selected word IDs for PDF export (persists across lazy rendering batches)
const selectedExportIds = new Set();
window.selectedExportIds = selectedExportIds;

// Backward compatibility properties
Object.defineProperty(window, 'currentFilter', {
    get: () => currentCategoriesFilter[0] || 'todos',
    set: (val) => { currentCategoriesFilter = val ? [val] : ['todos']; }
});

// ==========================================================
// UNIFIED FILTER DROPDOWN POPOVERS
// ==========================================================

/**
 * Updates a filter dropdown trigger's active state and count badge.
 * @param {string} dropdownKey - data-dropdown value
 * @param {Array<string>} activeValues
 * @param {string} allKey - 'todas' | 'todos'
 */
const updateDropdownTriggerState = (dropdownKey, activeValues, allKey = 'todas') => {
    const wrapper = document.querySelector(`.filter-dropdown[data-dropdown="${dropdownKey}"]`);
    if (!wrapper) return;
    const trigger = wrapper.querySelector('.filter-dropdown-trigger');
    const badge = wrapper.querySelector('.trigger-badge');
    const selected = (activeValues || []).filter(v => v && v !== allKey);
    const hasActive = selected.length > 0;

    if (trigger) trigger.classList.toggle('has-active', hasActive);
    if (badge) {
        if (hasActive) {
            badge.textContent = String(selected.length);
            badge.style.display = 'inline-flex';
        } else {
            badge.textContent = '';
            badge.style.display = 'none';
        }
    }
};
window.updateDropdownTriggerState = updateDropdownTriggerState;

const updateAllDropdownTriggers = () => {
    const allLessonsKey = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.allFilterId) || 'todas';
    const allBooksKey = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.books?.allFilterId) || 'todos';
    updateDropdownTriggerState('library-books', currentBookFilter, allBooksKey);
    updateDropdownTriggerState('library-lessons', currentLessonFilter, allLessonsKey);
    updateDropdownTriggerState('library-categories', currentCategoriesFilter, 'todos');
    updateDropdownTriggerState('structures-lessons', currentStructLessonFilter, allLessonsKey);
    updateDropdownTriggerState('bank-books', currentBankBooks, allBooksKey);
    updateDropdownTriggerState('bank-lessons', currentBankLessons, allLessonsKey);
    updateDropdownTriggerState('bank-categories', currentBankCategories, 'todos');
    updateDropdownTriggerState('print-books', currentPrintBooks, allBooksKey);
    updateDropdownTriggerState('print-lessons', currentPrintLessons, allLessonsKey);
};
window.updateAllDropdownTriggers = updateAllDropdownTriggers;

const initFilterDropdowns = () => {
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.filter-dropdown-trigger');
        if (trigger) {
            e.stopPropagation();
            const dropdown = trigger.closest('.filter-dropdown');
            const isOpen = dropdown.classList.contains('is-open');
            document.querySelectorAll('.filter-dropdown.is-open').forEach(d => {
                d.classList.remove('is-open');
                d.querySelector('.filter-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                dropdown.classList.add('is-open');
                trigger.setAttribute('aria-expanded', 'true');
            }
            return;
        }

        // Keep open when clicking inside a dropdown menu (supports multi-select)
        if (e.target.closest('.filter-dropdown-menu')) {
            return;
        }

        document.querySelectorAll('.filter-dropdown.is-open').forEach(d => {
            d.classList.remove('is-open');
            d.querySelector('.filter-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.filter-dropdown.is-open').forEach(d => {
                d.classList.remove('is-open');
                d.querySelector('.filter-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
            });
        }
    });
};

// ==========================================================
// GENERADOR DE UI DINÁMICA DESDE APP_CONFIG (DESPLEGABLES)
// ==========================================================

const buildBookDropdownHtml = (activeList, booksCfg, tFn) => {
    const allKey = booksCfg.allFilterId || 'todos';
    const bookItems = booksCfg.items || [];
    let html = `<button type="button" class="dropdown-option ${activeList.includes(allKey) ? 'active' : ''}" data-book-filter="${allKey}">
        <span class="dropdown-option-text" data-i18n="allBooks">${tFn('allBooks')}</span>
        <span class="dropdown-check" aria-hidden="true">✓</span>
    </button>`;
    bookItems.forEach(item => {
        const isActive = activeList.includes(String(item.id));
        const lbl = typeof I18N !== 'undefined' && typeof I18N.getBookLabel === 'function'
            ? I18N.getBookLabel(item.id)
            : (item.labels?.es || `Libro ${item.number}`);
        html += `<button type="button" class="dropdown-option ${isActive ? 'active' : ''}" data-book-filter="${item.id}">
            <span class="dropdown-option-text" data-book-label="${item.id}">${lbl}</span>
            <span class="dropdown-check" aria-hidden="true">✓</span>
        </button>`;
    });
    return html;
};

/**
 * Builds a unified Book → Lessons grouped dropdown menu.
 * Clicking a Book header toggles all lessons of that book in 1 click;
 * clicking an individual lesson toggles just that exact B#L# lesson.
 */
const buildLessonDropdownHtml = (activeList, lessonsCfg, tFn) => {
    const allKey = lessonsCfg.allFilterId || 'todas';
    const lessonItems = lessonsCfg.items || [];

    let html = `<button type="button" class="dropdown-option ${activeList.includes(allKey) ? 'active' : ''}" data-lesson-filter="${allKey}">
        <span class="dropdown-option-text" data-i18n="allLessons">${tFn('allLessons')}</span>
        <span class="dropdown-check" aria-hidden="true">✓</span>
    </button>`;

    // Unified TOCFL groups BEFORE Book 1
    const tocflCfg = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.tocfl) ? APP_CONFIG.tocfl : null;
    if (tocflCfg && Array.isArray(tocflCfg.bands) && tocflCfg.bands.length > 0) {
        const allShort = tFn('dropdownAllShort');
        const setsByBand = new Map();
        (tocflCfg.sets || []).forEach(s => {
            if (!setsByBand.has(s.band)) setsByBand.set(s.band, []);
            setsByBand.get(s.band).push(s);
        });

        tocflCfg.bands.forEach(b => {
            const bandSets = setsByBand.get(b.id) || [];
            const setFilterIds = bandSets.map(s => `tocfl:${s.id}`);
            const allBandSelected = !activeList.includes(allKey)
                && setFilterIds.length > 0
                && setFilterIds.every(fid => activeList.includes(fid));

            html += `
                <button type="button" class="dropdown-group-header ${allBandSelected ? 'active' : ''}" data-tocfl-band-toggle="${b.id}">
                    <span class="dropdown-group-title">TOCFL ${b.shortLabel}</span>
                    <span class="dropdown-group-toggle-hint">${allBandSelected ? '✓' : allShort}</span>
                </button>
            `;

            bandSets.forEach(s => {
                const filterId = `tocfl:${s.id}`;
                const isActive = activeList.includes(filterId) || activeList.includes(`tocfl:band:${b.id}`);
                const weekLabel = tFn('tocflWeekLabel').replace('{week}', String(s.week));
                html += `<button type="button" class="dropdown-option dropdown-lesson-option ${isActive ? 'active' : ''}" data-lesson-filter="${filterId}" data-tocfl-band="${b.id}">
                    <span class="dropdown-option-label-wrap">
                        <span class="lesson-code-tag tocfl-code-tag">${s.shortLabel}</span>
                        <span class="dropdown-option-text">${weekLabel}</span>
                    </span>
                    <span class="dropdown-check" aria-hidden="true">✓</span>
                </button>`;
            });
        });
    }

    // Group lessons by book number
    const byBook = new Map();
    lessonItems.forEach(item => {
        const bNum = Number(item.book) || 1;
        if (!byBook.has(bNum)) byBook.set(bNum, []);
        byBook.get(bNum).push(item);
    });

    const sortedBookNums = Array.from(byBook.keys()).sort((a, b) => a - b);

    sortedBookNums.forEach(bNum => {
        const items = byBook.get(bNum) || [];
        const bookLessonIds = items.map(it => String(it.id));
        const allBookSelected = !activeList.includes(allKey)
            && bookLessonIds.length > 0
            && bookLessonIds.every(id => activeList.includes(id));

        const bookLabel = (typeof I18N !== 'undefined' && typeof I18N.getBookLabel === 'function')
            ? I18N.getBookLabel(bNum)
            : `Libro ${bNum}`;
        const toggleTitle = (typeof I18N !== 'undefined' && I18N.t)
            ? I18N.t('dropdownToggleBookTitle', { book: bookLabel })
            : `Seleccionar todo ${bookLabel}`;
        const allShort = tFn('dropdownAllShort');

        html += `
            <button type="button" class="dropdown-group-header ${allBookSelected ? 'active' : ''}" data-book-toggle="${bNum}" title="${toggleTitle}">
                <span class="dropdown-group-title">${bookLabel}</span>
                <span class="dropdown-group-toggle-hint">${allBookSelected ? '✓' : allShort}</span>
            </button>
        `;

        items.forEach(item => {
            const isActive = activeList.includes(String(item.id));
            const codeTag = item.shortLabel || `B${bNum}L${item.number}`;
            const lessonName = (typeof I18N !== 'undefined' && typeof I18N.getLessonLabel === 'function')
                ? I18N.getLessonLabel(item.id, false)
                : `Lección ${item.number}`;
            html += `<button type="button" class="dropdown-option dropdown-lesson-option ${isActive ? 'active' : ''}" data-lesson-filter="${item.id}" data-lesson-book="${bNum}">
                <span class="dropdown-option-label-wrap">
                    <span class="lesson-code-tag">${codeTag}</span>
                    <span class="dropdown-option-text">${lessonName}</span>
                </span>
                <span class="dropdown-check" aria-hidden="true">✓</span>
            </button>`;
        });
    });

    if (lessonsCfg.allowUnassigned) {
        const unKey = lessonsCfg.unassignedFilterId || 'ninguna';
        const isActive = activeList.includes(unKey);
        html += `<div class="dropdown-divider"></div>
        <button type="button" class="dropdown-option ${isActive ? 'active' : ''}" data-lesson-filter="${unKey}">
            <span class="dropdown-option-text" data-i18n="unassignedLessonTitle">${tFn('unassignedLessonTitle')}</span>
            <span class="dropdown-check" aria-hidden="true">✓</span>
        </button>`;
    }
    return html;
};
window.buildLessonDropdownHtml = buildLessonDropdownHtml;

/**
 * Shared handler for clicking either a Book group header or an individual Lesson option.
 * Returns the updated active lessons array, or null if click wasn't on a valid option.
 */
const toggleLessonOrBookFilter = (currentList, targetEl, allKey = 'todas') => {
    const bandHeader = targetEl.closest('.dropdown-group-header[data-tocfl-band-toggle]');
    if (bandHeader) {
        const bandId = bandHeader.dataset.tocflBandToggle;
        const tocflSets = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.tocfl?.sets) || [];
        const bandFilterIds = tocflSets.filter(s => s.band === bandId).map(s => `tocfl:${s.id}`);
        if (bandFilterIds.length === 0) return null;

        let next = (currentList || []).filter(v => v !== allKey && v !== `tocfl:band:${bandId}`);
        const allAlreadySelected = bandFilterIds.every(id => next.includes(id));
        if (allAlreadySelected) {
            next = next.filter(id => !bandFilterIds.includes(id));
        } else {
            bandFilterIds.forEach(id => {
                if (!next.includes(id)) next.push(id);
            });
        }
        return next.length === 0 ? [allKey] : next;
    }

    const groupHeader = targetEl.closest('.dropdown-group-header[data-book-toggle]');
    if (groupHeader) {
        const bookNum = Number(groupHeader.dataset.bookToggle) || 1;
        const lessonItems = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.items) || [];
        const bookLessonIds = lessonItems
            .filter(it => (Number(it.book) || 1) === bookNum)
            .map(it => String(it.id));
        if (bookLessonIds.length === 0) return null;

        let next = (currentList || []).filter(v => v !== allKey);
        const allAlreadySelected = bookLessonIds.every(id => next.includes(id));
        if (allAlreadySelected) {
            next = next.filter(id => !bookLessonIds.includes(id));
        } else {
            bookLessonIds.forEach(id => {
                if (!next.includes(id)) next.push(id);
            });
        }
        return next.length === 0 ? [allKey] : next;
    }

    const opt = targetEl.closest('.dropdown-option[data-lesson-filter]');
    if (!opt) return null;
    const lessonVal = opt.dataset.lessonFilter || allKey;
    if (lessonVal === allKey) return [allKey];

    let next = (currentList || []).filter(v => v !== allKey);
    if (next.includes(lessonVal)) {
        next = next.filter(v => v !== lessonVal);
    } else {
        next.push(lessonVal);
    }
    return next.length === 0 ? [allKey] : next;
};
window.toggleLessonOrBookFilter = toggleLessonOrBookFilter;

/**
 * Updates `.active` classes on both lesson options and book group headers inside a menu.
 */
const syncLessonDropdownActiveStates = (menuEl, activeList, allKey = 'todas') => {
    if (!menuEl) return;
    const allShort = (typeof I18N !== 'undefined' && I18N.t) ? I18N.t('dropdownAllShort') : 'Todo';
    const list = activeList || [allKey];

    menuEl.querySelectorAll('.dropdown-option[data-lesson-filter]').forEach(o => {
        const val = o.dataset.lessonFilter;
        const band = o.dataset.tocflBand;
        const active = list.includes(val) || (band && list.includes(`tocfl:band:${band}`));
        o.classList.toggle('active', Boolean(active));
    });

    menuEl.querySelectorAll('.dropdown-group-header[data-tocfl-band-toggle]').forEach(hdr => {
        const bId = hdr.dataset.tocflBandToggle;
        const bandOpts = Array.from(menuEl.querySelectorAll(`.dropdown-option[data-tocfl-band="${bId}"]`));
        const allSelected = !list.includes(allKey)
            && bandOpts.length > 0
            && bandOpts.every(o => list.includes(o.dataset.lessonFilter));
        hdr.classList.toggle('active', allSelected);
        const hint = hdr.querySelector('.dropdown-group-toggle-hint');
        if (hint) hint.textContent = allSelected ? '✓' : allShort;
    });

    menuEl.querySelectorAll('.dropdown-group-header[data-book-toggle]').forEach(hdr => {
        const bNum = Number(hdr.dataset.bookToggle) || 1;
        const bookOpts = Array.from(menuEl.querySelectorAll(`.dropdown-option[data-lesson-book="${bNum}"]`));
        const allSelected = !list.includes(allKey)
            && bookOpts.length > 0
            && bookOpts.every(o => list.includes(o.dataset.lessonFilter));
        hdr.classList.toggle('active', allSelected);
        const hint = hdr.querySelector('.dropdown-group-toggle-hint');
        if (hint) hint.textContent = allSelected ? '✓' : allShort;
    });
};
window.syncLessonDropdownActiveStates = syncLessonDropdownActiveStates;

const buildTocflDropdownHtml = (activeList, tocflCfg, tFn) => {
    const allKey = tocflCfg?.allFilterId || 'todos';
    const bands = tocflCfg?.bands || [];
    const sets = tocflCfg?.sets || [];
    const allShort = tFn('dropdownAllShort');

    let html = `<button type="button" class="dropdown-option ${activeList.includes(allKey) ? 'active' : ''}" data-tocfl-filter="${allKey}">
        <span class="dropdown-option-text" data-i18n="allTocfl">${tFn('allTocfl')}</span>
        <span class="dropdown-check" aria-hidden="true">✓</span>
    </button>`;

    const setsByBand = new Map();
    sets.forEach(s => {
        if (!setsByBand.has(s.band)) setsByBand.set(s.band, []);
        setsByBand.get(s.band).push(s);
    });

    bands.forEach(b => {
        const bandSets = setsByBand.get(b.id) || [];
        const setIds = bandSets.map(s => s.id);
        const allBandSelected = !activeList.includes(allKey)
            && ((setIds.length > 0 && setIds.every(id => activeList.includes(id))) || activeList.includes(`band:${b.id}`));

        html += `
            <button type="button" class="dropdown-group-header ${allBandSelected ? 'active' : ''}" data-tocfl-band-toggle="${b.id}">
                <span class="dropdown-group-title">TOCFL ${b.shortLabel}</span>
                <span class="dropdown-group-toggle-hint">${allBandSelected ? '✓' : allShort}</span>
            </button>
        `;

        bandSets.forEach(s => {
            const isActive = activeList.includes(s.id) || activeList.includes(`band:${b.id}`);
            const weekLabel = tFn('tocflWeekLabel').replace('{week}', String(s.week));
            html += `<button type="button" class="dropdown-option dropdown-lesson-option ${isActive ? 'active' : ''}" data-tocfl-filter="${s.id}" data-tocfl-band="${b.id}">
                <span class="dropdown-option-label-wrap">
                    <span class="lesson-code-tag tocfl-code-tag">${s.shortLabel}</span>
                    <span class="dropdown-option-text">${weekLabel}</span>
                </span>
                <span class="dropdown-check" aria-hidden="true">✓</span>
            </button>`;
        });
    });

    return html;
};
window.buildTocflDropdownHtml = buildTocflDropdownHtml;

const toggleTocflFilter = (currentList, targetEl, allKey = 'todos') => {
    const bandHeader = targetEl.closest('.dropdown-group-header[data-tocfl-band-toggle]');
    if (bandHeader) {
        const bandId = bandHeader.dataset.tocflBandToggle;
        const tocflSets = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.tocfl?.sets) || [];
        const bandSetIds = tocflSets.filter(s => s.band === bandId).map(s => s.id);
        if (bandSetIds.length === 0) return null;

        let next = (currentList || []).filter(v => v !== allKey && v !== `band:${bandId}`);
        const allAlreadySelected = bandSetIds.every(id => next.includes(id));
        if (allAlreadySelected) {
            next = next.filter(id => !bandSetIds.includes(id));
        } else {
            bandSetIds.forEach(id => {
                if (!next.includes(id)) next.push(id);
            });
        }
        return next.length === 0 ? [allKey] : next;
    }

    const opt = targetEl.closest('.dropdown-option[data-tocfl-filter]');
    if (!opt) return null;
    const val = opt.dataset.tocflFilter || allKey;
    if (val === allKey) return [allKey];

    let next = (currentList || []).filter(v => v !== allKey);
    if (next.includes(val)) {
        next = next.filter(v => v !== val);
    } else {
        next.push(val);
    }
    return next.length === 0 ? [allKey] : next;
};
window.toggleTocflFilter = toggleTocflFilter;

const syncTocflDropdownActiveStates = (menuEl, activeList, allKey = 'todos') => {
    if (!menuEl) return;
    const allShort = (typeof I18N !== 'undefined' && I18N.t) ? I18N.t('dropdownAllShort') : 'Todo';
    const list = activeList || [allKey];

    menuEl.querySelectorAll('.dropdown-option[data-tocfl-filter]').forEach(o => {
        const val = o.dataset.tocflFilter;
        const band = o.dataset.tocflBand;
        const active = list.includes(val) || (band && list.includes(`band:${band}`));
        o.classList.toggle('active', Boolean(active));
    });

    menuEl.querySelectorAll('.dropdown-group-header[data-tocfl-band-toggle]').forEach(hdr => {
        const bId = hdr.dataset.tocflBandToggle;
        const bandOpts = Array.from(menuEl.querySelectorAll(`.dropdown-option[data-tocfl-band="${bId}"]`));
        const allSelected = !list.includes(allKey)
            && ((bandOpts.length > 0 && bandOpts.every(o => list.includes(o.dataset.tocflFilter))) || list.includes(`band:${bId}`));
        hdr.classList.toggle('active', allSelected);
        const hint = hdr.querySelector('.dropdown-group-toggle-hint');
        if (hint) hint.textContent = allSelected ? '✓' : allShort;
    });
};
window.syncTocflDropdownActiveStates = syncTocflDropdownActiveStates;

const buildCategoryDropdownHtml = (activeList, categories, tFn, getCatLbl) => {
    let html = `<button type="button" class="dropdown-option ${activeList.includes('todos') ? 'active' : ''}" data-filter="todos">
        <span class="dropdown-option-text" data-i18n="allCategories">${tFn('allCategories')}</span>
        <span class="dropdown-check" aria-hidden="true">✓</span>
    </button>`;
    categories.forEach(cat => {
        const isActive = activeList.includes(cat.id);
        const dotColor = cat.color || 'var(--accent)';
        html += `<button type="button" class="dropdown-option ${isActive ? 'active' : ''}" data-filter="${cat.id}">
            <span class="dropdown-option-label-wrap">
                <span class="cat-dot" style="background:${dotColor};"></span>
                <span class="dropdown-option-text" data-cat-label="${cat.id}" data-cat-plural="true">${getCatLbl(cat.id, true)}</span>
            </span>
            <span class="dropdown-check" aria-hidden="true">✓</span>
        </button>`;
    });
    return html;
};

/**
 * Genera dinámicamente los menús desplegables de categorías y lecciones
 * a partir de APP_CONFIG (js/config.js).
 */
const renderConfigurableFiltersAndInputs = () => {
    if (typeof APP_CONFIG === 'undefined') return;

    const categories = APP_CONFIG.categories || [];
    const booksCfg = APP_CONFIG.books || { allFilterId: 'todos', items: [{ id: '1', number: 1, shortLabel: 'B1' }] };
    const lessonsCfg = APP_CONFIG.lessons || { items: [], allowUnassigned: true, unassignedFilterId: 'ninguna', unassignedSymbol: '/', allFilterId: 'todas' };

    const tFn = (key) => (typeof I18N !== 'undefined' ? I18N.t(key) : key);
    const getCatLbl = (id, plural) => (typeof I18N !== 'undefined' ? I18N.getCategoryLabel(id, plural) : id);

    // Book dropdown menus (Library, Study, Bank, Print)
    const libBookEl = document.getElementById('library-book-chips');
    if (libBookEl) libBookEl.innerHTML = buildBookDropdownHtml(currentBookFilter, booksCfg, tFn);

    const studyBookEl = document.getElementById('study-book-filters');
    if (studyBookEl) studyBookEl.innerHTML = buildBookDropdownHtml(['todos'], booksCfg, tFn);

    const bankBookEl = document.getElementById('bank-book-chips');
    if (bankBookEl) bankBookEl.innerHTML = buildBookDropdownHtml(currentBankBooks, booksCfg, tFn);

    const printBookEl = document.getElementById('print-book-chips');
    if (printBookEl) printBookEl.innerHTML = buildBookDropdownHtml(currentPrintBooks, booksCfg, tFn);

    // Lesson dropdown menus
    const libLessonEl = document.getElementById('library-lesson-chips');
    if (libLessonEl) libLessonEl.innerHTML = buildLessonDropdownHtml(currentLessonFilter, lessonsCfg, tFn);

    const structLessonEl = document.getElementById('structures-lesson-chips');
    if (structLessonEl) structLessonEl.innerHTML = buildLessonDropdownHtml(currentStructLessonFilter, lessonsCfg, tFn);

    const studyLessonEl = document.getElementById('study-lesson-filters');
    if (studyLessonEl) studyLessonEl.innerHTML = buildLessonDropdownHtml(['todas'], lessonsCfg, tFn);

    const bankLessonEl = document.getElementById('bank-lesson-chips');
    if (bankLessonEl) bankLessonEl.innerHTML = buildLessonDropdownHtml(currentBankLessons, lessonsCfg, tFn);

    const printLessonEl = document.getElementById('print-lesson-chips');
    if (printLessonEl) printLessonEl.innerHTML = buildLessonDropdownHtml(currentPrintLessons, lessonsCfg, tFn);

    // Category dropdown menus
    const libCatEl = document.getElementById('filter-chips');
    if (libCatEl) libCatEl.innerHTML = buildCategoryDropdownHtml(currentCategoriesFilter, categories, tFn, getCatLbl);

    const bankCatEl = document.getElementById('bank-filter-chips');
    if (bankCatEl) bankCatEl.innerHTML = buildCategoryDropdownHtml(currentBankCategories, categories, tFn, getCatLbl);

    updateAllDropdownTriggers();
};
window.renderConfigurableFiltersAndInputs = renderConfigurableFiltersAndInputs;

// ==========================================================
// BÚSQUEDA Y NORMALIZACIÓN FONÉTICA
// ==========================================================

/**
 * Strips tone marks from pinyin and standardizes string.
 */
const stripPinyinTones = (str) => {
    if (!str) return '';
    return str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[1-5]/g, '')
        .replace(/v/g, 'u')
        .toLowerCase()
        .trim();
};

/**
 * Strips tone marks from Zhuyin (Bopomofo) characters.
 */
const stripZhuyinTones = (str) => {
    if (!str) return '';
    return str
        .replace(/[ˇˊˋ˙ˉ·‧\u02c7\u02ca\u02cb\u02d9\u02c9\u00b7\u2027\u0300-\u036f1-5]/g, '')
        .trim();
};

/**
 * Enhanced search and sort for words.
 * Performs alike/fuzzy search across Hanzi, Pinyin, Zhuyin, and localized meaning (Spanish + English).
 *
 * @param {string} query - The search query
 * @param {Array|null} wordsList - Optional list of words (defaults to getAllWords())
 * @param {object} options - Search options (e.g. { includeChar: true })
 * @returns {Array} Sorted list of matched words
 */
window.searchAndSortWords = (query, wordsList = null, options = { includeChar: true }) => {
    if (!query || !query.trim()) return wordsList || getAllWords();

    const rawQ = query.trim();
    const qLower = rawQ.toLowerCase();
    const qPinyin = stripPinyinTones(rawQ);
    const qPinyinCompact = qPinyin.replace(/\s+/g, '');
    const qZhuyin = stripZhuyinTones(rawQ);
    const qZhuyinCompact = qZhuyin.replace(/\s+/g, '');
    const qMeaning = stripPinyinTones(rawQ);

    const hasZhuyinInQuery = /[\u3105-\u312F\u31A0-\u31BF]/.test(rawQ);
    const hasHanziInQuery = /[\u4e00-\u9fff]/.test(rawQ);

    const words = wordsList || getAllWords();
    const scoredWords = [];

    for (let i = 0; i < words.length; i++) {
        const w = words[i];
        const trad = (w.tradicional || '').trim();
        const pinyinRaw = (w.pinyin || '').toLowerCase().trim();
        const pinyinNorm = stripPinyinTones(pinyinRaw);
        const pinyinCompact = pinyinNorm.replace(/\s+/g, '');
        const pinyinSyllables = pinyinNorm.split(/\s+/).filter(Boolean);

        const zhuyinRaw = (w.zhuyin || '').trim();
        const zhuyinNorm = stripZhuyinTones(zhuyinRaw);
        const zhuyinCompact = zhuyinNorm.replace(/\s+/g, '');
        const zhuyinSyllables = zhuyinNorm.split(/\s+/).filter(Boolean);

        const meaningActive = (window.I18N && window.I18N.getWordMeaning) ? window.I18N.getWordMeaning(w) : (w.espanol || '');
        const combinedMeaningRaw = `${meaningActive} ${w.espanol || ''} ${w.english || ''}`.toLowerCase().trim();
        const meaningNorm = stripPinyinTones(combinedMeaningRaw);
        const activeMeaningNorm = stripPinyinTones(meaningActive.toLowerCase());
        const meaningWords = meaningNorm.split(/[\s,./\(\)\-—]+/).filter(Boolean);

        const charMatch = (options.includeChar !== false) && (trad.includes(rawQ) || trad.includes(qLower));
        const pinyinMatch = !!(qPinyin && (pinyinNorm.includes(qPinyin) || pinyinCompact.includes(qPinyinCompact)));
        const zhuyinMatch = !!(hasZhuyinInQuery && qZhuyin && (zhuyinNorm.includes(qZhuyin) || zhuyinCompact.includes(qZhuyinCompact)));
        const meaningMatch = !!(qMeaning && meaningNorm.includes(qMeaning));

        if (!charMatch && !pinyinMatch && !zhuyinMatch && !meaningMatch) {
            continue;
        }

        let score = 0;

        // Tier 1: Exact matches of entire word without tones
        if (hasHanziInQuery && trad === rawQ) {
            score = Math.max(score, 100000);
        }

        if (qPinyin && (pinyinNorm === qPinyin || pinyinCompact === qPinyinCompact)) {
            score = Math.max(score, 80000);
            if (pinyinRaw === qLower) {
                score += 5000;
            }
        }

        if (hasZhuyinInQuery && qZhuyin && (zhuyinNorm === qZhuyin || zhuyinCompact === qZhuyinCompact)) {
            score = Math.max(score, 80000);
            if (zhuyinRaw === rawQ) {
                score += 5000;
            }
        }

        if (qMeaning && (activeMeaningNorm === qMeaning || meaningWords.some(ew => ew === qMeaning))) {
            score = Math.max(score, 60000);
        }

        // Tier 2: Prefix exact syllable / word match
        if (score === 0) {
            if (qPinyin && pinyinSyllables.length > 0 && pinyinSyllables[0] === qPinyin) {
                score = Math.max(score, 40000);
            }
            if (hasZhuyinInQuery && qZhuyin && zhuyinSyllables.length > 0 && zhuyinSyllables[0] === qZhuyin) {
                score = Math.max(score, 40000);
            }
            if (hasHanziInQuery && trad.startsWith(rawQ)) {
                score = Math.max(score, 40000);
            }
            if (qMeaning && (activeMeaningNorm.startsWith(qMeaning) || meaningWords.some(ew => ew.startsWith(qMeaning)))) {
                score = Math.max(score, 30000);
            }
        }

        // Tier 3: Contains exact syllable anywhere in compound word
        if (score === 0) {
            if (qPinyin && pinyinSyllables.some(s => s === qPinyin)) {
                score = Math.max(score, 20000);
            }
            if (hasZhuyinInQuery && qZhuyin && zhuyinSyllables.some(s => s === qZhuyin)) {
                score = Math.max(score, 20000);
            }
        }

        // Tier 4: Prefix match of first syllable / pinyin
        if (score === 0) {
            if (qPinyin && (pinyinNorm.startsWith(qPinyin) || pinyinCompact.startsWith(qPinyinCompact))) {
                score = Math.max(score, 10000);
            }
            if (hasZhuyinInQuery && qZhuyin && (zhuyinNorm.startsWith(qZhuyin) || zhuyinCompact.startsWith(qZhuyinCompact))) {
                score = Math.max(score, 10000);
            }
        }

        // Tier 5: Any later syllable starts with query
        if (score === 0) {
            if (qPinyin && pinyinSyllables.some(s => s.startsWith(qPinyin))) {
                score = Math.max(score, 5000);
            }
            if (hasZhuyinInQuery && qZhuyin && zhuyinSyllables.some(s => s.startsWith(qZhuyin))) {
                score = Math.max(score, 5000);
            }
        }

        // Tier 6: Substring match in pinyin / zhuyin / hanzi
        if (score === 0) {
            if (pinyinMatch || zhuyinMatch || charMatch) {
                score = Math.max(score, 2000);
            }
        }

        // Tier 7: Substring match in meaning
        if (score === 0 && meaningMatch) {
            score = Math.max(score, 200);
        }

        score -= trad.length * 50;
        score -= pinyinNorm.length * 5;

        scoredWords.push({ word: w, score, index: i });
    }

    scoredWords.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score;
        }
        const aLen = (a.word.tradicional || '').length;
        const bLen = (b.word.tradicional || '').length;
        if (aLen !== bLen) {
            return aLen - bLen;
        }
        return a.index - b.index;
    });

    return scoredWords.map(sw => sw.word);
};

// ==========================================================
// RENDERING CON LAZY LOADING (IntersectionObserver) & SKELETONS
// ==========================================================

/**
 * Renders the main flashcard grid (Library section) with progressive batch rendering.
 */
const renderGrid = () => {
    const gridEl = document.getElementById('card-grid');
    if (!gridEl) return;

    if (libraryGridObserver) {
        libraryGridObserver.disconnect();
        libraryGridObserver = null;
    }

    gridEl.innerHTML = '';

    // Show skeleton placeholders if language pack is currently loading
    if (typeof I18N !== 'undefined' && typeof I18N.isLanguageLoading === 'function' && I18N.isLanguageLoading()) {
        if (typeof createFlashcardSkeletons === 'function') {
            gridEl.appendChild(createFlashcardSkeletons());
        }
        return;
    }

    let words = getAllWords();

    // 1. Filter by category (stackable)
    if (!currentCategoriesFilter.includes('todos') && currentCategoriesFilter.length > 0) {
        words = words.filter(w => currentCategoriesFilter.includes(w.categoria));
    }

    // 2. Filter by book & lesson via APP_CONFIG (stackable)
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesBookFilter === 'function') {
        words = words.filter(w => APP_CONFIG.matchesBookFilter(w, currentBookFilter));
    }
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesLessonFilter === 'function') {
        words = words.filter(w => APP_CONFIG.matchesLessonFilter(w, currentLessonFilter));
    }
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesTocflFilter === 'function') {
        words = words.filter(w => APP_CONFIG.matchesTocflFilter(w, currentTocflFilter));
    }

    if (currentSearch) {
        words = window.searchAndSortWords(currentSearch, words);
    }

    // Update Library count badge & Clear filters button visibility
    const libCountBadge = document.getElementById('library-count-badge');
    if (libCountBadge) {
        libCountBadge.textContent = typeof I18N !== 'undefined'
            ? I18N.t('libraryCountSummary', { count: words.length })
            : `${words.length} tarjetas`;
    }
    const clearLibBtn = document.getElementById('btn-clear-library-filters');
    if (clearLibBtn) {
        const hasFilters = Boolean(currentSearch.trim())
            || !currentBookFilter.includes('todos')
            || !currentLessonFilter.includes('todas')
            || !currentTocflFilter.includes('todos')
            || !currentCategoriesFilter.includes('todos');
        clearLibBtn.style.display = hasFilters ? 'inline-flex' : 'none';
    }

    if (words.length === 0) {
        const emptyTitle = typeof I18N !== 'undefined' ? I18N.t('noCardsFound') : 'No se encontraron resultados';
        const emptySub = typeof I18N !== 'undefined' ? I18N.t('noCardsFoundSub') : 'Intenta con otro filtro o término de búsqueda.';
        gridEl.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <h3>${emptyTitle}</h3>
                <p>${emptySub}</p>
            </div>
        `;
        return;
    }

    const initialBatch = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ui?.initialCardBatchSize) || 36;
    const scrollBatch = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ui?.scrollBatchSize) || 24;
    let renderedCount = 0;

    const appendNextBatch = (batchSize) => {
        const slice = words.slice(renderedCount, renderedCount + batchSize);
        if (slice.length === 0) return;
        const frag = document.createDocumentFragment();
        slice.forEach(word => frag.appendChild(createFlashcard(word)));
        const sentinel = gridEl.querySelector('.grid-lazy-sentinel');
        if (sentinel) {
            gridEl.insertBefore(frag, sentinel);
        } else {
            gridEl.appendChild(frag);
        }
        renderedCount += slice.length;
    };

    appendNextBatch(initialBatch);

    if (renderedCount < words.length && typeof IntersectionObserver !== 'undefined') {
        const sentinel = document.createElement('div');
        sentinel.className = 'grid-lazy-sentinel';
        sentinel.style.gridColumn = '1 / -1';
        sentinel.style.height = '1px';
        gridEl.appendChild(sentinel);

        libraryGridObserver = new IntersectionObserver((entries) => {
            if (entries.some(e => e.isIntersecting)) {
                appendNextBatch(scrollBatch);
                if (renderedCount >= words.length) {
                    sentinel.remove();
                    libraryGridObserver?.disconnect();
                }
            }
        }, { rootMargin: '320px' });

        libraryGridObserver.observe(sentinel);
    }
};

/**
 * Renders the structures list.
 */
const renderStructures = () => {
    const listEl = document.getElementById('structures-list');
    if (!listEl) return;

    if (structuresObserver) {
        structuresObserver.disconnect();
        structuresObserver = null;
    }

    listEl.innerHTML = '';
    const db = loadDB();
    let structures = db.estructuras || [];
    const totalCount = structures.length;

    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesLessonFilter === 'function') {
        structures = structures.filter(s => APP_CONFIG.matchesLessonFilter(s, currentStructLessonFilter));
    }
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesTocflFilter === 'function') {
        structures = structures.filter(s => APP_CONFIG.matchesTocflFilter(s, currentStructTocflFilter));
    }

    if (currentStructSearch) {
        const q = currentStructSearch.toLowerCase().trim();
        structures = structures.filter(s => {
            const name = (s.nombre || '').toLowerCase();
            const formula = (s.formula || '').toLowerCase();
            const notes = (s.notas || '').toLowerCase();
            const trad = (s.ejemplo_tradicional || '').toLowerCase();
            const pin = (s.ejemplo_pinyin || '').toLowerCase();
            const es = (s.ejemplo_espanol || '').toLowerCase();
            const en = (s.ejemplo_english || '').toLowerCase();
            return name.includes(q) || formula.includes(q) || notes.includes(q) ||
                   trad.includes(q) || pin.includes(q) || es.includes(q) || en.includes(q);
        });
    }

    // Update status badge
    const countBadge = document.getElementById('structures-count-badge');
    if (countBadge) {
        if (typeof I18N !== 'undefined') {
            countBadge.textContent = I18N.t('structCountSummary', { shown: structures.length, total: totalCount });
        } else {
            countBadge.textContent = `${structures.length} de ${totalCount} estructuras`;
        }
    }

    if (structures.length === 0) {
        const emptyTitle = typeof I18N !== 'undefined' ? I18N.t('structuresEmpty') : 'No hay estructuras registradas';
        const emptySub = typeof I18N !== 'undefined' ? I18N.t('structuresEmptySub') : 'Ve al Constructor para crear tu primera estructura de oración.';
        listEl.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                <h3>${emptyTitle}</h3>
                <p>${emptySub}</p>
            </div>
        `;
        return;
    }

    const initialBatch = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ui?.initialStructureBatchSize) || 12;
    const scrollBatch = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ui?.structureScrollBatchSize) || 12;
    let renderedCount = 0;

    const appendNextBatch = (batchSize) => {
        const slice = structures.slice(renderedCount, renderedCount + batchSize);
        if (slice.length === 0) return;
        const frag = document.createDocumentFragment();
        slice.forEach(s => frag.appendChild(createStructureCard(s)));
        const sentinel = listEl.querySelector('.grid-lazy-sentinel');
        if (sentinel) {
            listEl.insertBefore(frag, sentinel);
        } else {
            listEl.appendChild(frag);
        }
        renderedCount += slice.length;
    };

    appendNextBatch(initialBatch);

    if (renderedCount < structures.length) {
        if (typeof IntersectionObserver !== 'undefined') {
            const sentinel = document.createElement('div');
            sentinel.className = 'grid-lazy-sentinel';
            sentinel.style.height = '1px';
            sentinel.style.width = '100%';
            listEl.appendChild(sentinel);

            structuresObserver = new IntersectionObserver((entries) => {
                if (entries.some(e => e.isIntersecting)) {
                    appendNextBatch(scrollBatch);
                    if (renderedCount >= structures.length) {
                        sentinel.remove();
                        structuresObserver?.disconnect();
                        structuresObserver = null;
                    }
                }
            }, { rootMargin: '400px' });

            structuresObserver.observe(sentinel);
        } else {
            appendNextBatch(structures.length - renderedCount);
        }
    }
};

/**
 * Returns filtered words for the Export / Print view.
 */
const getFilteredExportWords = () => {
    let words = getAllWords();
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesBookFilter === 'function') {
        words = words.filter(w => APP_CONFIG.matchesBookFilter(w, currentPrintBooks));
    }
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesLessonFilter === 'function') {
        words = words.filter(w => APP_CONFIG.matchesLessonFilter(w, currentPrintLessons));
    }
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesTocflFilter === 'function') {
        words = words.filter(w => APP_CONFIG.matchesTocflFilter(w, currentPrintTocfl));
    }
    if (currentPrintSearch) {
        words = window.searchAndSortWords(currentPrintSearch, words);
    }
    return words;
};

/**
 * Renders the export grid with selectable flashcards and Lazy Rendering.
 */
const renderExportGrid = () => {
    const gridEl = document.getElementById('export-grid');
    if (!gridEl) return;

    if (exportGridObserver) {
        exportGridObserver.disconnect();
        exportGridObserver = null;
    }

    gridEl.innerHTML = '';

    if (typeof I18N !== 'undefined' && typeof I18N.isLanguageLoading === 'function' && I18N.isLanguageLoading()) {
        if (typeof createFlashcardSkeletons === 'function') {
            gridEl.appendChild(createFlashcardSkeletons(6));
        }
        return;
    }

    const words = getFilteredExportWords();
    const initialBatch = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ui?.initialCardBatchSize) || 36;
    const scrollBatch = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.ui?.scrollBatchSize) || 24;
    let renderedCount = 0;

    const handleCardSelectToggle = (wordId, isChecked) => {
        if (isChecked) {
            selectedExportIds.add(wordId);
        } else {
            selectedExportIds.delete(wordId);
        }
        updateExportCount();
    };

    const appendNextBatch = (batchSize) => {
        const slice = words.slice(renderedCount, renderedCount + batchSize);
        if (slice.length === 0) return;
        const frag = document.createDocumentFragment();
        slice.forEach(word => {
            frag.appendChild(createFlashcard(word, {
                showSelect: true,
                showActions: false,
                isSelected: selectedExportIds.has(word.id),
                onSelectToggle: handleCardSelectToggle
            }));
        });
        const sentinel = gridEl.querySelector('.grid-lazy-sentinel');
        if (sentinel) {
            gridEl.insertBefore(frag, sentinel);
        } else {
            gridEl.appendChild(frag);
        }
        renderedCount += slice.length;
    };

    appendNextBatch(initialBatch);

    if (renderedCount < words.length && typeof IntersectionObserver !== 'undefined') {
        const sentinel = document.createElement('div');
        sentinel.className = 'grid-lazy-sentinel';
        sentinel.style.gridColumn = '1 / -1';
        sentinel.style.height = '1px';
        gridEl.appendChild(sentinel);

        exportGridObserver = new IntersectionObserver((entries) => {
            if (entries.some(e => e.isIntersecting)) {
                appendNextBatch(scrollBatch);
                if (renderedCount >= words.length) {
                    sentinel.remove();
                    exportGridObserver?.disconnect();
                }
            }
        }, { rootMargin: '320px' });

        exportGridObserver.observe(sentinel);
    }

    updateExportCount();
};

const updateExportCount = () => {
    const countEl = document.getElementById('export-count');
    if (!countEl) return;
    const count = selectedExportIds.size;
    countEl.textContent = typeof I18N !== 'undefined'
        ? I18N.t('printSelectedCount', { count })
        : `${count} seleccionadas`;
};

/**
 * Refreshes all visible data across sections.
 */
const refreshAll = () => {
    renderGrid();
    renderStructures();
    renderExportGrid();
};

// ==========================================================
// PINYIN TONE NUMBER CONVERTER (Used by Exam Mode Phase 2)
// ==========================================================

const PINYIN_UNACCENT_MAP = {
    'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a',
    'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
    'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i',
    'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
    'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u',
    'ǖ': 'ü', 'ǘ': 'ü', 'ǚ': 'ü', 'ǜ': 'ü',
    'Ā': 'A', 'Á': 'A', 'Ǎ': 'A', 'À': 'A',
    'Ē': 'E', 'É': 'E', 'Ě': 'E', 'È': 'E',
    'Ī': 'I', 'Í': 'I', 'Ǐ': 'I', 'Ì': 'I',
    'Ō': 'O', 'Ó': 'O', 'Ǒ': 'O', 'Ò': 'O',
    'Ū': 'U', 'Ú': 'U', 'Ǔ': 'U', 'Ù': 'U',
    'Ǖ': 'Ü', 'Ǘ': 'Ü', 'Ǚ': 'Ü', 'Ǜ': 'Ü'
};

const PINYIN_TONE_MAP = {
    'a': ['ā', 'á', 'ǎ', 'à'],
    'e': ['ē', 'é', 'ě', 'è'],
    'i': ['ī', 'í', 'ǐ', 'ì'],
    'o': ['ō', 'ó', 'ǒ', 'ò'],
    'u': ['ū', 'ú', 'ǔ', 'ù'],
    'v': ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
    'ü': ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
    'A': ['Ā', 'Á', 'Ǎ', 'À'],
    'E': ['Ē', 'É', 'Ě', 'È'],
    'I': ['Ī', 'Í', 'Ǐ', 'Ì'],
    'O': ['Ō', 'Ó', 'Ǒ', 'Ò'],
    'U': ['Ū', 'Ú', 'Ǔ', 'Ù'],
    'V': ['Ǖ', 'Ǘ', 'Ǚ', 'Ǜ'],
    'Ü': ['Ǖ', 'Ǘ', 'Ǚ', 'Ǜ']
};

const convertPinyinSyllable = (syllable, toneNum) => {
    if (!syllable) return null;

    let base = '';
    for (const ch of syllable) {
        base += PINYIN_UNACCENT_MAP[ch] || ch;
    }

    if (toneNum === 0 || toneNum === 5) {
        return base.replace(/v/g, 'ü').replace(/V/g, 'Ü');
    }

    if (toneNum < 1 || toneNum > 4) return null;

    let idx = -1;
    let m = base.search(/[aA]/);
    if (m !== -1) {
        idx = m;
    } else {
        m = base.search(/[eE]/);
        if (m !== -1) {
            idx = m;
        } else {
            m = base.search(/[oO][uU]/);
            if (m !== -1) {
                idx = m;
            } else {
                const vowelRegex = /[iIuUvVüÜoO]/g;
                let match;
                while ((match = vowelRegex.exec(base)) !== null) {
                    idx = match.index;
                }
            }
        }
    }

    if (idx === -1) return null;

    const targetChar = base[idx];
    const tonedChar = PINYIN_TONE_MAP[targetChar] ? PINYIN_TONE_MAP[targetChar][toneNum - 1] : targetChar;
    const res = base.slice(0, idx) + tonedChar + base.slice(idx + 1);
    return res.replace(/v/g, 'ü').replace(/V/g, 'Ü');
};

const isPinyinVowel = (ch) => {
    if (!ch) return false;
    const base = PINYIN_UNACCENT_MAP[ch] || ch;
    return /[aeiouüvAEIOUÜV]/.test(base);
};

const isPinyinConsonant = (ch) => {
    if (!ch) return false;
    return /[b-df-hj-np-tv-zB-DF-HJ-NP-TV-Z]/.test(ch) && ch.toLowerCase() !== 'v';
};

const extractLastPinyinSyllable = (textBefore) => {
    if (!textBefore || textBefore.length === 0) return null;

    let endIdx = textBefore.length - 1;
    const lastChar = textBefore[endIdx];
    if (!isPinyinVowel(lastChar) && !isPinyinConsonant(lastChar)) {
        return null;
    }

    let i = endIdx;

    if (i >= 2 && textBefore.slice(i - 1, i + 1).toLowerCase() === 'ng' && isPinyinVowel(textBefore[i - 2])) {
        i -= 2;
    } else if (i >= 1 && textBefore[i].toLowerCase() === 'n' && isPinyinVowel(textBefore[i - 1])) {
        i -= 1;
    } else if (i >= 1 && textBefore[i].toLowerCase() === 'r' && isPinyinVowel(textBefore[i - 1])) {
        i -= 1;
    }

    const vowelEnd = i;
    while (i >= 0 && isPinyinVowel(textBefore[i])) {
        i--;
    }
    const vowelStart = i + 1;

    if (vowelStart > vowelEnd) {
        return null;
    }

    let onsetStart = vowelStart;
    if (i >= 1) {
        const twoChar = textBefore.slice(i - 1, i + 1).toLowerCase();
        if (twoChar === 'zh' || twoChar === 'ch' || twoChar === 'sh') {
            onsetStart = i - 1;
        } else if (isPinyinConsonant(textBefore[i])) {
            onsetStart = i;
        }
    } else if (i === 0 && isPinyinConsonant(textBefore[0])) {
        onsetStart = 0;
    }

    const syllable = textBefore.slice(onsetStart);
    const prefix = textBefore.slice(0, onsetStart);

    return { syllable, prefix };
};

const attachPinyinToneInput = (input) => {
    if (!input) return;

    input.addEventListener('keydown', (e) => {
        let toneNum = null;
        if (['1', '2', '3', '4', '5'].includes(e.key)) {
            toneNum = parseInt(e.key, 10);
        } else if (['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Numpad1', 'Numpad2', 'Numpad3', 'Numpad4', 'Numpad5'].includes(e.code)) {
            const digitMatch = e.code.match(/[1-5]/);
            if (digitMatch) toneNum = parseInt(digitMatch[0], 10);
        }

        if (toneNum === null) return;
        if (e.ctrlKey || e.altKey || e.metaKey) return;

        const cursorPos = input.selectionStart;
        const selEnd = input.selectionEnd;
        const val = input.value;

        const textBefore = val.slice(0, cursorPos);
        const textAfter = val.slice(selEnd);

        const extracted = extractLastPinyinSyllable(textBefore);
        if (!extracted) return;

        const { syllable, prefix } = extracted;
        const converted = convertPinyinSyllable(syllable, toneNum);
        if (!converted) return;

        e.preventDefault();

        const newTextBefore = prefix + converted;
        input.value = newTextBefore + textAfter;

        const newPos = newTextBefore.length;
        input.setSelectionRange(newPos, newPos);

        input.dispatchEvent(new Event('input', { bubbles: true }));
    });
};
window.attachPinyinToneInput = attachPinyinToneInput;
window.convertPinyinSyllable = convertPinyinSyllable;
window.extractLastPinyinSyllable = extractLastPinyinSyllable;

// ==========================================================
// NAVIGATION
// ==========================================================

const SECTION_TITLE_KEYS = {
    biblioteca: 'navLibrary',
    estudio: 'navStudy',
    constructor: 'navBuilder',
    estructuras: 'navStructures',
    exam: 'navExam',
    'pregunta-rapida': 'navQuickOral',
    exportar: 'navExport'
};

const updateMobileTopbarTitle = (sectionName = null) => {
    const titleEl = document.getElementById('mobile-topbar-title');
    if (!titleEl) return;
    const activeSec = sectionName || document.querySelector('.section.active')?.id?.replace('section-', '') || 'biblioteca';
    const key = SECTION_TITLE_KEYS[activeSec] || 'navLibrary';
    titleEl.dataset.i18n = key;
    titleEl.textContent = typeof I18N !== 'undefined' ? I18N.t(key) : activeSec;
};
window.updateMobileTopbarTitle = updateMobileTopbarTitle;

const isQuickOralEnabled = () => Boolean(typeof APP_CONFIG !== 'undefined' && APP_CONFIG.features?.quickOral);

/**
 * Navigates to a section by name.
 * @param {string} sectionName
 */
const navigateTo = (sectionName) => {
    if (sectionName === 'pregunta-rapida' && !isQuickOralEnabled()) {
        sectionName = 'biblioteca';
    }
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(`section-${sectionName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item[data-section]').forEach(n => n.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-section="${sectionName}"]`);
    if (navItem) navItem.classList.add('active');

    updateMobileTopbarTitle(sectionName);

    if (window.AppTTS && typeof window.AppTTS.stop === 'function') {
        window.AppTTS.stop();
    }
    if (window.stopQuickOralTimersAndAudio && sectionName !== 'pregunta-rapida') {
        window.stopQuickOralTimersAndAudio();
    }

    // Close any open filter dropdowns when switching views
    document.querySelectorAll('.filter-dropdown.is-open').forEach(d => {
        d.classList.remove('is-open');
        d.querySelector('.filter-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
    });

    if (sectionName === 'constructor') {
        renderWordBank(currentBankCategories, currentBankLessons, currentBankBooks, currentBankTocfl);
    } else if (sectionName === 'pregunta-rapida') {
        if (typeof renderQuickOralPanel === 'function') renderQuickOralPanel();
    } else if (sectionName === 'estudio') {
        initStudyMode();
    } else if (sectionName === 'exam') {
        if (typeof initExamMode === 'function') initExamMode();
    } else if (sectionName === 'exportar') {
        renderExportGrid();
    } else if (sectionName === 'estructuras') {
        renderStructures();
    }

    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-overlay').classList.remove('open');
};
window.navigateTo = navigateTo;
window.setBankTocflFilter = (tocflList = ['todos']) => {
    const allKey = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.allFilterId) || 'todas';
    const mapped = (Array.isArray(tocflList) ? tocflList : [tocflList])
        .filter(id => id && id !== 'todos')
        .map(id => String(id).startsWith('tocfl:') ? String(id) : `tocfl:${id}`);
    currentBankLessons = mapped.length > 0 ? mapped : [allKey];
    window.currentBankLessons = currentBankLessons;
    const bankLessonChips = document.getElementById('bank-lesson-chips');
    if (bankLessonChips) syncLessonDropdownActiveStates(bankLessonChips, currentBankLessons, allKey);
    updateDropdownTriggerState('bank-lessons', currentBankLessons, allKey);
};

// ==========================================================
// IMPORT / EXPORT JSON
// ==========================================================

const handleExportJSON = () => {
    const today = new Date().toISOString().split('T')[0];
    const data = (typeof window !== 'undefined' && window.AppSRS && typeof window.AppSRS.exportFullBackup === 'function')
        ? window.AppSRS.exportFullBackup()
        : getExportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `formosa-notes-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(typeof I18N !== 'undefined' ? I18N.t('toastBackupExported') : 'Respaldo exportado correctamente', 'success');
};

const handleImportJSON = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
        const rawText = e.target.result;
        if (typeof window !== 'undefined' && window.AppSRS && typeof window.AppSRS.importFullBackup === 'function') {
            const result = window.AppSRS.importFullBackup(rawText);
            if (result.ok) {
                showToast(typeof I18N !== 'undefined' ? I18N.t('toastBackupImported') : 'Respaldo importado correctamente. Recargando...', 'success');
                setTimeout(() => location.reload(), 900);
                return;
            }
        }
        showToast(typeof I18N !== 'undefined' ? I18N.t('toastDataImportInvalid') : 'Archivo JSON inválido: falta la estructura esperada.', 'error');
    };
    reader.onerror = () => showToast(typeof I18N !== 'undefined' ? I18N.t('toastDataImportError') : 'Error al leer el archivo.', 'error');
    reader.readAsText(file);
};

// ==========================================================
// BOOTSTRAP — DOMContentLoaded (Async Lazy Load + Skeletons)
// ==========================================================

document.addEventListener('DOMContentLoaded', async () => {
    // 0. Enforce environment feature flags (hide Conversación outside localhost)
    if (!isQuickOralEnabled()) {
        document.querySelectorAll('.nav-item[data-section="pregunta-rapida"]').forEach(el => el.remove());
        document.getElementById('section-pregunta-rapida')?.remove();
    }

    // 1. Inject dynamic category CSS variables and badge rules from APP_CONFIG
    if (typeof injectDynamicCategoryStyles === 'function') {
        injectDynamicCategoryStyles();
    }

    // 2. Build dynamic filters and inputs from APP_CONFIG
    renderConfigurableFiltersAndInputs();

    // 3. Initialize Gemini API Key from localStorage if available
    setGeminiApiKey(localStorage.getItem(GEMINI_API_KEY_STORAGE));
    window.setGeminiApiKey = setGeminiApiKey;

    // 4. Sidebar navigation
    document.querySelectorAll('.nav-item[data-section]').forEach(item => {
        item.addEventListener('click', () => navigateTo(item.dataset.section));
    });

    // 5. Collapsible sidebar
    const sidebarCollapseBtn = document.getElementById('sidebar-collapse-btn');
    const brandIcon = document.querySelector('.sidebar-brand .brand-icon');

    const updateSidebarTooltip = (isCollapsed) => {
        if (sidebarCollapseBtn) {
            const label = typeof I18N !== 'undefined'
                ? I18N.t(isCollapsed ? 'expandMenu' : 'collapseMenu')
                : (isCollapsed ? 'Expandir menú' : 'Colapsar menú');
            sidebarCollapseBtn.setAttribute('data-tooltip', label);
            sidebarCollapseBtn.setAttribute('title', label);
            sidebarCollapseBtn.setAttribute('aria-label', label);
        }
    };

    const isSidebarCollapsed = localStorage.getItem('appchino_sidebar_collapsed') === 'true';
    if (isSidebarCollapsed && window.innerWidth > 768) {
        document.body.classList.add('sidebar-collapsed');
        updateSidebarTooltip(true);
    } else {
        updateSidebarTooltip(false);
    }

    if (sidebarCollapseBtn) {
        sidebarCollapseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const collapsed = document.body.classList.toggle('sidebar-collapsed');
            localStorage.setItem('appchino_sidebar_collapsed', collapsed ? 'true' : 'false');
            updateSidebarTooltip(collapsed);
        });
    }

    if (brandIcon) {
        brandIcon.addEventListener('click', () => {
            if (document.body.classList.contains('sidebar-collapsed')) {
                document.body.classList.remove('sidebar-collapsed');
                localStorage.setItem('appchino_sidebar_collapsed', 'false');
                updateSidebarTooltip(false);
            }
        });
    }

    // 6. Mobile sidebar
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
        document.getElementById('sidebar-overlay').classList.toggle('open');
    });
    document.getElementById('sidebar-overlay').addEventListener('click', () => {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebar-overlay').classList.remove('open');
    });

    // 7. Filter dropdowns popover controller
    initFilterDropdowns();

    // Helper for multi-select dropdown filters
    const toggleMultiFilter = (currentList, clickedVal, allKey) => {
        if (clickedVal === allKey) return [allKey];
        let next = currentList.filter(v => v !== allKey);
        if (next.includes(clickedVal)) {
            next = next.filter(v => v !== clickedVal);
        } else {
            next.push(clickedVal);
        }
        return next.length === 0 ? [allKey] : next;
    };

    // 8. Library Search
    document.getElementById('search-input')?.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderGrid();
    });

    // 9. Library unified TOCFL -> Book -> Lesson filter dropdown (multi-select)
    const libraryLessonChips = document.getElementById('library-lesson-chips');
    if (libraryLessonChips) {
        libraryLessonChips.addEventListener('click', (e) => {
            const allKey = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.allFilterId) || 'todas';
            const next = toggleLessonOrBookFilter(currentLessonFilter, e.target, allKey);
            if (!next) return;
            currentLessonFilter = next;
            syncLessonDropdownActiveStates(libraryLessonChips, currentLessonFilter, allKey);
            updateDropdownTriggerState('library-lessons', currentLessonFilter, allKey);
            renderGrid();
        });
    }

    // 9b. Structures unified TOCFL -> Book -> Lesson filter dropdown (multi-select)
    const structLessonChips = document.getElementById('structures-lesson-chips');
    if (structLessonChips) {
        structLessonChips.addEventListener('click', (e) => {
            const allKey = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.allFilterId) || 'todas';
            const next = toggleLessonOrBookFilter(currentStructLessonFilter, e.target, allKey);
            if (!next) return;
            currentStructLessonFilter = next;
            syncLessonDropdownActiveStates(structLessonChips, currentStructLessonFilter, allKey);
            updateDropdownTriggerState('structures-lessons', currentStructLessonFilter, allKey);
            renderStructures();
        });
    }

    // 9c. Structures search input
    const structSearchInput = document.getElementById('structures-search-input');
    if (structSearchInput) {
        structSearchInput.addEventListener('input', (e) => {
            currentStructSearch = e.target.value;
            renderStructures();
        });
    }

    // 10. Library category filter dropdown (multi-select)
    const libraryCatChips = document.getElementById('filter-chips');
    if (libraryCatChips) {
        libraryCatChips.addEventListener('click', (e) => {
            const opt = e.target.closest('.dropdown-option');
            if (!opt) return;
            const catVal = opt.dataset.filter || 'todos';
            currentCategoriesFilter = toggleMultiFilter(currentCategoriesFilter, catVal, 'todos');

            libraryCatChips.querySelectorAll('.dropdown-option').forEach(o => {
                o.classList.toggle('active', currentCategoriesFilter.includes(o.dataset.filter));
            });
            updateDropdownTriggerState('library-categories', currentCategoriesFilter, 'todos');
            renderGrid();
        });
    }

    // 10b. Clear library filters button
    document.getElementById('btn-clear-library-filters')?.addEventListener('click', () => {
        const allKey = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.allFilterId) || 'todas';
        const allTocflKey = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.tocfl?.allFilterId) || 'todos';
        currentSearch = '';
        currentBookFilter = ['todos'];
        currentLessonFilter = [allKey];
        currentTocflFilter = [allTocflKey];
        currentCategoriesFilter = ['todos'];

        const searchEl = document.getElementById('search-input');
        if (searchEl) searchEl.value = '';
        syncLessonDropdownActiveStates(libraryLessonChips, currentLessonFilter, allKey);
        document.querySelectorAll('#filter-chips .dropdown-option').forEach(o => {
            o.classList.toggle('active', o.dataset.filter === 'todos');
        });
        updateDropdownTriggerState('library-lessons', currentLessonFilter, allKey);
        updateDropdownTriggerState('library-categories', currentCategoriesFilter, 'todos');
        renderGrid();
    });

    // 11. Builder bank unified TOCFL -> Book -> Lesson & category filter dropdowns (multi-select)
    const bankLessonChips = document.getElementById('bank-lesson-chips');
    if (bankLessonChips) {
        bankLessonChips.addEventListener('click', (e) => {
            const allKey = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.allFilterId) || 'todas';
            const next = toggleLessonOrBookFilter(currentBankLessons, e.target, allKey);
            if (!next) return;
            currentBankLessons = next;
            window.currentBankLessons = currentBankLessons;
            syncLessonDropdownActiveStates(bankLessonChips, currentBankLessons, allKey);
            updateDropdownTriggerState('bank-lessons', currentBankLessons, allKey);
            renderWordBank(currentBankCategories, currentBankLessons, currentBankBooks, currentBankTocfl);
        });
    }

    const bankCatChips = document.getElementById('bank-filter-chips');
    if (bankCatChips) {
        bankCatChips.addEventListener('click', (e) => {
            const opt = e.target.closest('.dropdown-option');
            if (!opt) return;
            const catVal = opt.dataset.filter || 'todos';
            currentBankCategories = toggleMultiFilter(currentBankCategories, catVal, 'todos');
            window.currentBankCategories = currentBankCategories;

            bankCatChips.querySelectorAll('.dropdown-option').forEach(o => {
                o.classList.toggle('active', currentBankCategories.includes(o.dataset.filter));
            });
            updateDropdownTriggerState('bank-categories', currentBankCategories, 'todos');
            renderWordBank(currentBankCategories, currentBankLessons, currentBankBooks, currentBankTocfl);
        });
    }

    // 11b. Print / Export unified TOCFL -> Book -> Lesson filter dropdown (multi-select)
    const printLessonChips = document.getElementById('print-lesson-chips');
    if (printLessonChips) {
        printLessonChips.addEventListener('click', (e) => {
            const allKey = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.allFilterId) || 'todas';
            const next = toggleLessonOrBookFilter(currentPrintLessons, e.target, allKey);
            if (!next) return;
            currentPrintLessons = next;
            syncLessonDropdownActiveStates(printLessonChips, currentPrintLessons, allKey);
            updateDropdownTriggerState('print-lessons', currentPrintLessons, allKey);
            renderExportGrid();
        });
    }

    // ==========================================================
    // NESTED HOVERS LOGIC (O(1) getWordById)
    // ==========================================================
    let hoverTimeout;
    let currentPopovers = [];

    const closePopoversFrom = (index) => {
        while (currentPopovers.length > index) {
            const pop = currentPopovers.pop();
            pop.remove();
        }
    };

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('.radical-ref') || e.target.closest('.radical-popover')) {
            clearTimeout(hoverTimeout);
        }

        const refEl = e.target.closest('.radical-ref');
        if (refEl) {
            const refId = refEl.dataset.refId;
            const popoverLevel = parseInt(refEl.dataset.level || '0', 10);
            
            if (currentPopovers[popoverLevel] && currentPopovers[popoverLevel].dataset.refId === refId) {
                return;
            }
            
            closePopoversFrom(popoverLevel);
            
            const lookup = (id) => (typeof getWordById === 'function' ? getWordById(id) : getAllWords().find(w => w.id === id));
            const getMeaning = (w) => (window.I18N && window.I18N.getWordMeaning) ? window.I18N.getWordMeaning(w) : (w.espanol || '');
            const getNotes = (w) => (window.I18N && window.I18N.getWordNotes) ? window.I18N.getWordNotes(w) : (w.notas || '');

            const word = lookup(refId);
            if (!word) return;

            const popover = document.createElement('div');
            popover.className = 'radical-popover';
            popover.dataset.refId = refId;
            
            let clfDisplay = '';
            if (word.clasificador) {
                const clf = lookup(word.clasificador);
                clfDisplay = clf
                    ? `<span class="radical-ref" data-ref-id="${clf.id}" data-level="${popoverLevel + 1}">${clf.tradicional} (${clf.pinyin})</span>`
                    : word.clasificador;
            }
            
            let radHtml = '';
            if (word.radicales) {
                if (Array.isArray(word.radicales)) {
                    radHtml = word.radicales.map(rad => {
                        if (rad.type === 'text') return rad.value;
                        if (rad.type === 'ref') {
                            const refWord = lookup(rad.id);
                            return refWord ? `<span class="radical-ref" data-ref-id="${rad.id}" data-level="${popoverLevel + 1}">${refWord.tradicional} (${getMeaning(refWord)})</span>` : '';
                        }
                        return '';
                    }).filter(Boolean).join(' + ');
                } else {
                    radHtml = word.radicales;
                }
            }

            const popoverCatColor = CATEGORY_COLORS[word.categoria] || 'var(--accent)';
            const wordNotes = getNotes(word);

            popover.innerHTML = `
                <div class="card-back" style="padding: 1.25rem; min-width: 220px;">
                    <div class="card-body" style="margin: auto 0; text-align: center;">
                        <div class="spanish-meaning" style="margin-bottom: 0.5rem;">${getMeaning(word)}</div>
                        <div class="chinese-char" style="font-size: 2.2rem; line-height: 1.1; margin-bottom: 0.5rem; color: ${popoverCatColor};">${word.tradicional}</div>
                        <div class="card-pronunciation-block" style="margin-bottom: 0.5rem;">
                            <div class="pinyin-label">${word.pinyin}</div>
                            ${word.zhuyin ? `<div class="zhuyin-label">${word.zhuyin}</div>` : ''}
                        </div>
                        ${(clfDisplay || radHtml) ? `
                        <div class="card-components-block" style="font-size: 0.8rem; border-top: 1px dashed var(--border-color); padding-top: 0.4rem;">
                            ${clfDisplay ? `<div class="card-clf-val">${clfDisplay}</div>` : ''}
                            ${radHtml ? `<div class="card-rad-val">${radHtml}</div>` : ''}
                        </div>
                        ` : ''}
                    </div>
                    ${wordNotes ? `
                    <div class="card-notes-block" style="margin-top: 0.5rem;">
                        ${wordNotes}
                    </div>
                    ` : ''}
                </div>
            `;
            
            document.body.appendChild(popover);
            currentPopovers.push(popover);
            
            const rect = refEl.getBoundingClientRect();
            let left = rect.right + 10;
            let top = rect.top;
            
            if (left + 260 > window.innerWidth) {
                left = rect.left - 260 - 10;
            }
            if (top + popover.offsetHeight > window.innerHeight) {
                top = window.innerHeight - popover.offsetHeight - 10;
            }
            
            popover.style.left = left + 'px';
            popover.style.top = top + 'px';
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('.radical-ref') || e.target.closest('.radical-popover')) {
            hoverTimeout = setTimeout(() => closePopoversFrom(0), 300);
        }
    });

    // --- Export controls (compatible with Lazy Rendering) ---
    document.getElementById('print-search-input').addEventListener('input', (e) => {
        currentPrintSearch = e.target.value;
        renderExportGrid();
    });

    const printPinyinToggle = document.getElementById('print-toggle-pinyin');
    if (printPinyinToggle) {
        printPinyinToggle.addEventListener('change', (e) => {
            document.body.classList.toggle('hide-pinyin-print', !e.target.checked);
        });
    }

    const printZhuyinToggle = document.getElementById('print-toggle-zhuyin');
    if (printZhuyinToggle) {
        printZhuyinToggle.addEventListener('change', (e) => {
            document.body.classList.toggle('hide-zhuyin-print', !e.target.checked);
        });
    }

    const printCategoriaToggle = document.getElementById('print-toggle-categoria');
    if (printCategoriaToggle) {
        printCategoriaToggle.addEventListener('change', (e) => {
            document.body.classList.toggle('hide-categoria-print', !e.target.checked);
        });
    }

    document.getElementById('btn-select-all').addEventListener('click', () => {
        const filteredWords = getFilteredExportWords();
        filteredWords.forEach(w => selectedExportIds.add(w.id));
        document.querySelectorAll('#export-grid input[type="checkbox"]').forEach(cb => cb.checked = true);
        updateExportCount();
    });

    document.getElementById('btn-deselect-all').addEventListener('click', () => {
        selectedExportIds.clear();
        document.querySelectorAll('#export-grid input[type="checkbox"]').forEach(cb => cb.checked = false);
        updateExportCount();
    });

    document.getElementById('btn-export-pdf').addEventListener('click', exportPDF);

    // --- JSON backup import/export ---
    document.getElementById('btn-export-json')?.addEventListener('click', handleExportJSON);
    document.getElementById('btn-import-json')?.addEventListener('click', () => {
        document.getElementById('json-file-input')?.click();
    });
    document.getElementById('json-file-input')?.addEventListener('change', (e) => {
        if (e.target.files.length > 0) handleImportJSON(e.target.files[0]);
    });

    document.getElementById('btn-export-backup')?.addEventListener('click', handleExportJSON);
    document.getElementById('btn-import-backup')?.addEventListener('click', () => {
        document.getElementById('backup-file-input')?.click();
    });
    document.getElementById('backup-file-input')?.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleImportJSON(e.target.files[0]);
            e.target.value = '';
        }
    });

    // --- Settings initialization ---
    initSettings();

    // --- Show Skeleton Placeholders and Lazy Load active language JSON packs + core data ---
    if (typeof showLanguageSkeletonState === 'function') {
        showLanguageSkeletonState();
    }

    if (typeof I18N !== 'undefined' && typeof I18N.ensureLanguageDataLoaded === 'function') {
        try {
            await I18N.ensureLanguageDataLoaded();
        } catch (err) {
            console.error("Failed to lazy-load initial language pack:", err);
        }
    }

    // --- Apply active language translations to DOM once JSON bundles are ready ---
    if (typeof I18N !== 'undefined') {
        I18N.updateCategoryLabels();
        I18N.applyI18nToDOM();
    }

    if (typeof invalidateStorageCache === 'function') {
        invalidateStorageCache();
    }

    // Hydrate DB & sync any custom L10+ lessons into APP_CONFIG before rendering dropdowns
    loadDB();
    renderConfigurableFiltersAndInputs();

    // --- Initialize views after language pack is hydrated ---
    refreshAll();
    initBuilder();
});

/**
 * Initializes settings dialog and font preferences.
 */
const initSettings = () => {
    const defaultFont = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.fonts?.default) || 'kaiti';
    const savedFont = localStorage.getItem(CHINESE_FONT_STORAGE_KEY) || defaultFont;
    applyChineseFont(savedFont);

    const settingsDialog = document.getElementById('settings-dialog');
    const openSettingsBtn = document.getElementById('btn-open-settings');
    const closeSettingsBtn = document.getElementById('settings-dialog-close');
    const cancelSettingsBtn = document.getElementById('settings-dialog-cancel');
    const saveSettingsBtn = document.getElementById('settings-dialog-save');
    const geminiKeyInput = document.getElementById('settings-gemini-key');
    const toggleGeminiKeyBtn = document.getElementById('btn-toggle-gemini-key');

    let pendingTtsAccent = 'zh-TW';
    let pendingTtsGender = 'female';

    const syncTtsSettingsUI = () => {
        document.querySelectorAll('.tts-accent-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.ttsAccent === pendingTtsAccent);
        });
        document.querySelectorAll('.tts-gender-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.ttsGender === pendingTtsGender);
        });
    };

    document.querySelectorAll('.tts-accent-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            pendingTtsAccent = btn.dataset.ttsAccent === 'zh-CN' ? 'zh-CN' : 'zh-TW';
            syncTtsSettingsUI();
        });
    });

    document.querySelectorAll('.tts-gender-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            pendingTtsGender = btn.dataset.ttsGender === 'male' ? 'male' : 'female';
            syncTtsSettingsUI();
        });
    });

    // Language pills inside settings dialog
    document.querySelectorAll('.lang-choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const chosenLang = btn.dataset.lang;
            if (chosenLang && typeof I18N !== 'undefined') {
                I18N.setLanguage(chosenLang);
            }
        });
    });

    if (!settingsDialog) return;

    if (openSettingsBtn) {
        openSettingsBtn.addEventListener('click', () => {
            const currentFont = localStorage.getItem(CHINESE_FONT_STORAGE_KEY) || defaultFont;
            applyChineseFont(currentFont);

            if (geminiKeyInput && typeof getGeminiApiKey === 'function') {
                geminiKeyInput.value = getGeminiApiKey() || '';
            }

            if (typeof I18N !== 'undefined') {
                const curLang = I18N.getLanguage();
                document.querySelectorAll('.lang-choice-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.lang === curLang);
                });
            }

            if (window.AppTTS && typeof window.AppTTS.getPrefs === 'function') {
                const ttsPrefs = window.AppTTS.getPrefs();
                pendingTtsAccent = ttsPrefs.accent || 'zh-TW';
                pendingTtsGender = ttsPrefs.gender || 'female';
                syncTtsSettingsUI();
            }

            settingsDialog.showModal();
        });
    }

    const closeDialog = () => {
        const currentSavedFont = localStorage.getItem(CHINESE_FONT_STORAGE_KEY) || defaultFont;
        applyChineseFont(currentSavedFont);
        settingsDialog.close();
    };

    if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', closeDialog);
    if (cancelSettingsBtn) cancelSettingsBtn.addEventListener('click', closeDialog);

    document.querySelectorAll('.settings-font-card').forEach(card => {
        card.addEventListener('click', () => {
            const fontKey = card.dataset.font;
            if (fontKey) {
                applyChineseFont(fontKey);
            }
        });
    });

    if (toggleGeminiKeyBtn && geminiKeyInput) {
        toggleGeminiKeyBtn.addEventListener('click', () => {
            geminiKeyInput.type = geminiKeyInput.type === 'password' ? 'text' : 'password';
        });
    }

    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', () => {
            const selectedRadio = document.querySelector('input[name="chinese-font-choice"]:checked');
            const fontKey = selectedRadio ? selectedRadio.value : defaultFont;
            applyChineseFont(fontKey);

            if (geminiKeyInput && typeof setGeminiApiKey === 'function') {
                const newKey = geminiKeyInput.value.trim();
                setGeminiApiKey(newKey);
            }

            if (window.AppTTS && typeof window.AppTTS.savePrefs === 'function') {
                window.AppTTS.savePrefs({
                    accent: pendingTtsAccent,
                    gender: pendingTtsGender
                });
            }

            showToast(typeof I18N !== 'undefined' ? I18N.t('toastSettingsSaved') : 'Configuración guardada correctamente', 'success');
            settingsDialog.close();
        });
    }
};
