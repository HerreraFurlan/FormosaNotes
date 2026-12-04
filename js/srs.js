/**
 * =====================================================
 * Formosa Notes — js/srs.js
 * Dual-Skill Spaced Repetition Engine (SM-2 Lite),
 * Classroom Friction Tags ("Bloqueo en clase"),
 * Legacy Progress Migration, and Full JSON Backup/Restore.
 *
 * Skills tracked independently per card:
 * - 'listening'  (Comprensión Auditiva)
 * - 'production' (Producción Activa)
 *
 * 3-button rating scale:
 * - 'again'     (Otra vez)  -> immediate retry (10 min), resets reps
 * - 'hesitated' (Dudé)      -> short interval (1d / 1.25x), slight ease penalty
 * - 'mastered'  (Dominada)  -> growing interval (3d -> 6d -> interval * ease)
 * =====================================================
 */

(() => {
    const SRS_STORAGE_KEY = 'appchino_srs_v2';
    const LEGACY_PROGRESS_KEY = 'appchino_study_progress_v1';
    const CUSTOM_PACKS_KEY = 'appchino_custom_packs_v1';

    const MS_PER_MINUTE = 60 * 1000;
    const MS_PER_DAY = 24 * 60 * 60 * 1000;

    const DEFAULT_SKILL_STATE = () => ({
        reps: 0,
        intervalDays: 0,
        ease: 2.5,
        dueAt: 0,
        lastReviewedAt: null,
        lastRating: null, // 'again' | 'hesitated' | 'mastered' | null
        lapses: 0,
        status: 'new' // 'new' | 'learning' | 'review' | 'mastered'
    });

    const DEFAULT_FRICTION_STATE = () => ({
        flagged: false,
        flaggedAt: null,
        count: 0
    });

    const createEmptyStore = () => ({
        schemaVersion: 2,
        updatedAt: new Date().toISOString(),
        cards: {},
        structures: {},
        timeAttackStats: {
            totalSessions: 0,
            avgReactionMs: 0,
            naturalRate: 0
        }
    });

    let memoryStore = null;

    // --------------------------------------------------
    // Persistence & One-Time Legacy Migration
    // --------------------------------------------------

    const saveStore = (store = memoryStore) => {
        if (!store) return;
        store.updatedAt = new Date().toISOString();
        memoryStore = store;
        try {
            localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(store));
        } catch (e) {
            console.warn('AppSRS: could not save to localStorage:', e);
        }
    };

    const migrateFromLegacyProgress = (store) => {
        try {
            const rawLegacy = localStorage.getItem(LEGACY_PROGRESS_KEY);
            if (!rawLegacy) return false;
            const parsed = JSON.parse(rawLegacy);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;

            const now = Date.now();
            let migratedCount = 0;

            Object.entries(parsed).forEach(([wordId, status]) => {
                if (!wordId || (status !== 'known' && status !== 'unknown')) return;
                if (!store.cards[wordId]) {
                    store.cards[wordId] = {
                        listening: DEFAULT_SKILL_STATE(),
                        production: DEFAULT_SKILL_STATE(),
                        friction: DEFAULT_FRICTION_STATE()
                    };
                }
                if (status === 'known') {
                    // Migrate known cards as reviewed in production (4 days), keeping listening ready to train
                    store.cards[wordId].production = {
                        reps: 2,
                        intervalDays: 4,
                        ease: 2.5,
                        dueAt: now + 4 * MS_PER_DAY,
                        lastReviewedAt: now,
                        lastRating: 'mastered',
                        lapses: 0,
                        status: 'review'
                    };
                    migratedCount++;
                } else if (status === 'unknown') {
                    store.cards[wordId].production = {
                        reps: 0,
                        intervalDays: 0,
                        ease: 2.3,
                        dueAt: now,
                        lastReviewedAt: now,
                        lastRating: 'again',
                        lapses: 1,
                        status: 'learning'
                    };
                    store.cards[wordId].listening = {
                        reps: 0,
                        intervalDays: 0,
                        ease: 2.3,
                        dueAt: now,
                        lastReviewedAt: now,
                        lastRating: 'again',
                        lapses: 1,
                        status: 'learning'
                    };
                    migratedCount++;
                }
            });

            return migratedCount > 0;
        } catch (e) {
            console.warn('AppSRS: legacy migration skipped due to error:', e);
            return false;
        }
    };

    const loadStore = () => {
        if (memoryStore) return memoryStore;
        try {
            const raw = localStorage.getItem(SRS_STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    memoryStore = Object.assign(createEmptyStore(), parsed);
                    memoryStore.cards = memoryStore.cards && typeof memoryStore.cards === 'object' ? memoryStore.cards : {};
                    memoryStore.structures = memoryStore.structures && typeof memoryStore.structures === 'object' ? memoryStore.structures : {};
                    return memoryStore;
                }
            }
        } catch (e) {
            console.warn('AppSRS: error loading store:', e);
        }

        const fresh = createEmptyStore();
        const didMigrate = migrateFromLegacyProgress(fresh);
        memoryStore = fresh;
        if (didMigrate) {
            saveStore(fresh);
        }
        return memoryStore;
    };

    const ensureCardRecord = (wordId) => {
        const store = loadStore();
        if (!store.cards[wordId]) {
            store.cards[wordId] = {
                listening: DEFAULT_SKILL_STATE(),
                production: DEFAULT_SKILL_STATE(),
                friction: DEFAULT_FRICTION_STATE()
            };
        } else {
            if (!store.cards[wordId].listening) store.cards[wordId].listening = DEFAULT_SKILL_STATE();
            if (!store.cards[wordId].production) store.cards[wordId].production = DEFAULT_SKILL_STATE();
            if (!store.cards[wordId].friction) store.cards[wordId].friction = DEFAULT_FRICTION_STATE();
        }
        return store.cards[wordId];
    };

    const ensureStructureRecord = (structId) => {
        const store = loadStore();
        if (!store.structures[structId]) {
            store.structures[structId] = {
                friction: DEFAULT_FRICTION_STATE(),
                practiceCount: 0,
                lastPracticedAt: null
            };
        } else if (!store.structures[structId].friction) {
            store.structures[structId].friction = DEFAULT_FRICTION_STATE();
        }
        return store.structures[structId];
    };

    // --------------------------------------------------
    // SM-2 Lite 3-Button Scheduling Engine
    // --------------------------------------------------

    const normalizeSkill = (skill) => (skill === 'listening' ? 'listening' : 'production');

    /**
     * Pure calculation of the next SRS state given current state and rating.
     * @param {object} current
     * @param {'again'|'hesitated'|'mastered'} rating
     * @param {number} [now]
     * @returns {object}
     */
    const computeNextState = (current, rating, now = Date.now()) => {
        const state = Object.assign(DEFAULT_SKILL_STATE(), current || {});
        let { reps, intervalDays, ease, lapses } = state;

        if (rating === 'again') {
            reps = 0;
            lapses = (lapses || 0) + 1;
            ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
            intervalDays = 0;
            return {
                reps,
                intervalDays,
                ease,
                dueAt: now + 10 * MS_PER_MINUTE,
                lastReviewedAt: now,
                lastRating: 'again',
                lapses,
                status: 'learning'
            };
        }

        if (rating === 'hesitated') {
            if (reps === 0) {
                reps = 1;
                intervalDays = 1;
            } else {
                reps += 1;
                intervalDays = Math.max(1, Math.round((intervalDays || 1) * 1.25));
            }
            ease = Math.max(1.3, Number((ease - 0.1).toFixed(2)));
            return {
                reps,
                intervalDays,
                ease,
                dueAt: now + intervalDays * MS_PER_DAY,
                lastReviewedAt: now,
                lastRating: 'hesitated',
                lapses,
                status: intervalDays >= 14 ? 'mastered' : (reps <= 1 ? 'learning' : 'review')
            };
        }

        // rating === 'mastered'
        if (reps === 0) {
            reps = 1;
            intervalDays = 3;
        } else if (reps === 1) {
            reps = 2;
            intervalDays = 6;
        } else {
            reps += 1;
            intervalDays = Math.max(2, Math.round((intervalDays || 3) * ease));
        }
        ease = Math.min(2.8, Number((ease + 0.08).toFixed(2)));

        return {
            reps,
            intervalDays,
            ease,
            dueAt: now + intervalDays * MS_PER_DAY,
            lastReviewedAt: now,
            lastRating: 'mastered',
            lapses,
            status: intervalDays >= 14 ? 'mastered' : 'review'
        };
    };

    const formatIntervalShort = (intervalDays, isEn = false) => {
        if (!intervalDays || intervalDays <= 0) {
            return '10m';
        }
        if (intervalDays < 30) {
            return `${intervalDays}d`;
        }
        const months = Math.round((intervalDays / 30) * 10) / 10;
        return isEn ? `${months}mo` : `${months}mes`;
    };

    const getCardSkillState = (wordId, skill = 'production') => {
        if (!wordId) return DEFAULT_SKILL_STATE();
        const store = loadStore();
        const sKey = normalizeSkill(skill);
        const rec = store.cards[wordId];
        if (!rec || !rec[sKey]) return DEFAULT_SKILL_STATE();
        return { ...DEFAULT_SKILL_STATE(), ...rec[sKey] };
    };

    const isCardDue = (wordId, skill = 'production', now = Date.now()) => {
        const st = getCardSkillState(wordId, skill);
        if (st.status === 'new' || !st.dueAt) return true;
        return st.dueAt <= now;
    };

    const previewNextIntervals = (wordId, skill = 'production', isEn = false) => {
        const cur = getCardSkillState(wordId, skill);
        const now = Date.now();
        return {
            again: formatIntervalShort(computeNextState(cur, 'again', now).intervalDays, isEn),
            hesitated: formatIntervalShort(computeNextState(cur, 'hesitated', now).intervalDays, isEn),
            mastered: formatIntervalShort(computeNextState(cur, 'mastered', now).intervalDays, isEn)
        };
    };

    const recordReview = (wordId, skill = 'production', rating = 'mastered') => {
        if (!wordId) return null;
        const sKey = normalizeSkill(skill);
        const rec = ensureCardRecord(wordId);
        const next = computeNextState(rec[sKey], rating, Date.now());
        rec[sKey] = next;
        saveStore();
        return next;
    };

    const getDeckCounts = (words = [], skill = 'production', now = Date.now()) => {
        let due = 0;
        let again = 0;
        let hesitated = 0;
        let mastered = 0;
        let learning = 0;
        let newCount = 0;
        let friction = 0;

        words.forEach(w => {
            if (!w || !w.id) return;
            const st = getCardSkillState(w.id, skill);
            if (st.status === 'new') newCount++;
            else if (st.status === 'learning') learning++;

            if (st.lastRating === 'again') again++;
            else if (st.lastRating === 'hesitated') hesitated++;
            else if (st.lastRating === 'mastered') mastered++;
            else if (st.status === 'mastered' || st.status === 'review') mastered++;
            else if (st.status === 'learning') again++;

            if (st.status === 'new' || !st.dueAt || st.dueAt <= now) {
                due++;
            }
            if (isCardFriction(w.id)) {
                friction++;
            }
        });

        return { due, again, hesitated, mastered, learning, newCount, friction, total: words.length };
    };

    /**
     * Sorts a list of study words by SRS priority:
     * 1. Overdue / learning cards first (earliest dueAt)
     * 2. Friction-flagged cards boosted
     * 3. New cards
     * 4. Future scheduled cards
     */
    const sortWordsByDuePriority = (words = [], skill = 'production', now = Date.now()) => {
        return [...words].sort((a, b) => {
            const stA = getCardSkillState(a.id, skill);
            const stB = getCardSkillState(b.id, skill);
            const frA = isCardFriction(a.id) ? 1 : 0;
            const frB = isCardFriction(b.id) ? 1 : 0;

            const bucket = (st) => {
                if (st.status === 'learning') return 0;
                if (st.status !== 'new' && st.dueAt && st.dueAt <= now) return 1;
                if (st.status === 'new') return 2;
                return 3;
            };

            const bA = bucket(stA);
            const bB = bucket(stB);
            if (bA !== bB) return bA - bB;
            if (frA !== frB) return frB - frA;
            return (stA.dueAt || 0) - (stB.dueAt || 0);
        });
    };

    // --------------------------------------------------
    // Friction Tags ("Bloqueo en clase")
    // --------------------------------------------------

    const isCardFriction = (wordId) => {
        if (!wordId) return false;
        const store = loadStore();
        return Boolean(store.cards[wordId]?.friction?.flagged);
    };

    const toggleCardFriction = (wordId) => {
        if (!wordId) return false;
        const rec = ensureCardRecord(wordId);
        const nextFlagged = !rec.friction.flagged;
        rec.friction.flagged = nextFlagged;
        if (nextFlagged) {
            rec.friction.flaggedAt = new Date().toISOString();
            rec.friction.count = (rec.friction.count || 0) + 1;
        } else {
            rec.friction.flaggedAt = null;
        }
        saveStore();
        return nextFlagged;
    };

    const getFrictionCardIds = () => {
        const store = loadStore();
        return Object.entries(store.cards)
            .filter(([, rec]) => Boolean(rec?.friction?.flagged))
            .map(([id]) => id);
    };

    const isStructureFriction = (structId) => {
        if (!structId) return false;
        const store = loadStore();
        return Boolean(store.structures[structId]?.friction?.flagged);
    };

    const toggleStructureFriction = (structId) => {
        if (!structId) return false;
        const rec = ensureStructureRecord(structId);
        const nextFlagged = !rec.friction.flagged;
        rec.friction.flagged = nextFlagged;
        if (nextFlagged) {
            rec.friction.flaggedAt = new Date().toISOString();
            rec.friction.count = (rec.friction.count || 0) + 1;
        } else {
            rec.friction.flaggedAt = null;
        }
        saveStore();
        return nextFlagged;
    };

    const getFrictionStructureIds = () => {
        const store = loadStore();
        return Object.entries(store.structures)
            .filter(([, rec]) => Boolean(rec?.friction?.flagged))
            .map(([id]) => id);
    };

    // --------------------------------------------------
    // Full JSON Backup Export / Import (excludes API keys)
    // --------------------------------------------------

    const safeReadJSON = (key, fallback = null) => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    };

    const exportFullBackup = () => {
        const store = loadStore();
        const customPacks = safeReadJSON(CUSTOM_PACKS_KEY, []);

        const payload = {
            app: 'Formosa Notes',
            backupSchemaVersion: 2,
            appVersion: (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.app?.version) || '2.0.0',
            exportedAt: new Date().toISOString(),
            preferences: {
                lang: localStorage.getItem('appchino_lang') || 'es',
                chineseFont: localStorage.getItem('appchino_chinese_font') || 'kaiti',
                tts: safeReadJSON('appchino_tts_prefs_v1', { accent: 'zh-TW', gender: 'female', autoPlayStudy: false }),
                study: {
                    mode: localStorage.getItem('appchino_study_mode_v2') || 'caracteres',
                    showCategory: localStorage.getItem('appchino_study_show_cat_v2') !== 'false',
                    showNotes: localStorage.getItem('appchino_study_show_notes_v2') !== 'false',
                    showRadicals: localStorage.getItem('appchino_study_show_rads_v2') !== 'false',
                    lessonFilter: safeReadJSON('appchino_study_lesson_filters_v2', ['todas']),
                    onlyDue: localStorage.getItem('appchino_study_only_unmastered_v1') === 'true'
                },
                exam: safeReadJSON('appchino_exam_prefs_v3', null)
            },
            srs: store,
            customPacks: Array.isArray(customPacks) ? customPacks : []
        };

        return JSON.stringify(payload, null, 2);
    };

    const importFullBackup = (jsonString) => {
        try {
            const parsed = JSON.parse(jsonString);
            if (!parsed || typeof parsed !== 'object') {
                return { ok: false, error: 'invalid_json' };
            }

            // Support v2 full backup format
            if (parsed.backupSchemaVersion === 2 && parsed.srs && typeof parsed.srs === 'object') {
                const nextStore = Object.assign(createEmptyStore(), parsed.srs);
                nextStore.schemaVersion = 2;
                nextStore.cards = nextStore.cards && typeof nextStore.cards === 'object' ? nextStore.cards : {};
                nextStore.structures = nextStore.structures && typeof nextStore.structures === 'object' ? nextStore.structures : {};
                saveStore(nextStore);

                // Restore preferences safely (never touch Gemini API key)
                if (parsed.preferences && typeof parsed.preferences === 'object') {
                    const p = parsed.preferences;
                    if (p.lang === 'es' || p.lang === 'en') {
                        localStorage.setItem('appchino_lang', p.lang);
                    }
                    if (typeof p.chineseFont === 'string') {
                        localStorage.setItem('appchino_chinese_font', p.chineseFont);
                    }
                    if (p.tts && typeof p.tts === 'object') {
                        localStorage.setItem('appchino_tts_prefs_v1', JSON.stringify(p.tts));
                    }
                    if (p.study && typeof p.study === 'object') {
                        if (typeof p.study.mode === 'string') localStorage.setItem('appchino_study_mode_v2', p.study.mode);
                        if (typeof p.study.showCategory === 'boolean') localStorage.setItem('appchino_study_show_cat_v2', String(p.study.showCategory));
                        if (typeof p.study.showNotes === 'boolean') localStorage.setItem('appchino_study_show_notes_v2', String(p.study.showNotes));
                        if (typeof p.study.showRadicals === 'boolean') localStorage.setItem('appchino_study_show_rads_v2', String(p.study.showRadicals));
                        if (Array.isArray(p.study.lessonFilter)) localStorage.setItem('appchino_study_lesson_filters_v2', JSON.stringify(p.study.lessonFilter));
                        if (typeof p.study.onlyDue === 'boolean') localStorage.setItem('appchino_study_only_unmastered_v1', String(p.study.onlyDue));
                    }
                    if (p.exam && typeof p.exam === 'object') {
                        localStorage.setItem('appchino_exam_prefs_v3', JSON.stringify(p.exam));
                    }
                }

                // Restore custom lesson packs if present
                if (Array.isArray(parsed.customPacks)) {
                    localStorage.setItem(CUSTOM_PACKS_KEY, JSON.stringify(parsed.customPacks));
                    if (typeof invalidateStorageCache === 'function') invalidateStorageCache();
                }

                return {
                    ok: true,
                    type: 'v2_backup',
                    cardsCount: Object.keys(nextStore.cards).length,
                    packsCount: Array.isArray(parsed.customPacks) ? parsed.customPacks.length : 0
                };
            }

            // Backward compatibility: legacy full DB JSON export ({ meta: { version }, palabras: [...] })
            if (parsed.meta && parsed.meta.version && typeof importData === 'function') {
                const ok = importData(jsonString);
                return ok ? { ok: true, type: 'legacy_db' } : { ok: false, error: 'legacy_import_failed' };
            }

            return { ok: false, error: 'unknown_schema' };
        } catch (e) {
            console.error('AppSRS: backup import error:', e);
            return { ok: false, error: 'parse_error' };
        }
    };

    const resetCache = () => {
        memoryStore = null;
    };

    // Initialize immediately so legacy progress migrates on first load
    loadStore();

    if (typeof window !== 'undefined') {
        window.AppSRS = {
            SRS_STORAGE_KEY,
            loadStore,
            saveStore,
            resetCache,
            computeNextState,
            getCardSkillState,
            isCardDue,
            previewNextIntervals,
            recordReview,
            getDeckCounts,
            sortWordsByDuePriority,
            isCardFriction,
            toggleCardFriction,
            getFrictionCardIds,
            isStructureFriction,
            toggleStructureFriction,
            getFrictionStructureIds,
            exportFullBackup,
            importFullBackup
        };
    }
})();
