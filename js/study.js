/**
 * =====================================================
 * AppChino — study.js
 * Redesigned Study Mode:
 * Three distinct modalities:
 * 1. "caracteres": Study seeing characters (front: Hanzi [+cat]; back: meaning, pinyin, zhuyin [+cat, notes, rads])
 * 2. "pronunciacion": Study seeing pronunciation (front: Pinyin & Zhuyin [+cat]; back: meaning & Hanzi [+cat, notes, rads])
 * 3. "definicion": Study seeing definition (front: meaning [+cat]; back: Hanzi, Pinyin & Zhuyin [+cat, notes, rads])
 * =====================================================
 */

const STUDY_MODE_STORAGE_KEY = 'appchino_study_mode_v2';
const STUDY_SHOW_CAT_KEY = 'appchino_study_show_cat_v2';
const STUDY_SHOW_NOTES_KEY = 'appchino_study_show_notes_v2';
const STUDY_SHOW_RADS_KEY = 'appchino_study_show_rads_v2';
const STUDY_LESSON_FILTER_KEY = 'appchino_study_lesson_filters_v2';
const STUDY_TOCFL_FILTER_KEY = 'appchino_study_tocfl_filters_v1';
const STUDY_BOOK_FILTER_KEY = 'appchino_study_book_filters_v1';
const STUDY_PROGRESS_STORAGE_KEY = 'appchino_study_progress_v1';
const STUDY_UNMASTERED_FILTER_KEY = 'appchino_study_only_unmastered_v1';

let studyDeck = [];
let studyIndex = 0;
let lastStudyProgressPct = 0;
let currentStudyBooks = ['todos'];
let currentStudyLessons = ['todas'];
let currentStudyTocfl = ['todos'];
let studyOnlyUnmastered = false; // Acts as "Pendientes (SRS Due)" filter
let studyProgress = {}; // Legacy fallback if AppSRS is unavailable

const getActiveStudySkill = () => (currentStudyMode === 'escucha' ? 'listening' : 'production');

// Backward compatibility properties
Object.defineProperty(window, 'currentStudyFilter', {
    get: () => 'todos',
    set: () => {}
});
Object.defineProperty(window, 'currentStudyLessonFilter', {
    get: () => currentStudyLessons[0] || 'todas',
    set: (val) => { currentStudyLessons = val ? [val] : ['todas']; }
});

// Modes: 'caracteres' | 'pronunciacion' | 'definicion'
let currentStudyMode = 'caracteres';
let studyShowCategory = true;
let studyShowNotes = true;
let studyShowRadicals = true;

/**
 * Loads card study status map from localStorage.
 */
const loadStudyProgress = () => {
    try {
        const raw = localStorage.getItem(STUDY_PROGRESS_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                studyProgress = parsed;
            }
        }
    } catch (e) {
        console.warn("No se pudo cargar el progreso de estudio:", e);
    }
};

/**
 * Saves card study status map to localStorage.
 */
const saveStudyProgress = () => {
    try {
        localStorage.setItem(STUDY_PROGRESS_STORAGE_KEY, JSON.stringify(studyProgress));
    } catch (e) {
        console.warn("No se pudo guardar el progreso de estudio:", e);
    }
};

/**
 * Returns the study status of a word ('known' | 'unknown' | null).
 * @param {string} wordId
 * @returns {'known'|'unknown'|null}
 */
const getCardStudyStatus = (wordId) => {
    if (!wordId) return null;
    const val = studyProgress[wordId];
    return (val === 'known' || val === 'unknown') ? val : null;
};

/**
 * Returns all words matching the currently selected lessons.
 */
const getLessonFilteredStudyWords = () => {
    let words = getAllWords();
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesBookFilter === 'function') {
        words = words.filter(w => APP_CONFIG.matchesBookFilter(w, currentStudyBooks));
    }
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesLessonFilter === 'function') {
        words = words.filter(w => APP_CONFIG.matchesLessonFilter(w, currentStudyLessons));
    }
    if (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesTocflFilter === 'function') {
        words = words.filter(w => APP_CONFIG.matchesTocflFilter(w, currentStudyTocfl));
    }
    return words;
};

/**
 * Computes known/unknown counts within the active lesson filter.
 */
const getStudyProgressCounts = () => {
    const words = getLessonFilteredStudyWords();
    if (typeof window !== 'undefined' && window.AppSRS) {
        return window.AppSRS.getDeckCounts(words, getActiveStudySkill());
    }
    let known = 0;
    let unknown = 0;
    words.forEach(w => {
        const st = getCardStudyStatus(w.id);
        if (st === 'known') known++;
        else if (st === 'unknown') unknown++;
    });
    return { due: words.length - known, again: unknown, hesitated: 0, mastered: known, learning: unknown, newCount: 0, total: words.length };
};

/**
 * Loads preferences from localStorage.
 */
