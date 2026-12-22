/**
 * =====================================================
 * AppChino (Formosa Notes) — js/tocfl-exam.js
 * Simulador de Examen TOCFL 100% Local (Offline · 0 Tokens)
 *
 * Basado en el formato oficial CBT / CAT de Taiwán:
 * - 聽力測驗 (Listening): 問答理解 (maxPlays: 2), 對話 4 turnos (maxPlays: 1), 段落 (maxPlays: 1)
 * - 閱讀測驗 (Reading): 單句理解, 選詞填空 (Part 3), 完成段落 5 huecos / 6 opciones (Part 4), 閱讀理解 (Part 5)
 * - Puente directo con AppSRS (listening / production / friction)
 * =====================================================
 */

(() => {
    const TOCFL_PREFS_KEY = 'appchino_tocfl_exam_prefs_v1';
    const TOCFL_HISTORY_KEY = 'appchino_tocfl_exam_history_v1';

    const tExam = (key, params) => (typeof I18N !== 'undefined' && typeof I18N.t === 'function')
        ? I18N.t('exam.' + key, params)
        : key;

    const DEFAULT_PREFS = {
        band: 'A',
        selectedSets: ['A-W1', 'A-W2'],
        sections: {
            listening: true,
            readingCloze: true,
            readingParagraph: true,
            readingComp: true
        },
        mode: 'practice' // 'practice' | 'real'
    };

    let prefs = JSON.parse(JSON.stringify(DEFAULT_PREFS));
    let manifestCache = null;
    let banksCache = new Map();
    let loadingPromise = null;

    let session = {
        status: 'idle', // 'idle' | 'active' | 'completed'
        activeSection: 'listening', // 'listening' | 'reading'
        mode: 'practice',
        items: {
            listening: [],
            readingSentence: [],
            readingCloze: [],
            readingParagraph: [],
            readingComp: []
        },
        answers: {
            listening: {},       // itemId -> optionIdx
            listeningPlays: {},  // itemId -> count
            readingSentence: {}, // itemId -> optionIdx
            readingCloze: {},    // itemId -> optionIdx
            readingParagraph: {},// `${passageId}_${num}` -> bankLetter ('A'..'F')
            readingComp: {}      // questionId -> optionIdx
        },
        selectedBankChip: null, // { passageId, letter }
        timerSecondsLeft: 0,
        timerIntervalId: null,
        postAudioTimerId: null,
        postAudioItemId: null,
        postAudioSecondsLeft: 0,
        results: null,
        srsSynced: false
    };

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
        const lang = (typeof I18N !== 'undefined' && I18N.getLanguage) ? I18N.getLanguage() : 'es';
        return obj[lang] || obj.es || obj.en || Object.values(obj)[0] || '';
    };

    const loadPrefs = () => {
        try {
            const raw = localStorage.getItem(TOCFL_PREFS_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    if (typeof parsed.band === 'string') prefs.band = parsed.band;
                    if (Array.isArray(parsed.selectedSets) && parsed.selectedSets.length > 0) {
                        prefs.selectedSets = parsed.selectedSets;
                    }
                    if (parsed.sections && typeof parsed.sections === 'object') {
                        prefs.sections = {
                            listening: parsed.sections.listening !== false,
                            readingCloze: parsed.sections.readingCloze !== false,
                            readingParagraph: parsed.sections.readingParagraph !== false,
                            readingComp: parsed.sections.readingComp !== false
                        };
                        if (!Object.values(prefs.sections).some(Boolean)) {
                            prefs.sections.listening = true;
                        }
                    }
                    if (parsed.mode === 'real' || parsed.mode === 'practice') {
                        prefs.mode = parsed.mode;
                    }
                }
            }
        } catch (e) {
            console.warn('TocflExam: could not load prefs:', e);
        }
    };

    const savePrefs = () => {
        try {
            localStorage.setItem(TOCFL_PREFS_KEY, JSON.stringify(prefs));
        } catch (e) {
            console.warn('TocflExam: could not save prefs:', e);
        }
    };

    const loadHistory = () => {
        try {
            const raw = localStorage.getItem(TOCFL_HISTORY_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    return {
                        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
                        itemStats: parsed.itemStats && typeof parsed.itemStats === 'object' ? parsed.itemStats : {}
                    };
                }
            }
        } catch (_) {}
        return { attempts: [], itemStats: {} };
    };

    const saveHistory = (hist) => {
        try {
            localStorage.setItem(TOCFL_HISTORY_KEY, JSON.stringify(hist));
        } catch (e) {
            console.warn('TocflExam: could not save history:', e);
        }
    };

    const ensureBanksLoaded = async () => {
        if (manifestCache && banksCache.size > 0) {
            return { manifest: manifestCache, banks: Array.from(banksCache.values()) };
        }
        if (loadingPromise) return loadingPromise;

        const manifestPath = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.tocfl?.manifestPath)
            ? APP_CONFIG.tocfl.manifestPath
            : 'data/tocfl/manifest.json';
        const ver = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.app?.dataVersion) || '';
        const withVer = (p) => ver ? `${p}?v=${encodeURIComponent(ver)}` : p;

        loadingPromise = (async () => {
            const mRes = await fetch(withVer(manifestPath), { cache: 'default' });
            if (!mRes.ok) throw new Error(`HTTP ${mRes.status} loading ${manifestPath}`);
            manifestCache = await mRes.json();

            const bankEntries = Array.isArray(manifestCache?.banks) ? manifestCache.banks : [];
            await Promise.all(bankEntries.map(async (entry) => {
                if (!entry.path || banksCache.has(entry.id)) return;
                const bRes = await fetch(withVer(entry.path), { cache: 'default' });
                if (!bRes.ok) throw new Error(`HTTP ${bRes.status} loading ${entry.path}`);
                const data = await bRes.json();
                banksCache.set(entry.id, data);
            }));

            return { manifest: manifestCache, banks: Array.from(banksCache.values()) };
        })().catch(err => {
            loadingPromise = null;
            throw err;
        });

        return loadingPromise;
    };

    const getMergedBankItems = () => {
        const merged = {
            listening: [],
            readingSentence: [],
            readingCloze: [],
            readingParagraphCloze: [],
            readingComprehension: []
        };
        const setFilter = new Set(prefs.selectedSets || []);
        const normalizeSetId = (s) => String(s || '').trim().replace(/^([A-Za-z0-9]+-W\d+)[LR]$/i, '$1');
        for (const bank of banksCache.values()) {
            if (bank.band && prefs.band && bank.band !== prefs.band) continue;
            const matchSet = (it) => !setFilter.size || !it.set || setFilter.has(normalizeSetId(it.set));
            (bank.listening || []).filter(matchSet).forEach(it => merged.listening.push(it));
            (bank.readingSentence || []).filter(matchSet).forEach(it => merged.readingSentence.push(it));
            (bank.readingCloze || []).filter(matchSet).forEach(it => merged.readingCloze.push(it));
            (bank.readingParagraphCloze || []).filter(matchSet).forEach(it => merged.readingParagraphCloze.push(it));
            (bank.readingComprehension || []).filter(matchSet).forEach(it => merged.readingComprehension.push(it));
        }
        return merged;
    };

    const getSrsWeakHanziSet = () => {
        const weak = new Set();
        if (typeof window === 'undefined' || !window.AppSRS || typeof getAllWords !== 'function') return weak;
        getAllWords().forEach(w => {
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
            if (isWeak) weak.add(w.tradicional.trim());
        });
        return weak;
    };

    const prioritizeByHistory = (list, itemStats) => {
        const shuffle = (arr) => {
            const copy = [...arr];
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        };
        const weakSet = getSrsWeakHanziSet();
        const isWeakItem = (it) => (it.targetWords || []).some(w => weakSet.has(String(w || '').trim()));
        const weakUnseen = [];
        const unseen = [];
        const missed = [];
        const weakMastered = [];
        const mastered = [];
        list.forEach(item => {
            const st = itemStats[item.id];
            const weak = isWeakItem(item);
            if (!st) {
                if (weak) weakUnseen.push(item);
                else unseen.push(item);
            } else if (st.lastCorrect === false) {
                missed.push(item);
            } else if (weak) {
                weakMastered.push(item);
            } else {
                mastered.push(item);
            }
        });
        return [...shuffle(weakUnseen), ...shuffle(unseen), ...shuffle(missed), ...shuffle(weakMastered), ...shuffle(mastered)];
    };

    const computeReadinessStats = () => {
        const allWords = (typeof getAllWords === 'function') ? getAllWords() : [];
        const bandWords = allWords.filter(w => w?.tocfl?.band === prefs.band);
        let prodMastered = 0;
        let listMastered = 0;

        if (typeof window !== 'undefined' && window.AppSRS) {
            bandWords.forEach(w => {
                const stP = window.AppSRS.getCardSkillState(w.id, 'production');
                const stL = window.AppSRS.getCardSkillState(w.id, 'listening');
                if (stP.status === 'mastered' || stP.status === 'review') prodMastered++;
                if (stL.status === 'mastered' || stL.status === 'review') listMastered++;
            });
        }

        const totalDeck = bandWords.length;
        const prodPct = totalDeck > 0 ? Math.round((prodMastered / totalDeck) * 100) : 0;
        const listPct = totalDeck > 0 ? Math.round((listMastered / totalDeck) * 100) : 0;

        const targetA1 = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.tocfl?.officialTargets?.A1?.words) || 750;
        const targetA2 = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.tocfl?.officialTargets?.A2?.words) || 1200;
        const a1Pct = Math.min(100, Math.round((totalDeck / targetA1) * 100));
        const a2Pct = Math.min(100, Math.round((totalDeck / targetA2) * 100));

        const hist = loadHistory();
        const attempts = hist.attempts || [];
        const avgPct = attempts.length > 0
            ? Math.round(attempts.reduce((acc, a) => acc + (a.percentage || 0), 0) / attempts.length)
            : null;

        return {
            totalDeck,
            prodMastered,
            listMastered,
            prodPct,
            listPct,
            targetA1,
            targetA2,
            a1Pct,
            a2Pct,
            attemptsCount: attempts.length,
            avgPct
        };
    };

    const stopAllTimersAndAudio = () => {
        if (session.timerIntervalId) {
            clearInterval(session.timerIntervalId);
            session.timerIntervalId = null;
        }
        if (session.postAudioTimerId) {
            clearInterval(session.postAudioTimerId);
            session.postAudioTimerId = null;
        }
        session.postAudioItemId = null;
        session.postAudioSecondsLeft = 0;
        if (typeof window !== 'undefined' && window.AppTTS && typeof window.AppTTS.stop === 'function') {
            window.AppTTS.stop();
        }
    };

    const formatTimeMMSS = (secs) => {
        const s = Math.max(0, Math.floor(secs));
        const mm = String(Math.floor(s / 60)).padStart(2, '0');
        const ss = String(s % 60).padStart(2, '0');
        return `${mm}:${ss}`;
    };

    const startExamTimer = (totalSeconds, container) => {
        if (session.timerIntervalId) clearInterval(session.timerIntervalId);
        session.timerSecondsLeft = totalSeconds;
        session.timerIntervalId = setInterval(() => {
            if (session.status !== 'active') {
                clearInterval(session.timerIntervalId);
                session.timerIntervalId = null;
                return;
            }
            session.timerSecondsLeft -= 1;
            const timerEl = document.getElementById('tocfl-timer-value');
            if (timerEl) {
                timerEl.textContent = formatTimeMMSS(session.timerSecondsLeft);
                timerEl.parentElement?.classList.toggle('is-urgent', session.timerSecondsLeft <= 60);
            }
            if (session.timerSecondsLeft <= 0) {
                clearInterval(session.timerIntervalId);
                session.timerIntervalId = null;
                if (typeof showToast === 'function') {
                    showToast(tExam('tocfl.timeUpToast'), 'warning');
                }
                gradeAndFinish(container);
            }
        }, 1000);
    };

    const startNewSession = (container) => {
        const merged = getMergedBankItems();
        const hist = loadHistory();

        const listening = prefs.sections.listening
            ? prioritizeByHistory(merged.listening, hist.itemStats)
            : [];
        const readingSentence = prefs.sections.readingCloze
            ? prioritizeByHistory(merged.readingSentence, hist.itemStats)
            : [];
        const readingCloze = prefs.sections.readingCloze
            ? prioritizeByHistory(merged.readingCloze, hist.itemStats)
            : [];
        const readingParagraph = prefs.sections.readingParagraph
            ? prioritizeByHistory(merged.readingParagraphCloze, hist.itemStats)
            : [];
        const readingComp = prefs.sections.readingComp
            ? prioritizeByHistory(merged.readingComprehension, hist.itemStats)
            : [];

        const totalReadingQuestions = readingSentence.length
            + readingCloze.length
            + readingParagraph.reduce((acc, p) => acc + (p.blanks?.length || 0), 0)
            + readingComp.reduce((acc, c) => acc + (c.questions?.length || 0), 0);

        if (listening.length === 0 && totalReadingQuestions === 0) {
            if (typeof showToast === 'function') {
                showToast(tExam('tocfl.noItemsSelected'), 'warning');
            }
            return;
        }

        stopAllTimersAndAudio();

        session = {
            status: 'active',
            activeSection: listening.length > 0 ? 'listening' : 'reading',
            mode: prefs.mode,
            items: { listening, readingSentence, readingCloze, readingParagraph, readingComp },
            answers: {
                listening: {},
                listeningPlays: {},
                readingSentence: {},
                readingCloze: {},
                readingParagraph: {},
                readingComp: {}
            },
            selectedBankChip: null,
            timerSecondsLeft: 0,
            timerIntervalId: null,
            postAudioTimerId: null,
            postAudioItemId: null,
            postAudioSecondsLeft: 0,
            results: null,
            srsSynced: false
        };

        if (session.mode === 'real') {
            // CBT/CAT official pacing: 60s/Listening item + 72s/Reading question
            const totalSecs = (listening.length * 60) + Math.round(totalReadingQuestions * 72);
            startExamTimer(Math.max(60, totalSecs), container);
        }

        render(container);
    };

    const getQuestionTotals = () => {
        const lTotal = session.items.listening.length;
        const lAnswered = session.items.listening.filter(it => session.answers.listening[it.id] !== undefined).length;

        const rSentTotal = session.items.readingSentence.length;
        const rSentAns = session.items.readingSentence.filter(it => session.answers.readingSentence[it.id] !== undefined).length;

        const rClozeTotal = session.items.readingCloze.length;
        const rClozeAns = session.items.readingCloze.filter(it => session.answers.readingCloze[it.id] !== undefined).length;

        let rParaTotal = 0;
        let rParaAns = 0;
        session.items.readingParagraph.forEach(p => {
            (p.blanks || []).forEach(b => {
                rParaTotal++;
                if (session.answers.readingParagraph[`${p.id}_${b.num}`]) rParaAns++;
            });
        });

        let rCompTotal = 0;
        let rCompAns = 0;
        session.items.readingComp.forEach(c => {
            (c.questions || []).forEach(q => {
                rCompTotal++;
                if (session.answers.readingComp[q.id] !== undefined) rCompAns++;
            });
        });

        const rTotal = rSentTotal + rClozeTotal + rParaTotal + rCompTotal;
        const rAnswered = rSentAns + rClozeAns + rParaAns + rCompAns;
        return { lTotal, lAnswered, rTotal, rAnswered, total: lTotal + rTotal, answered: lAnswered + rAnswered };
    };

    const gradeAndFinish = (container) => {
        stopAllTimersAndAudio();

        const hist = loadHistory();
        const details = { listening: [], reading: [] };
        const missedWords = new Map(); // hanzi -> skill ('listening' | 'production')
        const missedGrammar = new Set();

        const recordMissedTargets = (targetWords, targetGrammar, skill) => {
            (targetWords || []).forEach(w => {
                if (!missedWords.has(w)) missedWords.set(w, new Set());
                missedWords.get(w).add(skill);
            });
            (targetGrammar || []).forEach(g => missedGrammar.add(g));
        };

        let lCorrect = 0;
        session.items.listening.forEach((it, idx) => {
            const userIdx = session.answers.listening[it.id];
            const isCorrect = userIdx === it.answer;
            if (isCorrect) lCorrect++;
            else recordMissedTargets(it.targetWords, it.targetGrammar, 'listening');

            hist.itemStats[it.id] = { lastCorrect: isCorrect, updatedAt: Date.now() };
            details.listening.push({
                num: idx + 1,
                item: it,
                userIdx,
                isCorrect
            });
        });

        let rCorrect = 0;
        let rTotal = 0;

        session.items.readingSentence.forEach(it => {
            rTotal++;
            const userIdx = session.answers.readingSentence[it.id];
            const isCorrect = userIdx === it.answer;
            if (isCorrect) rCorrect++;
            else recordMissedTargets(it.targetWords, it.targetGrammar, 'production');

            hist.itemStats[it.id] = { lastCorrect: isCorrect, updatedAt: Date.now() };
            details.reading.push({ kind: 'sentence', item: it, userIdx, isCorrect });
        });

        session.items.readingCloze.forEach(it => {
            rTotal++;
            const userIdx = session.answers.readingCloze[it.id];
            const isCorrect = userIdx === it.answer;
            if (isCorrect) rCorrect++;
            else recordMissedTargets(it.targetWords, it.targetGrammar, 'production');

            hist.itemStats[it.id] = { lastCorrect: isCorrect, updatedAt: Date.now() };
            details.reading.push({ kind: 'cloze', item: it, userIdx, isCorrect });
        });

        session.items.readingParagraph.forEach(p => {
            let allBlanksCorrect = true;
            const blankResults = (p.blanks || []).map(b => {
                rTotal++;
                const key = `${p.id}_${b.num}`;
                const userLetter = session.answers.readingParagraph[key];
                const isCorrect = userLetter === b.answer;
                if (isCorrect) rCorrect++;
                else allBlanksCorrect = false;
                return { blank: b, userLetter, isCorrect };
            });
            if (!allBlanksCorrect) recordMissedTargets(p.targetWords, p.targetGrammar, 'production');
            hist.itemStats[p.id] = { lastCorrect: allBlanksCorrect, updatedAt: Date.now() };
            details.reading.push({ kind: 'paragraph', item: p, blankResults });
        });

        session.items.readingComp.forEach(c => {
            let allQsCorrect = true;
            const qResults = (c.questions || []).map(q => {
                rTotal++;
                const userIdx = session.answers.readingComp[q.id];
                const isCorrect = userIdx === q.answer;
                if (isCorrect) rCorrect++;
                else allQsCorrect = false;
                return { question: q, userIdx, isCorrect };
            });
            if (!allQsCorrect) recordMissedTargets(c.targetWords, c.targetGrammar, 'production');
            hist.itemStats[c.id] = { lastCorrect: allQsCorrect, updatedAt: Date.now() };
            details.reading.push({ kind: 'comp', item: c, qResults });
        });

        const lTotal = session.items.listening.length;
        const totalQuestions = lTotal + rTotal;
        const totalCorrect = lCorrect + rCorrect;
        const totalErrors = totalQuestions - totalCorrect;
        const percentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
        const lPct = lTotal > 0 ? Math.round((lCorrect / lTotal) * 100) : null;
        const rPct = rTotal > 0 ? Math.round((rCorrect / rTotal) * 100) : null;

        // Official TOCFL Band A thresholds: Level 2 >= 80% (max 20% errors), Level 1 >= 60%
        let certifiedLevel = 'none';
        if (percentage >= 80) certifiedLevel = 'A2';
        else if (percentage >= 60) certifiedLevel = 'A1';

        const maxAllowedErrorsA2 = Math.floor(totalQuestions * 0.2);

        hist.attempts.push({
            at: new Date().toISOString(),
            band: prefs.band,
            sets: [...prefs.selectedSets],
            mode: session.mode,
            totalCorrect,
            totalQuestions,
            percentage,
            certifiedLevel
        });
        if (hist.attempts.length > 40) hist.attempts = hist.attempts.slice(-40);
        saveHistory(hist);

        // Match missed hanzi targets against core.json cards
        const allWords = typeof getAllWords === 'function' ? getAllWords() : [];
        const matchedMissedCards = [];
        const seenCardIds = new Set();
        missedWords.forEach((skillsSet, hanzi) => {
            const match = allWords.find(w => w.tradicional === hanzi || (w.tradicional || '').split('/').map(s => s.trim()).includes(hanzi));
            if (match && !seenCardIds.has(match.id)) {
                seenCardIds.add(match.id);
                matchedMissedCards.push({ word: match, skills: Array.from(skillsSet) });
            }
        });

        session.results = {
            lCorrect,
            lTotal,
            lPct,
            rCorrect,
            rTotal,
            rPct,
            totalCorrect,
            totalQuestions,
            totalErrors,
            maxAllowedErrorsA2,
            percentage,
            certifiedLevel,
            details,
            matchedMissedCards,
            missedGrammar: Array.from(missedGrammar)
        };
        session.srsSynced = false;
        if (matchedMissedCards.length > 0) {
            syncMissedWordsToSRS();
        }
        session.status = 'completed';
        render(container);
    };

    const syncMissedWordsToSRS = () => {
        if (!session.results || session.srsSynced || typeof window === 'undefined' || !window.AppSRS) return 0;
        let syncedCount = 0;
        session.results.matchedMissedCards.forEach(({ word, skills }) => {
            if (!window.AppSRS.isCardFriction(word.id)) {
                window.AppSRS.toggleCardFriction(word.id);
            }
            skills.forEach(sk => {
                window.AppSRS.recordReview(word.id, sk === 'listening' ? 'listening' : 'production', 'again');
            });
            syncedCount++;
        });
        session.srsSynced = true;
        return syncedCount;
    };

    // ----------------------------------------------------------
    // INLINE SVG ICONS (No raw emojis in UI chrome)
    // ----------------------------------------------------------
    const ICON_HEADPHONES = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="17" height="17" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`;
    const ICON_BOOK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="17" height="17" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
    const ICON_LAYERS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="17" height="17" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;
    const ICON_FILE_TEXT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="17" height="17" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
    const ICON_CLOCK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
    const ICON_VOLUME = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

    // ----------------------------------------------------------
    // RENDER: WELCOME SCREEN
    // ----------------------------------------------------------
    const renderWelcome = (container) => {
        const setsCfg = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.getAvailableTocflSets)
            ? APP_CONFIG.getAvailableTocflSets()
            : [{ id: 'A-W1', band: 'A', week: 1, shortLabel: 'W1' }, { id: 'A-W2', band: 'A', week: 2, shortLabel: 'W2' }];
        const bandSets = setsCfg.filter(s => s.band === prefs.band);
        const merged = getMergedBankItems();
        const stats = computeReadinessStats();

        const lCount = merged.listening.length;
        const rcCount = merged.readingSentence.length + merged.readingCloze.length;
        const rpCount = merged.readingParagraphCloze.reduce((acc, p) => acc + (p.blanks?.length || 0), 0);
        const rcompCount = merged.readingComprehension.reduce((acc, c) => acc + (c.questions?.length || 0), 0);

        const totalSelectedQuestions = (prefs.sections.listening ? lCount : 0)
            + (prefs.sections.readingCloze ? rcCount : 0)
            + (prefs.sections.readingParagraph ? rpCount : 0)
            + (prefs.sections.readingComp ? rcompCount : 0);

        const sectionsDef = [
            { key: 'listening', icon: ICON_HEADPHONES, title: tExam('tocfl.sections.listeningTitle'), desc: tExam('tocfl.sections.listeningDesc'), count: lCount },
            { key: 'readingCloze', icon: ICON_LAYERS, title: tExam('tocfl.sections.clozeTitle'), desc: tExam('tocfl.sections.clozeDesc'), count: rcCount },
            { key: 'readingParagraph', icon: ICON_FILE_TEXT, title: tExam('tocfl.sections.paragraphTitle'), desc: tExam('tocfl.sections.paragraphDesc'), count: rpCount },
            { key: 'readingComp', icon: ICON_BOOK, title: tExam('tocfl.sections.compTitle'), desc: tExam('tocfl.sections.compDesc'), count: rcompCount }
        ];

        container.innerHTML = `
            <div class="exam-studio-card tocfl-studio-card">
                <div class="exam-studio-header">
                    <div>
                        <h1 class="exam-studio-title">${tExam('tocfl.title')}</h1>
                        <p class="exam-studio-subtitle">${tExam('tocfl.subtitle')}</p>
                    </div>
                </div>

                <!-- Compact Readiness Summary -->
                <div class="tocfl-compact-summary">
                    ${stats.avgPct !== null
                        ? tExam('tocfl.compactSummaryWithAvg', {
                            mastered: stats.prodPct,
                            listening: stats.listPct,
                            avg: stats.avgPct,
                            count: stats.attemptsCount
                        })
                        : tExam('tocfl.compactSummary', {
                            mastered: stats.prodPct,
                            listening: stats.listPct
                        })}
                </div>

                <!-- Step 1: Weeks / Modules -->
                <div class="exam-studio-block">
                    <div class="exam-block-top">
                        <span class="exam-block-label">${tExam('tocfl.stepWeeks')}</span>
                    </div>
                    <div class="exam-lesson-pill-list" id="tocfl-set-pills">
                        ${bandSets.map(s => {
                            const isActive = prefs.selectedSets.includes(s.id);
                            return `<button type="button" class="exam-lesson-pill ${isActive ? 'active' : ''}" data-tocfl-set="${escapeHtml(s.id)}" aria-pressed="${isActive}">${escapeHtml(s.shortLabel)}</button>`;
                        }).join('')}
                    </div>
                </div>

                <!-- Step 2: Sections -->
                <div class="exam-studio-block">
                    <div class="exam-block-top">
                        <span class="exam-block-label">${tExam('tocfl.stepSections')}</span>
                    </div>
                    <div class="exam-areas-grid exam-studio-areas" id="tocfl-sections-grid">
                        ${sectionsDef.map(sec => {
                            const active = Boolean(prefs.sections[sec.key]);
                            return `
                                <button type="button" class="exam-skill-card ${active ? 'active' : ''}" data-tocfl-sec="${sec.key}" aria-pressed="${active}">
                                    <span class="exam-skill-icon" aria-hidden="true">${sec.icon}</span>
                                    <span class="exam-skill-body">
                                        <span class="exam-skill-head">
                                            <strong class="exam-skill-title">${sec.title}</strong>
                                            <span class="exam-skill-count">${tExam('welcome.questionsShort', { count: sec.count })}</span>
                                        </span>
                                        <span class="exam-skill-desc">${sec.desc}</span>
                                    </span>
                                    <span class="exam-skill-check" aria-hidden="true">✓</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Step 3: Practice vs Real CBT/CAT -->
                <div class="exam-studio-block">
                    <div class="exam-block-top">
                        <span class="exam-block-label">${tExam('tocfl.stepMode')}</span>
                    </div>
                    <div class="exam-pill-segmented exam-pill-segmented-2" id="tocfl-mode-group">
                        <button type="button" class="exam-pill-seg ${prefs.mode === 'practice' ? 'active' : ''}" data-tocfl-mode="practice">
                            <strong>${tExam('tocfl.mode.practiceTitle')}</strong>
                            <span>${tExam('tocfl.mode.practiceDesc')}</span>
                        </button>
                        <button type="button" class="exam-pill-seg ${prefs.mode === 'real' ? 'active' : ''}" data-tocfl-mode="real">
                            <strong>${tExam('tocfl.mode.realTitle')}</strong>
                            <span>${tExam('tocfl.mode.realDesc')}</span>
                        </button>
                    </div>
                </div>

                <div class="exam-launch-bar">
                    <div class="exam-launch-summary">
                        <span><strong>${totalSelectedQuestions}</strong> ${tExam('welcome.questions', { count: totalSelectedQuestions })}</span>
                        <span class="exam-pool-sep">·</span>
                        <span>${tExam('tocfl.passThresholdHint')}</span>
                    </div>
                    <button type="button" class="btn btn-primary btn-lg" id="btn-start-tocfl-exam">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                        <span>${tExam('welcome.startExam')}</span>
                    </button>
                </div>
            </div>
        `;

        container.querySelector('#tocfl-set-pills')?.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-tocfl-set]');
            if (!btn) return;
            const sid = btn.dataset.tocflSet;
            if (prefs.selectedSets.includes(sid)) {
                if (prefs.selectedSets.length <= 1) {
                    if (typeof showToast === 'function') showToast(tExam('tocfl.minOneWeek'), 'warning');
                    return;
                }
                prefs.selectedSets = prefs.selectedSets.filter(x => x !== sid);
            } else {
                prefs.selectedSets = [...prefs.selectedSets, sid];
            }
            savePrefs();
            renderWelcome(container);
        });

        container.querySelector('#tocfl-sections-grid')?.addEventListener('click', (e) => {
            const card = e.target.closest('[data-tocfl-sec]');
            if (!card) return;
            const k = card.dataset.tocflSec;
            prefs.sections[k] = !prefs.sections[k];
            if (!Object.values(prefs.sections).some(Boolean)) {
                prefs.sections[k] = true;
                if (typeof showToast === 'function') showToast(tExam('toasts.minOneArea'), 'warning');
                return;
            }
            savePrefs();
            renderWelcome(container);
        });

        container.querySelectorAll('#tocfl-mode-group [data-tocfl-mode]').forEach(btn => {
            btn.addEventListener('click', () => {
                prefs.mode = btn.dataset.tocflMode === 'real' ? 'real' : 'practice';
                savePrefs();
                renderWelcome(container);
            });
        });

        container.querySelector('#btn-start-tocfl-exam')?.addEventListener('click', () => startNewSession(container));
    };

    // ----------------------------------------------------------
    // RENDER: ACTIVE EXAM
    // ----------------------------------------------------------
    const playListeningItem = async (item, btnEl, rate = 1.0) => {
        if (!window.AppTTS || typeof window.AppTTS.speakSequence !== 'function') return;
        const maxPlays = session.mode === 'real' ? (Number(item.maxPlays) || 2) : 99;
        const usedPlays = Number(session.answers.listeningPlays[item.id] || 0);
        if (session.mode === 'real' && usedPlays >= maxPlays) return;

        session.answers.listeningPlays[item.id] = usedPlays + 1;
        const playsSpan = document.querySelector(`[data-tocfl-plays-for="${item.id}"]`);
        if (playsSpan && session.mode === 'real') {
            const rem = Math.max(0, maxPlays - session.answers.listeningPlays[item.id]);
            playsSpan.textContent = tExam('tocfl.playsRemaining', { count: rem });
            if (rem === 0 && btnEl) btnEl.disabled = true;
        }

        // Clear any running post-audio countdown
        if (session.postAudioTimerId) {
            clearInterval(session.postAudioTimerId);
            session.postAudioTimerId = null;
        }

        const turns = (item.turns || []).map(t => ({
            text: t.text,
            gender: t.gender === 'male' ? 'male' : 'female',
            accent: 'zh-TW',
            rate
        }));

        await window.AppTTS.speakSequence(turns, {
            buttonEl: btnEl,
            pauseMs: 360,
            onEnd: (completed) => {
                if (!completed || session.status !== 'active' || session.mode !== 'real') return;
                // Official 5-second pause indicator after audio ends
                session.postAudioItemId = item.id;
                session.postAudioSecondsLeft = 5;
                const cdEl = document.getElementById(`tocfl-cd-${item.id}`);
                if (cdEl) {
                    cdEl.style.display = 'flex';
                    cdEl.querySelector('.cd-sec').textContent = '5';
                }
                session.postAudioTimerId = setInterval(() => {
                    session.postAudioSecondsLeft -= 1;
                    const curEl = document.getElementById(`tocfl-cd-${item.id}`);
                    if (session.postAudioSecondsLeft <= 0 || !curEl) {
                        clearInterval(session.postAudioTimerId);
                        session.postAudioTimerId = null;
                        if (curEl) curEl.style.display = 'none';
                        return;
                    }
                    curEl.querySelector('.cd-sec').textContent = String(session.postAudioSecondsLeft);
                }, 1000);
            }
        });
    };

    const renderListeningBody = () => {
        const items = session.items.listening || [];
        if (items.length === 0) return `<p class="empty-state">${tExam('tocfl.noSectionItems')}</p>`;

        const letters = ['A', 'B', 'C', 'D'];
        return items.map((it, idx) => {
            const maxPlays = Number(it.maxPlays) || 2;
            const used = Number(session.answers.listeningPlays[it.id] || 0);
            const remaining = Math.max(0, maxPlays - used);
            const lockedOut = session.mode === 'real' && remaining <= 0;
            const userChoice = session.answers.listening[it.id];
            const playRuleLabel = maxPlays === 1 ? tExam('tocfl.onceOnlyBadge') : tExam('tocfl.twiceBadge');

            return `
                <div class="exam-question-card tocfl-q-card" data-tocfl-lid="${escapeHtml(it.id)}">
                    <div class="exam-q-header">
                        <span class="exam-q-num">${idx + 1}.</span>
                        ${session.mode === 'real' ? `<span class="tocfl-playrule-badge ${maxPlays === 1 ? 'is-once' : ''}">${playRuleLabel}</span>` : ''}
                    </div>

                    <div class="tocfl-audio-bar">
                        <button type="button" class="btn btn-primary btn-sm tocfl-play-btn" data-play-id="${escapeHtml(it.id)}" ${lockedOut ? 'disabled' : ''}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                            <span>${tExam('phase1.playAudio')}</span>
                        </button>
                        ${session.mode === 'practice' ? `
                            <button type="button" class="btn btn-secondary btn-sm tocfl-play-slow-btn" data-play-slow-id="${escapeHtml(it.id)}">0.75x</button>
                        ` : `
                            <span class="tocfl-plays-counter" data-tocfl-plays-for="${escapeHtml(it.id)}">${tExam('tocfl.playsRemaining', { count: remaining })}</span>
                        `}
                    </div>

                    <div class="tocfl-postaudio-cd" id="tocfl-cd-${escapeHtml(it.id)}" style="display:none;">
                        <span>${tExam('tocfl.postAudioPause')}</span>
                        <strong class="cd-sec">5</strong>s
                    </div>

                    <p class="exam-q-prompt chinese-text">${escapeHtml(it.question)}</p>

                    <div class="exam-options-list">
                        ${(it.options || []).map((opt, oIdx) => `
                            <button type="button" class="exam-option-btn ${userChoice === oIdx ? 'selected' : ''}" data-listen-opt="${escapeHtml(it.id)}" data-opt-idx="${oIdx}">
                                <span class="opt-letter">(${letters[oIdx] || oIdx + 1})</span>
                                <span class="opt-text chinese-text">${escapeHtml(opt)}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
    };

    const renderReadingBody = () => {
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        let html = '';
        let qNum = 1;

        // 1. Sentence Comprehension + Reading Cloze (Part 3)
        const sentences = session.items.readingSentence || [];
        const clozes = session.items.readingCloze || [];

        if (sentences.length > 0) {
            html += `<h3 class="tocfl-part-heading">${tExam('tocfl.parts.sentence')}</h3>`;
            sentences.forEach(it => {
                const sel = session.answers.readingSentence[it.id];
                html += `
                    <div class="exam-question-card tocfl-q-card">
                        <div class="exam-q-header"><span class="exam-q-num">${qNum++}.</span></div>
                        <p class="tocfl-sentence-box chinese-text">${escapeHtml(it.sentence)}</p>
                        <p class="exam-q-prompt chinese-text">${escapeHtml(it.question)}</p>
                        <div class="exam-options-list">
                            ${(it.options || []).map((opt, oIdx) => `
                                <button type="button" class="exam-option-btn ${sel === oIdx ? 'selected' : ''}" data-rsent-opt="${escapeHtml(it.id)}" data-opt-idx="${oIdx}">
                                    <span class="opt-letter">(${letters[oIdx]})</span>
                                    <span class="opt-text chinese-text">${escapeHtml(opt)}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
            });
        }

        if (clozes.length > 0) {
            html += `<h3 class="tocfl-part-heading">${tExam('tocfl.parts.cloze')}</h3>`;
            clozes.forEach(it => {
                const sel = session.answers.readingCloze[it.id];
                const formattedSentence = escapeHtml(it.sentence).replace(/____/g, '<span class="tocfl-inline-blank">____</span>');
                html += `
                    <div class="exam-question-card tocfl-q-card">
                        <div class="exam-q-header"><span class="exam-q-num">${qNum++}.</span></div>
                        <p class="exam-q-prompt chinese-text tocfl-cloze-sentence">${formattedSentence}</p>
                        <div class="exam-options-list tocfl-options-inline">
                            ${(it.options || []).map((opt, oIdx) => `
                                <button type="button" class="exam-option-btn ${sel === oIdx ? 'selected' : ''}" data-rcloze-opt="${escapeHtml(it.id)}" data-opt-idx="${oIdx}">
                                    <span class="opt-letter">(${letters[oIdx]})</span>
                                    <span class="opt-text chinese-text">${escapeHtml(opt)}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
            });
        }

        // 2. Paragraph Cloze (Part 4: 5 blanks, 6 options A-F)
        const paras = session.items.readingParagraph || [];
        if (paras.length > 0) {
            html += `<h3 class="tocfl-part-heading">${tExam('tocfl.parts.paragraph')}</h3>`;
            paras.forEach(p => {
                const usedLetters = new Set();
                (p.blanks || []).forEach(b => {
                    const ansLetter = session.answers.readingParagraph[`${p.id}_${b.num}`];
                    if (ansLetter) usedLetters.add(ansLetter);
                });

                const renderedPassage = escapeHtml(p.passage).replace(/\{(\d+)\}/g, (_, numStr) => {
                    const key = `${p.id}_${numStr}`;
                    const chosenLetter = session.answers.readingParagraph[key];
                    const chosenText = chosenLetter && p.bank?.[chosenLetter] ? p.bank[chosenLetter] : '';
                    return `<button type="button" class="tocfl-blank-slot ${chosenLetter ? 'is-filled' : ''}" data-p4-slot="${escapeHtml(p.id)}" data-p4-num="${numStr}">(${numStr}) ${chosenLetter ? `<strong>${chosenLetter}.</strong> ${escapeHtml(chosenText)}` : '________'}</button>`;
                });

                html += `
                    <div class="exam-question-card tocfl-p4-card">
                        <p class="tocfl-p4-instructions">${tExam('tocfl.parts.paragraphHint')}</p>
                        <div class="tocfl-paragraph-passage chinese-text">${renderedPassage}</div>
                        <div class="tocfl-p4-bank">
                            ${Object.entries(p.bank || {}).map(([letter, text]) => {
                                const isUsed = usedLetters.has(letter);
                                const isSelected = session.selectedBankChip?.passageId === p.id && session.selectedBankChip?.letter === letter;
                                return `
                                    <button type="button" class="tocfl-bank-chip ${isUsed ? 'is-used' : ''} ${isSelected ? 'is-selected' : ''}" data-p4-bank="${escapeHtml(p.id)}" data-p4-letter="${escapeHtml(letter)}">
                                        <span class="opt-letter">(${escapeHtml(letter)})</span>
                                        <span class="chinese-text">${escapeHtml(text)}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
                qNum += (p.blanks || []).length;
            });
        }

        // 3. Reading Comprehension (Part 5)
        const comps = session.items.readingComp || [];
        if (comps.length > 0) {
            html += `<h3 class="tocfl-part-heading">${tExam('tocfl.parts.comp')}</h3>`;
            comps.forEach(c => {
                html += `
                    <div class="exam-question-card tocfl-comp-card">
                        ${c.title ? `<h4 class="tocfl-comp-title chinese-text">${escapeHtml(c.title)}</h4>` : ''}
                        <div class="tocfl-comp-passage chinese-text">${escapeHtml(c.passage).replace(/\n/g, '<br>')}</div>
                        <div class="tocfl-comp-questions">
                            ${(c.questions || []).map(q => {
                                const sel = session.answers.readingComp[q.id];
                                return `
                                    <div class="tocfl-comp-q-block">
                                        <p class="exam-q-prompt chinese-text"><strong>${qNum++}.</strong> ${escapeHtml(q.question)}</p>
                                        <div class="exam-options-list">
                                            ${(q.options || []).map((opt, oIdx) => `
                                                <button type="button" class="exam-option-btn ${sel === oIdx ? 'selected' : ''}" data-rcomp-opt="${escapeHtml(q.id)}" data-opt-idx="${oIdx}">
                                                    <span class="opt-letter">(${letters[oIdx]})</span>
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
            });
        }

        return html || `<p class="empty-state">${tExam('tocfl.noSectionItems')}</p>`;
    };

    const renderActive = (container) => {
        const totals = getQuestionTotals();
        const hasListening = totals.lTotal > 0;
        const hasReading = totals.rTotal > 0;
        if (session.activeSection === 'listening' && !hasListening) session.activeSection = 'reading';
        if (session.activeSection === 'reading' && !hasReading) session.activeSection = 'listening';

        container.innerHTML = `
            <div class="exam-active-layout tocfl-active-layout">
                <div class="exam-active-header">
                    <div class="exam-header-top">
                        <div class="exam-active-title">
                            <h2>${tExam('tocfl.activeTitle', { band: prefs.band })}</h2>
                            <span class="exam-phase-indicator">${session.mode === 'real' ? tExam('tocfl.mode.realTitle') : tExam('tocfl.mode.practiceTitle')}</span>
                        </div>
                        <div class="exam-header-actions" style="display:flex;align-items:center;gap:0.6rem;">
                            ${session.mode === 'real' ? `
                                <span class="tocfl-timer-pill ${session.timerSecondsLeft <= 60 ? 'is-urgent' : ''}">
                                    ${ICON_CLOCK} <strong id="tocfl-timer-value">${formatTimeMMSS(session.timerSecondsLeft)}</strong>
                                </span>
                            ` : ''}
                            <button type="button" class="btn btn-secondary btn-sm" id="btn-tocfl-leave">${tExam('active.leave')}</button>
                        </div>
                    </div>

                    <div class="exam-stepper tocfl-stepper">
                        ${hasListening ? `
                            <button type="button" class="exam-step-btn ${session.activeSection === 'listening' ? 'active' : ''} ${totals.lAnswered >= totals.lTotal ? 'completed' : ''}" data-tocfl-tab="listening">
                                <span class="step-num">${ICON_HEADPHONES}</span>
                                <span class="step-label">${tExam('tocfl.tabs.listening')} (${totals.lAnswered}/${totals.lTotal})</span>
                            </button>
                        ` : ''}
                        ${hasReading ? `
                            <button type="button" class="exam-step-btn ${session.activeSection === 'reading' ? 'active' : ''} ${totals.rAnswered >= totals.rTotal ? 'completed' : ''}" data-tocfl-tab="reading">
                                <span class="step-num">${ICON_BOOK}</span>
                                <span class="step-label">${tExam('tocfl.tabs.reading')} (${totals.rAnswered}/${totals.rTotal})</span>
                            </button>
                        ` : ''}
                    </div>
                </div>

                <div class="exam-phase-content">
                    ${session.activeSection === 'listening' ? renderListeningBody() : renderReadingBody()}
                </div>

                <div class="exam-active-footer">
                    <div class="exam-footer-info">
                        <span>${tExam('active.answeredProgress', { label: `${totals.answered}/${totals.total}` })}</span>
                    </div>
                    <div style="display:flex;gap:0.65rem;">
                        ${session.activeSection === 'listening' && hasReading ? `
                            <button type="button" class="btn btn-secondary" id="btn-tocfl-go-reading">${tExam('tocfl.tabs.reading')} &rarr;</button>
                        ` : ''}
                        <button type="button" class="btn btn-primary btn-submit-exam" id="btn-tocfl-finish">${tExam('active.submitAndGrade')}</button>
                    </div>
                </div>
            </div>
        `;

        // Listeners
        container.querySelector('#btn-tocfl-leave')?.addEventListener('click', () => {
            if (confirm(tExam('confirm.leaveExam'))) {
                stopAllTimersAndAudio();
                session.status = 'idle';
                render(container);
            }
        });

        container.querySelectorAll('[data-tocfl-tab]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (window.AppTTS) window.AppTTS.stop();
                session.activeSection = btn.dataset.tocflTab;
                renderActive(container);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        container.querySelector('#btn-tocfl-go-reading')?.addEventListener('click', () => {
            if (window.AppTTS) window.AppTTS.stop();
            session.activeSection = 'reading';
            renderActive(container);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        container.querySelector('#btn-tocfl-finish')?.addEventListener('click', () => {
            const t = getQuestionTotals();
            if (t.answered < t.total) {
                if (!confirm(tExam('tocfl.confirmIncomplete', { answered: t.answered, total: t.total }))) return;
            }
            gradeAndFinish(container);
        });

        // Listening audio & options
        container.querySelectorAll('[data-play-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const it = session.items.listening.find(x => x.id === btn.dataset.playId);
                if (it) playListeningItem(it, btn, 1.0);
            });
        });
        container.querySelectorAll('[data-play-slow-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const it = session.items.listening.find(x => x.id === btn.dataset.playSlowId);
                if (it) playListeningItem(it, btn, 0.75);
            });
        });
        container.querySelectorAll('[data-listen-opt]').forEach(btn => {
            btn.addEventListener('click', () => {
                session.answers.listening[btn.dataset.listenOpt] = parseInt(btn.dataset.optIdx, 10);
                renderActive(container);
            });
        });

        // Reading sentence & cloze
        container.querySelectorAll('[data-rsent-opt]').forEach(btn => {
            btn.addEventListener('click', () => {
                session.answers.readingSentence[btn.dataset.rsentOpt] = parseInt(btn.dataset.optIdx, 10);
                renderActive(container);
            });
        });
        container.querySelectorAll('[data-rcloze-opt]').forEach(btn => {
            btn.addEventListener('click', () => {
                session.answers.readingCloze[btn.dataset.rclozeOpt] = parseInt(btn.dataset.optIdx, 10);
                renderActive(container);
            });
        });

        // Part 4 Paragraph Cloze click-chip / click-slot
        container.querySelectorAll('[data-p4-bank]').forEach(btn => {
            btn.addEventListener('click', () => {
                const pid = btn.dataset.p4Bank;
                const letter = btn.dataset.p4Letter;
                const passageObj = session.items.readingParagraph.find(p => p.id === pid);
                if (!passageObj) return;

                if (session.selectedBankChip?.passageId === pid && session.selectedBankChip?.letter === letter) {
                    session.selectedBankChip = null;
                    renderActive(container);
                    return;
                }

                // Auto-fill first empty slot if user clicks an unused chip directly, or select it
                const blanks = passageObj.blanks || [];
                const firstEmpty = blanks.find(b => !session.answers.readingParagraph[`${pid}_${b.num}`]);
                if (firstEmpty) {
                    // Remove letter from any other blank of same passage
                    blanks.forEach(b => {
                        if (session.answers.readingParagraph[`${pid}_${b.num}`] === letter) {
                            delete session.answers.readingParagraph[`${pid}_${b.num}`];
                        }
                    });
                    session.answers.readingParagraph[`${pid}_${firstEmpty.num}`] = letter;
                    session.selectedBankChip = null;
                } else {
                    session.selectedBankChip = { passageId: pid, letter };
                }
                renderActive(container);
            });
        });

        container.querySelectorAll('[data-p4-slot]').forEach(btn => {
            btn.addEventListener('click', () => {
                const pid = btn.dataset.p4Slot;
                const num = btn.dataset.p4Num;
                const key = `${pid}_${num}`;
                if (session.selectedBankChip?.passageId === pid) {
                    const letter = session.selectedBankChip.letter;
                    const passageObj = session.items.readingParagraph.find(p => p.id === pid);
                    (passageObj?.blanks || []).forEach(b => {
                        if (session.answers.readingParagraph[`${pid}_${b.num}`] === letter) {
                            delete session.answers.readingParagraph[`${pid}_${b.num}`];
                        }
                    });
                    session.answers.readingParagraph[key] = letter;
                    session.selectedBankChip = null;
                } else if (session.answers.readingParagraph[key]) {
                    delete session.answers.readingParagraph[key];
                }
                renderActive(container);
            });
        });

        // Part 5 Comprehension
        container.querySelectorAll('[data-rcomp-opt]').forEach(btn => {
            btn.addEventListener('click', () => {
                session.answers.readingComp[btn.dataset.rcompOpt] = parseInt(btn.dataset.optIdx, 10);
                renderActive(container);
            });
        });
    };

    // ----------------------------------------------------------
    // RENDER: RESULTS & SRS DIAGNOSTIC BRIDGE
    // ----------------------------------------------------------
    const renderResults = (container) => {
        const r = session.results;
        if (!r) return;
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

        const levelBadgeText = r.certifiedLevel === 'A2'
            ? tExam('tocfl.results.levelA2')
            : (r.certifiedLevel === 'A1' ? tExam('tocfl.results.levelA1') : tExam('tocfl.results.levelNone'));

        const levelClass = r.certifiedLevel === 'A2' ? 'is-a2' : (r.certifiedLevel === 'A1' ? 'is-a1' : 'is-fail');

        container.innerHTML = `
            <div class="exam-results-layout">
                <div class="exam-results-hero">
                    <span class="tocfl-level-badge ${levelClass}">${levelBadgeText}</span>
                    <div class="exam-score-big">${r.percentage}%</div>
                    <p class="tocfl-results-sub">
                        ${tExam('tocfl.results.summaryLine', {
                            correct: r.totalCorrect,
                            total: r.totalQuestions,
                            errors: r.totalErrors,
                            maxErr: r.maxAllowedErrorsA2
                        })}
                    </p>
                    <div class="tocfl-subscores">
                        ${r.lTotal > 0 ? `<span class="tocfl-subscore-pill">${ICON_HEADPHONES} ${tExam('tocfl.tabs.listening')}: <strong>${r.lCorrect}/${r.lTotal}</strong> (${r.lPct}%)</span>` : ''}
                        ${r.rTotal > 0 ? `<span class="tocfl-subscore-pill">${ICON_BOOK} ${tExam('tocfl.tabs.reading')}: <strong>${r.rCorrect}/${r.rTotal}</strong> (${r.rPct}%)</span>` : ''}
                    </div>
                    <div class="exam-results-actions" style="margin-top:1.1rem;display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;">
                        <button type="button" class="btn btn-primary" id="btn-tocfl-new">${tExam('results.newExam')}</button>
                        <button type="button" class="btn btn-secondary" id="btn-tocfl-to-study">${tExam('tocfl.results.goToStudy')}</button>
                    </div>
                </div>

                ${(r.matchedMissedCards.length > 0 || r.missedGrammar.length > 0) ? `
                    <div class="tocfl-weakness-panel">
                        <div class="tocfl-weakness-header">
                            <div>
                                <h3>${tExam('tocfl.results.weaknessTitle')}</h3>
                                ${r.matchedMissedCards.length > 0 ? `<span class="accc-srs-auto-badge">${tExam('srs.autoAddedNotice', { count: r.matchedMissedCards.length })}</span>` : ''}
                            </div>
                            ${r.matchedMissedCards.length > 0 ? `
                                <button type="button" class="btn btn-primary btn-sm" id="btn-tocfl-review-study">
                                    ${tExam('srs.reviewInStudyBtn')} &rarr;
                                </button>
                            ` : ''}
                        </div>
                        ${r.matchedMissedCards.length > 0 ? `
                            <div class="tocfl-weakness-chips">
                                ${r.matchedMissedCards.map(({ word }) => `<span class="tocfl-weak-word chinese-text">${escapeHtml(word.tradicional)} <small>(${escapeHtml(word.pinyin)})</small></span>`).join('')}
                            </div>
                        ` : ''}
                        ${r.missedGrammar.length > 0 ? `
                            <div class="tocfl-weakness-grammar">
                                <strong>${tExam('tocfl.results.grammarToReview')}:</strong> ${r.missedGrammar.map(g => `<span class="tocfl-grammar-tag chinese-text">${escapeHtml(g)}</span>`).join(' ')}
                            </div>
                        ` : ''}
                    </div>
                ` : ''}

                <div class="exam-review-section">
                    <h3>${tExam('results.detailedReview')}</h3>
                    ${r.details.listening.map(d => {
                        const it = d.item;
                        const userTxt = d.userIdx !== undefined ? `(${letters[d.userIdx]}) ${it.options[d.userIdx]}` : tExam('eval.noAnswer');
                        const corrTxt = `(${letters[it.answer]}) ${it.options[it.answer]}`;
                        const transcript = (it.turns || []).map(t => `${t.speaker}: ${t.text}`).join(' / ');
                        return `
                            <div class="exam-review-item ${d.isCorrect ? 'is-correct' : 'is-incorrect'}">
                                <div class="review-item-head">
                                    <strong>${ICON_HEADPHONES} #${d.num} · ${escapeHtml(it.question)}</strong>
                                    <span class="review-badge">${d.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                                </div>
                                <div class="review-transcript chinese-text">
                                    <span><strong>${tExam('review.transcript')}</strong> ${escapeHtml(transcript)}</span>
                                    <button type="button" class="btn btn-ghost btn-sm tocfl-review-replay" data-review-play="${escapeHtml(it.id)}">${ICON_VOLUME} <span>${tExam('review.listenAgain')}</span></button>
                                </div>
                                <div class="review-answers chinese-text">
                                    <span>${tExam('review.yourAnswer')} <strong>${escapeHtml(userTxt)}</strong></span>
                                    ${!d.isCorrect ? `<span>${tExam('review.correctAnswer')} <strong class="text-success">${escapeHtml(corrTxt)}</strong></span>` : ''}
                                </div>
                                <p class="review-explanation">${escapeHtml(getLocalizedText(it.explanation))}</p>
                            </div>
                        `;
                    }).join('')}

                    ${r.details.reading.map((d, idx) => {
                        if (d.kind === 'sentence' || d.kind === 'cloze') {
                            const it = d.item;
                            const userTxt = d.userIdx !== undefined ? `(${letters[d.userIdx]}) ${it.options[d.userIdx]}` : tExam('eval.noAnswer');
                            const corrTxt = `(${letters[it.answer]}) ${it.options[it.answer]}`;
                            return `
                                <div class="exam-review-item ${d.isCorrect ? 'is-correct' : 'is-incorrect'}">
                                    <div class="review-item-head">
                                        <strong>${ICON_BOOK} #${idx + 1} · <span class="chinese-text">${escapeHtml(it.sentence)}</span></strong>
                                        <span class="review-badge">${d.isCorrect ? tExam('review.correctBadge') : tExam('review.incorrectBadge')}</span>
                                    </div>
                                    <div class="review-answers chinese-text">
                                        <span>${tExam('review.yourAnswer')} <strong>${escapeHtml(userTxt)}</strong></span>
                                        ${!d.isCorrect ? `<span>${tExam('review.correctAnswer')} <strong class="text-success">${escapeHtml(corrTxt)}</strong></span>` : ''}
                                    </div>
                                    <p class="review-explanation">${escapeHtml(getLocalizedText(it.explanation))}</p>
                                </div>
                            `;
                        }
                        if (d.kind === 'paragraph') {
                            return `
                                <div class="exam-review-item ${d.blankResults.every(b => b.isCorrect) ? 'is-correct' : 'is-incorrect'}">
                                    <div class="review-item-head">
                                        <strong>${ICON_BOOK} ${tExam('tocfl.parts.paragraph')}</strong>
                                    </div>
                                    <p class="chinese-text" style="margin-bottom:0.6rem;">${escapeHtml(d.item.passage)}</p>
                                    ${d.blankResults.map(br => `
                                        <div class="tocfl-p4-review-row ${br.isCorrect ? 'is-correct' : 'is-incorrect'}">
                                            <span><strong>(${br.blank.num})</strong> ${tExam('review.yourAnswer')} <strong>${br.userLetter ? `(${br.userLetter}) ${escapeHtml(d.item.bank?.[br.userLetter] || '')}` : tExam('eval.noAnswer')}</strong></span>
                                            ${!br.isCorrect ? `<span> · ${tExam('review.correctAnswer')} <strong class="text-success">(${br.blank.answer}) ${escapeHtml(d.item.bank?.[br.blank.answer] || '')}</strong></span>` : ''}
                                            <p class="review-explanation" style="margin:0.2rem 0 0;">${escapeHtml(getLocalizedText(br.blank.explanation))}</p>
                                        </div>
                                    `).join('')}
                                </div>
                            `;
                        }
                        if (d.kind === 'comp') {
                            return `
                                <div class="exam-review-item ${d.qResults.every(q => q.isCorrect) ? 'is-correct' : 'is-incorrect'}">
                                    <div class="review-item-head">
                                        <strong>${ICON_BOOK} ${escapeHtml(d.item.title || tExam('tocfl.parts.comp'))}</strong>
                                    </div>
                                    ${d.qResults.map(qr => {
                                        const q = qr.question;
                                        const userTxt = qr.userIdx !== undefined ? `(${letters[qr.userIdx]}) ${q.options[qr.userIdx]}` : tExam('eval.noAnswer');
                                        const corrTxt = `(${letters[q.answer]}) ${q.options[q.answer]}`;
                                        return `
                                            <div class="tocfl-p4-review-row ${qr.isCorrect ? 'is-correct' : 'is-incorrect'}">
                                                <div class="chinese-text"><strong>${escapeHtml(q.question)}</strong></div>
                                                <div class="chinese-text">${tExam('review.yourAnswer')} <strong>${escapeHtml(userTxt)}</strong> ${!qr.isCorrect ? `· ${tExam('review.correctAnswer')} <strong class="text-success">${escapeHtml(corrTxt)}</strong>` : ''}</div>
                                                <p class="review-explanation" style="margin:0.2rem 0 0;">${escapeHtml(getLocalizedText(q.explanation))}</p>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            `;
                        }
                        return '';
                    }).join('')}
                </div>
            </div>
        `;

        container.querySelector('#btn-tocfl-new')?.addEventListener('click', () => {
            session.status = 'idle';
            session.results = null;
            render(container);
        });

        const openStudyDue = () => {
            try { localStorage.setItem('appchino_study_only_unmastered_v1', 'true'); } catch (_) {}
            if (typeof window.navigateTo === 'function') window.navigateTo('estudio');
            if (typeof window.initStudyMode === 'function') window.initStudyMode(['todas']);
        };

        container.querySelector('#btn-tocfl-to-study')?.addEventListener('click', openStudyDue);
        container.querySelector('#btn-tocfl-review-study')?.addEventListener('click', openStudyDue);

        container.querySelectorAll('[data-review-play]').forEach(btn => {
            btn.addEventListener('click', () => {
                const it = session.items.listening.find(x => x.id === btn.dataset.reviewPlay);
                if (it && window.AppTTS && typeof window.AppTTS.speakSequence === 'function') {
                    window.AppTTS.speakSequence(
                        (it.turns || []).map(t => ({ text: t.text, gender: t.gender === 'male' ? 'male' : 'female', accent: 'zh-TW', rate: 1 })),
                        { buttonEl: btn, pauseMs: 360 }
                    );
                }
            });
        });
    };

    const render = async (container) => {
        if (!container) return;
        loadPrefs();

        if (session.status === 'active') {
            renderActive(container);
            return;
        }
        if (session.status === 'completed') {
            renderResults(container);
            return;
        }

        if (!manifestCache || banksCache.size === 0) {
            container.innerHTML = `<div class="exam-loading-card"><div class="exam-spinner"></div><p class="exam-loading-text">${tExam('loading.preparingDefault')}</p></div>`;
            try {
                await ensureBanksLoaded();
            } catch (err) {
                console.error('TocflExam load error:', err);
                container.innerHTML = `<div class="exam-loading-card"><p class="exam-loading-text">${tExam('errors.generateSection')}</p></div>`;
                return;
            }
        }

        renderWelcome(container);
    };

    const isBusy = () => session.status === 'active' || session.status === 'completed';

    window.TocflExam = {
        render,
        isBusy,
        stop: stopAllTimersAndAudio
    };
})();
