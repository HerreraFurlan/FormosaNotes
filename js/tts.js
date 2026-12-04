/**
 * =====================================================
 * Formosa Notes — js/tts.js
 * Hybrid Text-to-Speech Client:
 * 1. IndexedDB local MP3 Blob cache (0 ms repeat latency, 0 API quota waste)
 * 2. Google Cloud TTS via /api/tts (zh-TW Taiwanese / zh-CN Standard)
 * 3. Automatic Web Speech API fallback (offline / local file:// / error)
 * =====================================================
 */

(() => {
    const TTS_PREFS_KEY = 'appchino_tts_prefs_v1';
    const IDB_NAME = 'appchino_tts_cache_v1';
    const IDB_STORE = 'audio_blobs';
    const MAX_CACHE_ENTRIES = 1000;

    const DEFAULT_PREFS = {
        accent: 'zh-TW',      // 'zh-TW' (Taiwan) | 'zh-CN' (Standard)
        gender: 'female',     // 'female' | 'male'
        autoPlayStudy: false
    };

    let prefs = { ...DEFAULT_PREFS };
    let currentAudio = null;
    let currentObjectUrl = null;
    let activeButtonEl = null;
    let dbPromise = null;
    let requestCounter = 0;

    // --------------------------------------------------
    // Preferences
    // --------------------------------------------------
    const loadPrefs = () => {
        try {
            const raw = localStorage.getItem(TTS_PREFS_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') {
                    prefs.accent = parsed.accent === 'zh-CN' ? 'zh-CN' : 'zh-TW';
                    prefs.gender = parsed.gender === 'male' ? 'male' : 'female';
                    prefs.autoPlayStudy = Boolean(parsed.autoPlayStudy);
                }
            }
        } catch (e) {
            console.warn('Could not load TTS preferences:', e);
        }
        return { ...prefs };
    };

    const savePrefs = (partial = {}) => {
        if (partial.accent === 'zh-TW' || partial.accent === 'zh-CN') {
            prefs.accent = partial.accent;
        }
        if (partial.gender === 'female' || partial.gender === 'male') {
            prefs.gender = partial.gender;
        }
        if (typeof partial.autoPlayStudy === 'boolean') {
            prefs.autoPlayStudy = partial.autoPlayStudy;
        }
        try {
            localStorage.setItem(TTS_PREFS_KEY, JSON.stringify(prefs));
        } catch (e) {
            console.warn('Could not save TTS preferences:', e);
        }
        return { ...prefs };
    };

    const getPrefs = () => ({ ...prefs });

    // --------------------------------------------------
    // IndexedDB Binary Audio Cache
    // --------------------------------------------------
    const openCacheDB = () => {
        if (dbPromise) return dbPromise;
        if (typeof indexedDB === 'undefined') return Promise.resolve(null);

        dbPromise = new Promise((resolve) => {
            try {
                const req = indexedDB.open(IDB_NAME, 1);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(IDB_STORE)) {
                        const store = db.createObjectStore(IDB_STORE, { keyPath: 'key' });
                        store.createIndex('createdAt', 'createdAt', { unique: false });
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => resolve(null);
            } catch {
                resolve(null);
            }
        });
        return dbPromise;
    };

    const getCachedBlob = async (key) => {
        const db = await openCacheDB();
        if (!db) return null;
        return new Promise((resolve) => {
            try {
                const tx = db.transaction(IDB_STORE, 'readonly');
                const store = tx.objectStore(IDB_STORE);
                const req = store.get(key);
                req.onsuccess = () => resolve(req.result?.blob || null);
                req.onerror = () => resolve(null);
            } catch {
                resolve(null);
            }
        });
    };

    const putCachedBlob = async (key, blob) => {
        const db = await openCacheDB();
        if (!db || !blob) return;
        try {
            const tx = db.transaction(IDB_STORE, 'readwrite');
            const store = tx.objectStore(IDB_STORE);
            store.put({ key, blob, createdAt: Date.now() });

            // Light pruning if cache exceeds MAX_CACHE_ENTRIES
            const countReq = store.count();
            countReq.onsuccess = () => {
                const total = countReq.result || 0;
                if (total > MAX_CACHE_ENTRIES) {
                    const excess = total - MAX_CACHE_ENTRIES;
                    const idx = store.index('createdAt');
                    let deleted = 0;
                    idx.openCursor().onsuccess = (ev) => {
                        const cursor = ev.target.result;
                        if (cursor && deleted < excess) {
                            cursor.delete();
                            deleted++;
                            cursor.continue();
                        }
                    };
                }
            };
        } catch (e) {
            console.warn('Could not write TTS cache:', e);
        }
    };

    const clearCache = async () => {
        const db = await openCacheDB();
        if (!db) return;
        return new Promise((resolve) => {
            try {
                const tx = db.transaction(IDB_STORE, 'readwrite');
                tx.objectStore(IDB_STORE).clear();
                tx.oncomplete = () => resolve(true);
                tx.onerror = () => resolve(false);
            } catch {
                resolve(false);
            }
        });
    };

    // --------------------------------------------------
    // Playback Helpers
    // --------------------------------------------------
    const clearActiveButtonState = () => {
        if (activeButtonEl) {
            activeButtonEl.classList.remove('is-loading', 'is-speaking');
            activeButtonEl = null;
        }
    };

    const stop = () => {
        requestCounter++;
        if (currentAudio) {
            try {
                currentAudio.pause();
                currentAudio.src = '';
            } catch (_) {}
            currentAudio = null;
        }
        if (currentObjectUrl) {
            try {
                URL.revokeObjectURL(currentObjectUrl);
            } catch (_) {}
            currentObjectUrl = null;
        }
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            try {
                window.speechSynthesis.cancel();
            } catch (_) {}
        }
        clearActiveButtonState();
    };

    const sanitizeTextForTTS = (raw) => {
        if (!raw) return '';
        return String(raw)
            .replace(/\[[^\]]*\]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    };

    const playBlob = (blob, reqId, buttonEl) => {
        return new Promise((resolve, reject) => {
            if (reqId !== requestCounter) {
                resolve(false);
                return;
            }
            const url = URL.createObjectURL(blob);
            currentObjectUrl = url;
            const audio = new Audio(url);
            currentAudio = audio;

            const cleanup = () => {
                if (currentObjectUrl === url) {
                    URL.revokeObjectURL(url);
                    currentObjectUrl = null;
                }
                if (currentAudio === audio) {
                    currentAudio = null;
                }
                if (activeButtonEl === buttonEl) {
                    clearActiveButtonState();
                }
            };

            audio.onplay = () => {
                if (buttonEl && reqId === requestCounter) {
                    buttonEl.classList.remove('is-loading');
                    buttonEl.classList.add('is-speaking');
                }
            };

            audio.onended = () => {
                cleanup();
                resolve(true);
            };

            audio.onerror = (err) => {
                cleanup();
                reject(err);
            };

            audio.play().catch((err) => {
                cleanup();
                reject(err);
            });
        });
    };

    // --------------------------------------------------
    // Web Speech API Fallback
    // --------------------------------------------------
    const pickBestBrowserVoice = (accent) => {
        if (!('speechSynthesis' in window)) return null;
        const voices = window.speechSynthesis.getVoices() || [];
        if (!voices.length) return null;

        const targetPrefix = accent.toLowerCase(); // 'zh-tw' or 'zh-cn'
        const targetUnderscore = targetPrefix.replace('-', '_');

        const matching = voices.filter(v => {
            const lang = (v.lang || '').toLowerCase();
            return lang === targetPrefix || lang === targetUnderscore || lang.startsWith(targetPrefix);
        });

        const pool = matching.length > 0
            ? matching
            : voices.filter(v => (v.lang || '').toLowerCase().startsWith('zh'));

        if (!pool.length) return null;

        // Prioritize Neural / Google / Natural voices
        const scored = pool.map(v => {
            const name = (v.name || '').toLowerCase();
            let score = 0;
            if (name.includes('natural') || name.includes('neural')) score += 40;
            if (name.includes('google')) score += 30;
            if (name.includes('hsiaochen') || name.includes('yunjhe') || name.includes('meijia')) score += 25;
            if (name.includes('xiaoxiao') || name.includes('tingting')) score += 20;
            return { voice: v, score };
        }).sort((a, b) => b.score - a.score);

        return scored[0].voice;
    };

    const speakWithWebSpeech = (text, { accent, rate, buttonEl, reqId }) => {
        return new Promise((resolve) => {
            if (!('speechSynthesis' in window) || reqId !== requestCounter) {
                clearActiveButtonState();
                resolve(false);
                return;
            }

            try {
                const utter = new SpeechSynthesisUtterance(text);
                utter.lang = accent;
                utter.rate = rate;
                const voice = pickBestBrowserVoice(accent);
                if (voice) utter.voice = voice;

                utter.onstart = () => {
                    if (buttonEl && reqId === requestCounter) {
                        buttonEl.classList.remove('is-loading');
                        buttonEl.classList.add('is-speaking');
                    }
                };
                utter.onend = () => {
                    if (activeButtonEl === buttonEl) clearActiveButtonState();
                    resolve(true);
                };
                utter.onerror = () => {
                    if (activeButtonEl === buttonEl) clearActiveButtonState();
                    resolve(false);
                };

                window.speechSynthesis.speak(utter);
            } catch {
                clearActiveButtonState();
                resolve(false);
            }
        });
    };

    // --------------------------------------------------
    // Cache / Server Fetch Helper & Preloading (0ms latency)
    // --------------------------------------------------
    const fetchOrGetCachedBlob = async (text, { accent, gender, rate }) => {
        const cacheKey = `v2|${accent}|${gender}|${rate}|${text}`;
        try {
            const cached = await getCachedBlob(cacheKey);
            if (cached) return cached;
        } catch (err) {
            console.warn('TTS cache read error:', err);
        }

        const canCallServer = typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:';
        if (!canCallServer) return null;

        try {
            const res = await fetch('/api/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, accent, gender, rate })
            });
            if (res.ok && (res.headers.get('content-type') || '').includes('audio')) {
                const blob = await res.blob();
                await putCachedBlob(cacheKey, blob);
                return blob;
            }
        } catch (err) {
            console.warn('TTS server fetch failed:', err);
        }
        return null;
    };

    const preload = async (rawText, options = {}) => {
        const text = sanitizeTextForTTS(rawText);
        if (!text) return false;
        const accent = options.accent || prefs.accent || 'zh-TW';
        const gender = options.gender || prefs.gender || 'female';
        const rate = Number.isFinite(Number(options.rate)) ? Number(options.rate) : 1.0;
        const blob = await fetchOrGetCachedBlob(text, { accent, gender, rate });
        return Boolean(blob);
    };

    const preloadSequence = async (turns = [], options = {}) => {
        if (!Array.isArray(turns) || turns.length === 0) return true;
        const defaultAccent = options.accent || prefs.accent || 'zh-TW';
        const defaultRate = Number.isFinite(Number(options.rate)) ? Number(options.rate) : 1.0;
        await Promise.allSettled(
            turns.map(t => preload(t?.text || t?.texto || '', {
                accent: t?.accent || defaultAccent,
                gender: t?.gender || t?.genero || 'female',
                rate: Number.isFinite(Number(t?.rate)) ? Number(t.rate) : defaultRate
            }))
        );
        return true;
    };

    const delayMs = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const speakSequence = async (turns = [], options = {}) => {
        const validTurns = (turns || [])
            .map(t => ({
                text: sanitizeTextForTTS(t?.text || t?.texto || ''),
                accent: t?.accent || options.accent || prefs.accent || 'zh-TW',
                gender: (t?.gender || t?.genero) === 'male' ? 'male' : 'female',
                rate: Number.isFinite(Number(t?.rate)) ? Number(t.rate) : (Number.isFinite(Number(options.rate)) ? Number(options.rate) : 1.0)
            }))
            .filter(t => t.text.length > 0);

        if (validTurns.length === 0) return false;

        stop();
        const reqId = requestCounter;
        const buttonEl = options.buttonEl || null;
        const pauseMs = Number.isFinite(Number(options.pauseMs)) ? Number(options.pauseMs) : 340;

        if (buttonEl) {
            activeButtonEl = buttonEl;
            buttonEl.classList.add('is-loading');
        }

        try {
            // Ensure all blobs are fetched/cached before starting so turn transitions are seamless
            const blobs = await Promise.all(
                validTurns.map(t => fetchOrGetCachedBlob(t.text, { accent: t.accent, gender: t.gender, rate: t.rate }))
            );

            if (reqId !== requestCounter) return false;

            if (buttonEl) {
                buttonEl.classList.remove('is-loading');
                buttonEl.classList.add('is-speaking');
            }

            for (let i = 0; i < validTurns.length; i++) {
                if (reqId !== requestCounter) return false;
                const turn = validTurns[i];
                const blob = blobs[i];

                if (typeof options.onTurnStart === 'function') {
                    options.onTurnStart(i, turn);
                }

                if (blob) {
                    await playBlob(blob, reqId, null);
                } else {
                    await speakWithWebSpeech(turn.text, { accent: turn.accent, rate: turn.rate, buttonEl: null, reqId });
                }

                if (reqId !== requestCounter) return false;
                if (i < validTurns.length - 1 && pauseMs > 0) {
                    await delayMs(pauseMs);
                }
            }

            if (reqId === requestCounter && activeButtonEl === buttonEl) {
                clearActiveButtonState();
            }
            if (typeof options.onEnd === 'function') {
                options.onEnd(true);
            }
            return true;
        } catch (err) {
            console.warn('TTS sequence playback error:', err);
            if (activeButtonEl === buttonEl) clearActiveButtonState();
            if (typeof options.onEnd === 'function') options.onEnd(false);
            return false;
        }
    };

    // --------------------------------------------------
    // Main Speak Entrypoint
    // --------------------------------------------------
    const speak = async (rawText, options = {}) => {
        const text = sanitizeTextForTTS(rawText);
        if (!text) return false;

        stop();
        const reqId = requestCounter;

        const accent = options.accent || prefs.accent || 'zh-TW';
        const gender = options.gender || prefs.gender || 'female';
        const rate = Number.isFinite(Number(options.rate)) ? Number(options.rate) : 1.0;
        const buttonEl = options.buttonEl || null;

        if (buttonEl) {
            activeButtonEl = buttonEl;
            buttonEl.classList.add('is-loading');
        }

        const cacheKey = `v2|${accent}|${gender}|${rate}|${text}`;

        // 1. Try IndexedDB local cache first
        try {
            const cachedBlob = await getCachedBlob(cacheKey);
            if (reqId !== requestCounter) return false;
            if (cachedBlob) {
                await playBlob(cachedBlob, reqId, buttonEl);
                return true;
            }
        } catch (err) {
            console.warn('TTS cache playback error:', err);
        }

        // 2. Try Google Cloud TTS Serverless endpoint (skip on file:// protocol)
        const canCallServer = typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:';
        if (canCallServer) {
            try {
                const res = await fetch('/api/tts', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ text, accent, gender, rate })
                });

                if (reqId !== requestCounter) return false;

                if (res.ok && (res.headers.get('content-type') || '').includes('audio')) {
                    const blob = await res.blob();
                    if (reqId !== requestCounter) return false;
                    // Save in background for future 0ms playback
                    putCachedBlob(cacheKey, blob);
                    await playBlob(blob, reqId, buttonEl);
                    return true;
                }
            } catch (err) {
                console.warn('Google Cloud TTS unavailable, falling back to browser speech:', err);
            }
        }

        // 3. Fallback to Web Speech API
        if (reqId !== requestCounter) return false;
        return speakWithWebSpeech(text, { accent, rate, buttonEl, reqId });
    };

    // --------------------------------------------------
    // Global Delegated Event Listener for all TTS UI Buttons
    // --------------------------------------------------
    const initGlobalTtsListeners = () => {
        loadPrefs();

        // Warm up browser voices list in background for instant fallback
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            window.speechSynthesis.getVoices();
        }

        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.tts-btn, .tts-slow-btn');
            if (!btn) return;
            e.stopPropagation();

            const text = btn.dataset.ttsText || '';
            if (!text.trim()) return;

            // Clicking the currently speaking button stops it
            if (activeButtonEl === btn && btn.classList.contains('is-speaking')) {
                stop();
                return;
            }

            const rate = parseFloat(btn.dataset.ttsRate || '1') || 1;
            speak(text, { rate, buttonEl: btn });
        }, true);

        // Keyboard shortcut 'A' (1.0x) / 'Shift+A' (0.75x) in Study Mode
        window.addEventListener('keydown', (e) => {
            const studySection = document.getElementById('section-estudio');
            if (!studySection || !studySection.classList.contains('active')) return;
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
            if (e.ctrlKey || e.metaKey || e.altKey) return;

            if (e.key === 'a' || e.key === 'A') {
                e.preventDefault();
                const rate = e.shiftKey ? 0.75 : 1;
                const selector = e.shiftKey ? '#study-card .study-tts-slow-btn' : '#study-card .study-tts-btn';
                const btn = document.querySelector(selector);
                const text = btn?.dataset?.ttsText;
                if (text) {
                    speak(text, { rate, buttonEl: btn });
                }
            }
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initGlobalTtsListeners);
    } else {
        initGlobalTtsListeners();
    }

    window.AppTTS = {
        speak,
        speakSequence,
        preload,
        preloadSequence,
        stop,
        getPrefs,
        savePrefs,
        clearCache
    };
})();