const loadStudyPreferences = () => {
    try {
        const savedMode = localStorage.getItem(STUDY_MODE_STORAGE_KEY);
        if (['caracteres', 'pronunciacion', 'definicion', 'escucha'].includes(savedMode)) {
            currentStudyMode = savedMode;
        } else if (savedMode === 'oido') {
            currentStudyMode = 'escucha';
        }

        const savedCat = localStorage.getItem(STUDY_SHOW_CAT_KEY);
        if (savedCat !== null) {
            studyShowCategory = savedCat === 'true';
        }

        const savedNotes = localStorage.getItem(STUDY_SHOW_NOTES_KEY);
        if (savedNotes !== null) {
            studyShowNotes = savedNotes === 'true';
        }

        const savedRads = localStorage.getItem(STUDY_SHOW_RADS_KEY);
        if (savedRads !== null) {
            studyShowRadicals = savedRads === 'true';
        }

        const savedLessons = localStorage.getItem(STUDY_LESSON_FILTER_KEY) || localStorage.getItem('appchino_study_lesson_filter_v1');
        if (savedLessons) {
            try {
                const parsed = JSON.parse(savedLessons);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    currentStudyLessons = parsed;
                } else if (typeof parsed === 'string' && parsed) {
                    currentStudyLessons = [parsed];
                }
            } catch {
                currentStudyLessons = [savedLessons];
            }
        }

        const savedBooks = localStorage.getItem(STUDY_BOOK_FILTER_KEY);
        if (savedBooks) {
            try {
                const parsedB = JSON.parse(savedBooks);
                if (Array.isArray(parsedB) && parsedB.length > 0) {
                    currentStudyBooks = parsedB;
                }
            } catch {
                currentStudyBooks = ['todos'];
            }
        }

        const savedTocfl = localStorage.getItem(STUDY_TOCFL_FILTER_KEY);
        if (savedTocfl) {
            try {
                const parsedT = JSON.parse(savedTocfl);
                if (Array.isArray(parsedT) && parsedT.length > 0 && !parsedT.includes('todos')) {
                    const migrated = parsedT.map(id => String(id).startsWith('tocfl:') ? String(id) : `tocfl:${id}`);
                    const baseLessons = currentStudyLessons.filter(l => l !== 'todas');
                    currentStudyLessons = Array.from(new Set([...baseLessons, ...migrated]));
                }
            } catch (_) {}
            currentStudyTocfl = ['todos'];
            localStorage.removeItem(STUDY_TOCFL_FILTER_KEY);
        }

        const savedUnmastered = localStorage.getItem(STUDY_UNMASTERED_FILTER_KEY);
        if (savedUnmastered !== null) {
            studyOnlyUnmastered = savedUnmastered === 'true';
        }

        loadStudyProgress();
    } catch (e) {
        console.warn("No se pudieron cargar las preferencias de estudio:", e);
    }
};

/**
 * Saves preferences to localStorage.
 */
const saveStudyPreferences = () => {
    try {
        localStorage.setItem(STUDY_MODE_STORAGE_KEY, currentStudyMode);
        localStorage.setItem(STUDY_SHOW_CAT_KEY, String(studyShowCategory));
        localStorage.setItem(STUDY_SHOW_NOTES_KEY, String(studyShowNotes));
        localStorage.setItem(STUDY_SHOW_RADS_KEY, String(studyShowRadicals));
        localStorage.setItem(STUDY_BOOK_FILTER_KEY, JSON.stringify(currentStudyBooks));
        localStorage.setItem(STUDY_LESSON_FILTER_KEY, JSON.stringify(currentStudyLessons));
        localStorage.setItem(STUDY_TOCFL_FILTER_KEY, JSON.stringify(currentStudyTocfl));
        localStorage.setItem(STUDY_UNMASTERED_FILTER_KEY, String(studyOnlyUnmastered));
    } catch (e) {
        console.warn("No se pudieron guardar las preferencias de estudio:", e);
    }
};

/**
 * Initializes the study deck with filtered and shuffled words.
 * @param {string|Array<string>} [lessonsArg] - Lesson filter(s)
 */
const initStudyMode = (lessonsArg, legacyLessonsArg) => {
    loadStudyPreferences();
    const resolvedLessons = legacyLessonsArg !== undefined ? legacyLessonsArg : lessonsArg;
    if (resolvedLessons !== undefined) {
        currentStudyLessons = Array.isArray(resolvedLessons) ? [...resolvedLessons] : [resolvedLessons];
    }
    if (!currentStudyLessons || currentStudyLessons.length === 0) currentStudyLessons = ['todas'];
    saveStudyPreferences();

    let words = getLessonFilteredStudyWords();
    const skill = getActiveStudySkill();

    // Filter by SRS Due ("Pendientes") when active
    if (studyOnlyUnmastered) {
        if (typeof window !== 'undefined' && window.AppSRS) {
            words = words.filter(w => window.AppSRS.isCardDue(w.id, skill));
        } else {
            words = words.filter(w => getCardStudyStatus(w.id) !== 'known');
        }
    }

    // Shuffle first for variety, then prioritize SRS overdue/learning cards if Due filter is active
    studyDeck = [...words];
    for (let i = studyDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [studyDeck[i], studyDeck[j]] = [studyDeck[j], studyDeck[i]];
    }
    if (studyOnlyUnmastered && typeof window !== 'undefined' && window.AppSRS) {
        studyDeck = window.AppSRS.sortWordsByDuePriority(studyDeck, skill);
    }

    studyIndex = 0;
    updateStudyToolbarUI();
    renderStudyCard({ autoPlay: false });
};

/**
 * Switches the study modality ('caracteres' | 'pronunciacion' | 'definicion').
 * @param {string} mode
 */
const setStudyMode = (mode) => {
    if (['caracteres', 'pronunciacion', 'definicion', 'escucha'].includes(mode)) {
        currentStudyMode = mode;
        saveStudyPreferences();
        initStudyMode(currentStudyLessons);
    }
};

/**
 * Updates UI active states on the top toolbar without full re-render.
 */
const updateStudyToolbarUI = () => {
    document.querySelectorAll('.study-mode-tab').forEach(tab => {
        const isActive = tab.dataset.studyMode === currentStudyMode;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
    });

    const toggleCat = document.getElementById('study-toggle-categoria');
    if (toggleCat) toggleCat.checked = studyShowCategory;

    const toggleNotes = document.getElementById('study-toggle-notas');
    if (toggleNotes) toggleNotes.checked = studyShowNotes;

    const toggleRads = document.getElementById('study-toggle-radicales');
    if (toggleRads) toggleRads.checked = studyShowRadicals;

    const toggleAutoPlay = document.getElementById('study-toggle-autoplay');
    if (toggleAutoPlay && window.AppTTS && typeof window.AppTTS.getPrefs === 'function') {
        toggleAutoPlay.checked = Boolean(window.AppTTS.getPrefs().autoPlayStudy);
    }

    const studyLessonMenu = document.getElementById('study-lesson-filters');
    if (studyLessonMenu && typeof window.syncLessonDropdownActiveStates === 'function') {
        window.syncLessonDropdownActiveStates(studyLessonMenu, currentStudyLessons, 'todas');
    } else {
        document.querySelectorAll('#study-lesson-filters .dropdown-option, #study-lesson-filters .chip').forEach(opt => {
            const lessonVal = opt.dataset.lessonFilter;
            opt.classList.toggle('active', currentStudyLessons.includes(lessonVal));
        });
    }

    if (typeof window.updateDropdownTriggerState === 'function') {
        window.updateDropdownTriggerState('study-lessons', currentStudyLessons, 'todas');
    }

    const unmasteredPill = document.getElementById('study-unmastered-pill');
    if (unmasteredPill) {
        unmasteredPill.classList.toggle('active', studyOnlyUnmastered);
        unmasteredPill.setAttribute('aria-pressed', String(studyOnlyUnmastered));
    }
};

/**
 * Updates the 3-icon SRS tracker summary in place.
 */
const updateStudyMarkButtonsUI = () => {
    const counts = getStudyProgressCounts();
    const againEl = document.getElementById('study-again-count');
    if (againEl) againEl.textContent = String(counts.again || 0);
    const hesitatedEl = document.getElementById('study-hesitated-count');
    if (hesitatedEl) hesitatedEl.textContent = String(counts.hesitated || 0);
    const masteredEl = document.getElementById('study-mastered-count');
    if (masteredEl) masteredEl.textContent = String(counts.mastered || 0);
};

/**
 * Records an SRS rating ('again' | 'hesitated' | 'mastered') for the current card
 * and advances smoothly to the next card.
 * @param {'again'|'hesitated'|'mastered'} rating
 */
const rateCurrentStudyCard = (rating) => {
    if (!studyDeck.length || !studyDeck[studyIndex]) return;
    const word = studyDeck[studyIndex];
    const skill = getActiveStudySkill();

    if (typeof window !== 'undefined' && window.AppSRS) {
        window.AppSRS.recordReview(word.id, skill, rating);
    } else {
        studyProgress[word.id] = rating === 'again' ? 'unknown' : 'known';
        saveStudyProgress();
    }

    // Visual pulse on pressed button
    const btnMap = {
        again: 'study-rate-again',
        hesitated: 'study-rate-hesitated',
        mastered: 'study-rate-mastered'
    };
    const pressedBtn = document.getElementById(btnMap[rating]);
    if (pressedBtn) pressedBtn.classList.add('is-just-rated');

    updateStudyMarkButtonsUI();

    setTimeout(() => {
        if (window.AppTTS) window.AppTTS.stop();

        if (studyOnlyUnmastered) {
            if (rating === 'again') {
                // Re-queue current card a few positions ahead for immediate reinforcement
                const [cur] = studyDeck.splice(studyIndex, 1);
                const reinsertPos = Math.min(studyDeck.length, studyIndex + 3);
                studyDeck.splice(reinsertPos, 0, cur);
                if (studyIndex >= studyDeck.length) studyIndex = 0;
            } else {
                // Card is no longer due today — remove from current Due queue
                studyDeck.splice(studyIndex, 1);
                if (studyIndex >= studyDeck.length) studyIndex = 0;
            }
        } else {
            if (rating === 'again' && studyDeck.length > 2) {
                const reinsertPos = Math.min(studyDeck.length, studyIndex + 4);
                studyDeck.splice(reinsertPos, 0, word);
            }
            studyIndex = (studyIndex + 1) % studyDeck.length;
        }

        renderStudyCard();
    }, 150);
};

/**
 * Helper to build radicals HTML display using O(1) getWordById.
 */
const getRadicalsHtml = (word) => {
    if (!word || !word.radicales) return '';
    const lookup = (id) => (typeof getWordById === 'function' ? getWordById(id) : getAllWords().find(w => w.id === id));
    const getMeaning = (w) => (window.I18N && window.I18N.getWordMeaning) ? window.I18N.getWordMeaning(w) : (w.espanol || '');

    if (Array.isArray(word.radicales)) {
        return word.radicales.map(rad => {
            if (rad.type === 'text') return rad.value;
            if (rad.type === 'ref') {
                const refWord = lookup(rad.id);
                return refWord ? `<span class="radical-ref" data-ref-id="${rad.id}" data-level="0">${refWord.tradicional} (${getMeaning(refWord)})</span>` : '';
            }
            return '';
        }).filter(Boolean).join(' + ');
    }
    return String(word.radicales);
};

/**
 * Helper to build classifier HTML display using O(1) getWordById.
 */
const getClassifierHtml = (word) => {
    if (!word || !word.clasificador) return '';
    const clf = (typeof getWordById === 'function')
        ? getWordById(word.clasificador)
        : getAllWords().find(w => w.id === word.clasificador);
    if (clf) {
        return `<span class="radical-ref" data-ref-id="${clf.id}" data-level="0">${clf.tradicional} (${clf.pinyin})</span>`;
    }
    return word.clasificador;
};

/**
 * Estimates visual character length so ASCII spaces/slashes/punctuation do not shrink CJK words.
 * @param {string} text
 * @returns {number}
 */
const getEffectiveCharLen = (text) => {
    let units = 0;
    for (const ch of String(text || '')) {
        units += /[\s/()\-·.,?!]/.test(ch) ? 0.45 : 1;
    }
    return Math.ceil(units);
};

/**
 * Renders the front and back faces based on current study mode.
 */
const buildCardFacesHtml = (word) => {
    const charLen = getEffectiveCharLen(word.tradicional);
    const lenClass = charLen <= 1 ? 'len-1' : charLen === 2 ? 'len-2' : charLen === 3 ? 'len-3' : charLen === 4 ? 'len-4' : charLen === 5 ? 'len-5' : charLen === 6 ? 'len-6' : 'len-long';
    const pinyinLenClass = (word.pinyin || '').length > 16 ? 'pinyin-long' : '';

    const lang = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() : 'es';
    const posBadge = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getWordPOSBadgeInfo === 'function')
        ? APP_CONFIG.getWordPOSBadgeInfo(word, lang)
        : { label: window.getCategoryLabel ? window.getCategoryLabel(word.categoria) : (CATEGORY_LABELS[word.categoria] || word.categoria), tooltip: '' };
    const lessonShort = word.leccion
        ? ((typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getLessonShortLabel === 'function')
            ? APP_CONFIG.getLessonShortLabel(word.leccion, word.libro || word.book)
            : `B${word.libro || word.book || 1}L${word.leccion}`)
        : '';

    const tocflLabel = (studyShowCategory && typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getTocflShortLabel === 'function')
        ? APP_CONFIG.getTocflShortLabel(word)
        : '';
    const tocflPillHtml = tocflLabel ? `<span class="tocfl-pill" title="${tocflLabel}">${tocflLabel}</span>` : '';

    const categoryBadge = studyShowCategory ? `
        <span class="card-category-badge badge badge-${word.categoria}" title="${posBadge.tooltip || ''}">
            ${posBadge.label}${lessonShort ? ` · ${lessonShort}` : ''}
        </span>
    ` : '';

    const classifierHtml = getClassifierHtml(word);
    const radicalsHtml = getRadicalsHtml(word);

    let extraComponentsHtml = '';
    if ((studyShowCategory && classifierHtml) || (studyShowRadicals && radicalsHtml)) {
        extraComponentsHtml = `
            <div class="card-components-block">
                ${(studyShowCategory && classifierHtml) ? `<div class="card-clf-val">${classifierHtml}</div>` : ''}
                ${(studyShowRadicals && radicalsHtml) ? `<div class="card-rad-val">${radicalsHtml}</div>` : ''}
            </div>
        `;
    }

    const meaningText = (window.I18N && window.I18N.getWordMeaning) ? window.I18N.getWordMeaning(word) : (word.espanol || '');
    const notesText = (window.I18N && window.I18N.getWordNotes) ? window.I18N.getWordNotes(word) : (word.notas || '');

    const notesHtml = (studyShowNotes && notesText) ? `
        <div class="card-notes-block" title="${(window.I18N && window.I18N.t) ? window.I18N.t('cardNotes') : 'Notas'}">
            ${notesText}
        </div>
    ` : '';

    const ttsListenTitle = (typeof window !== 'undefined' && window.I18N) ? window.I18N.t('ttsListenTitle') : 'Escuchar pronunciación';
    const ttsSlowTitle = (typeof window !== 'undefined' && window.I18N) ? window.I18N.t('ttsSlowTitle') : 'Escuchar lento (0.75x)';
    const safeWordText = (word.tradicional || '').replace(/"/g, '&quot;');
    const speakerIcon = typeof TTS_SPEAKER_SVG !== 'undefined'
        ? TTS_SPEAKER_SVG
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

    const studyTtsGroupHtml = `
        <div class="study-card-tts-group">
            <button type="button" class="tts-btn study-tts-btn" data-tts-text="${safeWordText}" data-tts-rate="1" title="${ttsListenTitle}" aria-label="${ttsListenTitle}">
                ${speakerIcon}
            </button>
            <button type="button" class="tts-slow-btn study-tts-slow-btn" data-tts-text="${safeWordText}" data-tts-rate="0.75" title="${ttsSlowTitle}" aria-label="${ttsSlowTitle}">
                0.75x
            </button>
        </div>
    `;

    const renderCardFace = ({ faceClass, headerLeft = '', headerRight = '', bodyClass = '', bodyHtml = '', footerHtml = '' }) => `
        <div class="card-face ${faceClass}">
            <div class="card-header">
                <div class="card-header-left">${headerLeft}</div>
                <div class="card-header-right">${headerRight}</div>
            </div>
            <div class="card-body${bodyClass ? ` ${bodyClass}` : ''}">
                ${bodyHtml}
            </div>
            <div class="card-footer">
                ${footerHtml}
            </div>
        </div>
    `;

    if (currentStudyMode === 'caracteres') {
        const frontHtml = renderCardFace({
            faceClass: 'card-front study-mode-caracteres-front',
            headerLeft: tocflPillHtml,
            headerRight: studyTtsGroupHtml,
            bodyHtml: `<div class="chinese-char ${lenClass}">${word.tradicional}</div>`,
            footerHtml: categoryBadge
        });

        const backHtml = renderCardFace({
            faceClass: 'card-back study-mode-caracteres-back',
            headerRight: studyTtsGroupHtml,
            bodyHtml: `
                <div class="spanish-meaning">${meaningText}</div>
                <div class="card-pronunciation-block">
                    <div class="pinyin-label ${pinyinLenClass}">${word.pinyin}</div>
                    ${word.zhuyin ? `<div class="zhuyin-label">${word.zhuyin}</div>` : ''}
                </div>
                ${extraComponentsHtml}
            `,
            footerHtml: notesHtml
        });
        return { frontHtml, backHtml };
    }

    if (currentStudyMode === 'pronunciacion') {
        const frontHtml = renderCardFace({
            faceClass: 'card-front study-mode-pronunciacion-front',
            headerLeft: tocflPillHtml,
            headerRight: studyTtsGroupHtml,
            bodyHtml: `
                <div class="study-prompt-pinyin ${pinyinLenClass}">${word.pinyin}</div>
                ${word.zhuyin ? `<div class="study-prompt-zhuyin">${word.zhuyin}</div>` : ''}
            `,
            footerHtml: categoryBadge
        });

        const backHtml = renderCardFace({
            faceClass: 'card-back study-mode-pronunciacion-back',
            headerRight: studyTtsGroupHtml,
            bodyHtml: `
                <div class="chinese-char ${lenClass}" style="margin-bottom:0.4rem;">${word.tradicional}</div>
                <div class="spanish-meaning">${meaningText}</div>
                ${extraComponentsHtml}
            `,
            footerHtml: notesHtml
        });
        return { frontHtml, backHtml };
    }

    if (currentStudyMode === 'definicion') {
        const frontHtml = renderCardFace({
            faceClass: 'card-front study-mode-definicion-front',
            headerLeft: tocflPillHtml,
            headerRight: studyTtsGroupHtml,
            bodyHtml: `<div class="study-prompt-definition">${meaningText}</div>`,
            footerHtml: categoryBadge
        });

        const backHtml = renderCardFace({
            faceClass: 'card-back study-mode-definicion-back',
            headerRight: studyTtsGroupHtml,
            bodyHtml: `
                <div class="chinese-char ${lenClass}" style="margin-bottom:0.35rem;">${word.tradicional}</div>
                <div class="card-pronunciation-block">
                    <div class="pinyin-label ${pinyinLenClass}">${word.pinyin}</div>
                    ${word.zhuyin ? `<div class="zhuyin-label">${word.zhuyin}</div>` : ''}
                </div>
                ${extraComponentsHtml}
            `,
            footerHtml: notesHtml
        });
        return { frontHtml, backHtml };
    }

    if (currentStudyMode === 'escucha') {
        const listenPrompt = (typeof window !== 'undefined' && window.I18N)
            ? window.I18N.t('studyListenPrompt')
            : 'Escucha el audio e identifica la palabra';
        const heroSpeakerIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="28" height="28"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
        const frontHtml = renderCardFace({
            faceClass: 'card-front study-mode-escucha-front',
            headerLeft: tocflPillHtml,
            bodyClass: 'study-listen-hero',
            bodyHtml: `
                <button type="button" class="study-listen-orb-btn tts-btn study-tts-btn" data-tts-text="${safeWordText}" data-tts-rate="1" title="${ttsListenTitle}" aria-label="${ttsListenTitle}">
                    ${heroSpeakerIcon}
                </button>
                <div class="study-listen-rate-row">
                    <button type="button" class="study-listen-rate-pill tts-btn" data-tts-text="${safeWordText}" data-tts-rate="1" title="${ttsListenTitle}">
                        1.0x
                    </button>
                    <button type="button" class="study-listen-rate-pill tts-slow-btn study-tts-slow-btn" data-tts-text="${safeWordText}" data-tts-rate="0.75" title="${ttsSlowTitle}">
                        0.75x
                    </button>
                </div>
                <p class="study-listen-prompt">${listenPrompt}</p>
            `,
            footerHtml: categoryBadge
        });

        const backHtml = renderCardFace({
            faceClass: 'card-back study-mode-escucha-back',
            headerRight: studyTtsGroupHtml,
            bodyHtml: `
                <div class="chinese-char ${lenClass}" style="margin-bottom:0.35rem;">${word.tradicional}</div>
                <div class="spanish-meaning">${meaningText}</div>
                <div class="card-pronunciation-block">
                    <div class="pinyin-label ${pinyinLenClass}">${word.pinyin}</div>
                    ${word.zhuyin ? `<div class="zhuyin-label">${word.zhuyin}</div>` : ''}
                </div>
                ${extraComponentsHtml}
            `,
            footerHtml: notesHtml
        });
        return { frontHtml, backHtml };
    }

    return { frontHtml: '', backHtml: '' };
};

/**
 * Flips the active study card and triggers auto-play TTS identically for click, button, and keyboard.
 */
const flipCurrentStudyCard = () => {
    const studyCard = document.getElementById('study-card');
    const word = studyDeck[studyIndex];
    if (!studyCard || !word) return;
    const isNowFlipped = studyCard.classList.toggle('is-flipped');
    if (isNowFlipped && window.AppTTS && window.AppTTS.getPrefs().autoPlayStudy && currentStudyMode !== 'pronunciacion') {
        const btn = studyCard.querySelector('.card-back .study-tts-btn');
        window.AppTTS.speak(word.tradicional, { rate: 1, buttonEl: btn });
    }
};

/**
 * Renders the current study card and navigation controls.
 * @param {{ autoPlay?: boolean }} [options]
 */
const renderStudyCard = ({ autoPlay = true } = {}) => {
    const container = document.getElementById('study-container');
    if (!container) return;

    const tFn = (key, params) => (typeof window !== 'undefined' && window.I18N && window.I18N.t) ? window.I18N.t(key, params) : null;

    if (studyDeck.length === 0) {
        const hasLessonWords = getLessonFilteredStudyWords().length > 0;
        const isAllMastered = studyOnlyUnmastered && hasLessonWords;
        const emptyTitle = isAllMastered
            ? (tFn('studyAllDueDone') || '¡Todo al día por hoy!')
            : (tFn('studyEmpty') || 'No hay palabras para estudiar con estos filtros');
        const emptySub = isAllMastered
            ? (tFn('studyAllDueDoneSub') || 'No tienes tarjetas pendientes en este filtro según tu repetición espaciada. Desactiva «Pendientes» para repasar libremente.')
            : (tFn('studyNoLesson') || 'Prueba seleccionando otras lecciones en la barra superior.');
        const iconSvg = isAllMastered
            ? `<svg viewBox="0 0 24 24" fill="none" stroke="#1E8C5E" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polyline points="8 12.5 11 15.5 16.5 9.5"/></svg>`
            : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
        container.innerHTML = `
            <div class="empty-state">
                ${iconSvg}
                <h3>${emptyTitle}</h3>
                <p>${emptySub}</p>
            </div>
        `;
        return;
    }

    const word = studyDeck[studyIndex];
    const counts = getStudyProgressCounts();

    const color = studyShowCategory
        ? ((typeof CATEGORY_COLORS !== 'undefined' && CATEGORY_COLORS[word.categoria]) || 'var(--accent)')
        : '#9E948A';
    const { frontHtml, backHtml } = buildCardFacesHtml(word);

    const progressHtml = tFn('studyCardOf', { current: `<strong>${studyIndex + 1}</strong>`, total: `<strong>${studyDeck.length}</strong>` })
        || `Tarjeta <strong>${studyIndex + 1}</strong> de <strong>${studyDeck.length}</strong>`;

    const prevLabel = tFn('studyPrev') || 'Anterior';
    const flipLabel = tFn('studyFlip') || 'Voltear';
    const nextLabel = tFn('studyNext') || 'Siguiente';
    const rateAgainLabel = tFn('srsRateAgain') || 'Desconocida';
    const rateHesitatedLabel = tFn('srsRateHesitated') || 'Repasar';
    const rateMasteredLabel = tFn('srsRateMastered') || 'Dominada';

    const progressPct = studyDeck.length > 0 ? Math.round(((studyIndex + 1) / studyDeck.length) * 100) : 0;
    const prevPct = lastStudyProgressPct;

    container.innerHTML = `
        <div class="study-progress-wrapper">
            <div class="study-card-meta-bar">
                <div class="study-progress">
                    ${progressHtml}
                </div>
                <div class="study-tracker-summary study-tracker-3" id="study-tracker-summary">
                    <span class="tracker-unknown" title="${rateAgainLabel}">✕ <strong id="study-again-count">${counts.again || 0}</strong></span>
                    <span class="tracker-sep">·</span>
                    <span class="tracker-review" title="${rateHesitatedLabel}">⚡ <strong id="study-hesitated-count">${counts.hesitated || 0}</strong></span>
                    <span class="tracker-sep">·</span>
                    <span class="tracker-known" title="${rateMasteredLabel}">✓ <strong id="study-mastered-count">${counts.mastered || 0}</strong></span>
                </div>
            </div>
            <div class="study-progress-track" aria-hidden="true">
                <div class="study-progress-fill" id="study-progress-fill" style="width: ${prevPct}%;"></div>
            </div>
        </div>

        <div class="study-card-wrapper" id="study-card-wrapper" style="--card-color: ${color};">
            <div class="flashcard study-card" id="study-card">
                ${frontHtml}
                ${backHtml}
            </div>
        </div>

        <div class="study-controls">
            <button class="btn btn-secondary" id="study-prev" ${studyIndex === 0 ? 'disabled' : ''} title="${prevLabel}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
                    <polyline points="15 18 9 12 15 6"/>
                </svg>
                <span>${prevLabel}</span>
            </button>
            <button class="btn btn-primary study-flip-btn" id="study-flip" title="${flipLabel}">
                ${flipLabel}
            </button>
            <button class="btn btn-secondary" id="study-next" title="${nextLabel}">
                <span>${nextLabel}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
                    <polyline points="9 18 15 12 9 6"/>
                </svg>
            </button>
        </div>

        <div class="study-eval-row study-srs-row-3">
            <button type="button" class="btn study-srs-btn srs-btn-again" id="study-rate-again" title="${rateAgainLabel} (1)">
                <span class="srs-btn-label">${rateAgainLabel}</span>
                <kbd class="study-kbd">1</kbd>
            </button>
            <button type="button" class="btn study-srs-btn srs-btn-hesitated" id="study-rate-hesitated" title="${rateHesitatedLabel} (2)">
                <span class="srs-btn-label">${rateHesitatedLabel}</span>
                <kbd class="study-kbd">2</kbd>
            </button>
            <button type="button" class="btn study-srs-btn srs-btn-mastered" id="study-rate-mastered" title="${rateMasteredLabel} (3)">
                <span class="srs-btn-label">${rateMasteredLabel}</span>
                <kbd class="study-kbd">3</kbd>
            </button>
        </div>
    `;

    const studyCard = document.getElementById('study-card');
    const studyWrapper = document.getElementById('study-card-wrapper');

    // Animate progress bar smoothly from previous percentage to new percentage
    const progressFillEl = document.getElementById('study-progress-fill');
    if (progressFillEl) {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                progressFillEl.style.width = `${progressPct}%`;
            });
        });
    }
    lastStudyProgressPct = progressPct;

    const shouldAutoFront = autoPlay && window.AppTTS && (currentStudyMode === 'escucha' || (window.AppTTS.getPrefs().autoPlayStudy && currentStudyMode === 'pronunciacion'));
    if (shouldAutoFront) {
        const frontBtn = studyCard?.querySelector('.card-front .study-tts-btn');
        window.AppTTS.speak(word.tradicional, { rate: 1, buttonEl: frontBtn });
    }

    if (window.AppTTS && typeof window.AppTTS.preload === 'function' && (currentStudyMode === 'escucha' || window.AppTTS.getPrefs().autoPlayStudy)) {
        if (!shouldAutoFront) {
            window.AppTTS.preload(word.tradicional, { rate: 1 });
        }
        if (studyDeck.length > 1) {
            const nextWord = studyDeck[(studyIndex + 1) % studyDeck.length];
            if (nextWord?.tradicional) {
                window.AppTTS.preload(nextWord.tradicional, { rate: 1 });
            }
        }
    }

    studyWrapper?.addEventListener('click', flipCurrentStudyCard);

    // Prevent TTS button clicks from flipping the study card
    studyWrapper?.querySelectorAll('.study-card-tts-group, .tts-btn, .tts-slow-btn').forEach(el => {
        el.addEventListener('click', (e) => e.stopPropagation());
    });

    document.getElementById('study-flip')?.addEventListener('click', (e) => {
        e.stopPropagation();
        flipCurrentStudyCard();
    });

    document.getElementById('study-rate-again')?.addEventListener('click', (e) => {
        e.stopPropagation();
        rateCurrentStudyCard('again');
    });

    document.getElementById('study-rate-hesitated')?.addEventListener('click', (e) => {
        e.stopPropagation();
        rateCurrentStudyCard('hesitated');
    });

    document.getElementById('study-rate-mastered')?.addEventListener('click', (e) => {
        e.stopPropagation();
        rateCurrentStudyCard('mastered');
    });

    document.getElementById('study-prev')?.addEventListener('click', () => {
        if (studyIndex > 0) {
            if (window.AppTTS) window.AppTTS.stop();
            studyIndex--;
            renderStudyCard();
        }
    });

    document.getElementById('study-next')?.addEventListener('click', () => {
        if (window.AppTTS) window.AppTTS.stop();
        studyIndex = (studyIndex + 1) % studyDeck.length;
        renderStudyCard();
    });
};

/**
 * Initializes listeners for study mode controls (called once).
 */
const initStudyEventListeners = () => {
    document.addEventListener('click', (e) => {
        const tab = e.target.closest('.study-mode-tab');
        if (tab && tab.dataset.studyMode) {
            setStudyMode(tab.dataset.studyMode);
        }
    });

    const toggleCat = document.getElementById('study-toggle-categoria');
    if (toggleCat) {
        toggleCat.addEventListener('change', (e) => {
            studyShowCategory = e.target.checked;
            saveStudyPreferences();
            renderStudyCard({ autoPlay: false });
        });
    }

    const toggleNotes = document.getElementById('study-toggle-notas');
    if (toggleNotes) {
        toggleNotes.addEventListener('change', (e) => {
            studyShowNotes = e.target.checked;
            saveStudyPreferences();
            renderStudyCard({ autoPlay: false });
        });
    }

    const toggleRads = document.getElementById('study-toggle-radicales');
    if (toggleRads) {
        toggleRads.addEventListener('change', (e) => {
            studyShowRadicals = e.target.checked;
            saveStudyPreferences();
            renderStudyCard({ autoPlay: false });
        });
    }

    const toggleAutoPlay = document.getElementById('study-toggle-autoplay');
    if (toggleAutoPlay) {
        toggleAutoPlay.addEventListener('change', (e) => {
            if (window.AppTTS && typeof window.AppTTS.savePrefs === 'function') {
                window.AppTTS.savePrefs({ autoPlayStudy: Boolean(e.target.checked) });
            }
        });
    }

    const lessonFiltersContainer = document.getElementById('study-lesson-filters');
    if (lessonFiltersContainer) {
        lessonFiltersContainer.addEventListener('click', (e) => {
            if (typeof window.toggleLessonOrBookFilter === 'function') {
                const next = window.toggleLessonOrBookFilter(currentStudyLessons, e.target, 'todas');
                if (!next) return;
                currentStudyLessons = next;
                currentStudyBooks = ['todos'];
                initStudyMode(currentStudyLessons);
                return;
            }
            const opt = e.target.closest('.dropdown-option, .chip');
            if (!opt) return;
            const lessonFilter = opt.dataset.lessonFilter || 'todas';
            if (lessonFilter === 'todas') {
                currentStudyLessons = ['todas'];
            } else {
                let lessons = currentStudyLessons.filter(l => l !== 'todas');
                lessons = lessons.includes(lessonFilter) ? lessons.filter(l => l !== lessonFilter) : [...lessons, lessonFilter];
                currentStudyLessons = lessons.length === 0 ? ['todas'] : lessons;
            }
            currentStudyBooks = ['todos'];
            initStudyMode(currentStudyLessons);
        });
    }

    const shuffleBtn = document.getElementById('study-shuffle');
    if (shuffleBtn) {
        shuffleBtn.addEventListener('click', () => {
            let pool = getLessonFilteredStudyWords();
            if (studyOnlyUnmastered) {
                const skill = getActiveStudySkill();
                pool = (typeof window !== 'undefined' && window.AppSRS)
                    ? pool.filter(w => window.AppSRS.isCardDue(w.id, skill))
                    : pool.filter(w => getCardStudyStatus(w.id) !== 'known');
            }
            studyDeck = [...pool];
            for (let i = studyDeck.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [studyDeck[i], studyDeck[j]] = [studyDeck[j], studyDeck[i]];
            }
            studyIndex = 0;
            renderStudyCard();
            showToast(typeof I18N !== 'undefined' ? I18N.t('studyToastShuffled') : 'Mazo mezclado aleatoriamente', 'success');
        });
    }

    const unmasteredPill = document.getElementById('study-unmastered-pill');
    if (unmasteredPill) {
        unmasteredPill.addEventListener('click', () => {
            studyOnlyUnmastered = !studyOnlyUnmastered;
            saveStudyPreferences();
            initStudyMode(currentStudyLessons);
        });
    }

    window.addEventListener('keydown', (e) => {
        const studySection = document.getElementById('section-estudio');
        if (!studySection || !studySection.classList.contains('active')) return;
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

        if (e.code === 'Space' || e.code === 'Enter') {
            e.preventDefault();
            flipCurrentStudyCard();
        } else if (e.code === 'ArrowLeft') {
            e.preventDefault();
            if (studyIndex > 0) {
                if (window.AppTTS) window.AppTTS.stop();
                studyIndex--;
                renderStudyCard();
            }
        } else if (e.code === 'ArrowRight') {
            e.preventDefault();
            if (studyDeck.length > 0) {
                if (window.AppTTS) window.AppTTS.stop();
                studyIndex = (studyIndex + 1) % studyDeck.length;
                renderStudyCard();
            }
        } else if (e.key === '1' || e.code === 'ArrowDown') {
            e.preventDefault();
            rateCurrentStudyCard('again');
        } else if (e.key === '2') {
            e.preventDefault();
            rateCurrentStudyCard('hesitated');
        } else if (e.key === '3' || e.code === 'ArrowUp') {
            e.preventDefault();
            rateCurrentStudyCard('mastered');
        }
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStudyEventListeners);
} else {
    initStudyEventListeners();
}

window.initStudyMode = initStudyMode;
window.setStudyMode = setStudyMode;
window.updateStudyToolbarUI = updateStudyToolbarUI;
