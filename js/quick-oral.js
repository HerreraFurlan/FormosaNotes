/**
 * =====================================================
 * Formosa Notes — js/quick-oral.js
 * Standalone "Pregunta Rápida de Clase" (Time-Attack Oral)
 * - Audio-only AI teacher question (max 1 replay)
 * - Configurable reaction countdown (5s / 8s / 12s)
 * - Web Speech API (zh-TW) voice capture + fast text fallback
 * - Communicative fluency & agility evaluation via Gemini
 * =====================================================
 */

(() => {
    let quickOralBooks = ['todos'];
    let quickOralLessons = ['todas'];
    let quickOralTimerSec = 8; // 5 | 8 | 12
    let quickOralRecentQuestions = [];
    let quickOralCountdownInterval = null;

    let quickOralState = {
        status: 'idle', // 'idle' | 'loading' | 'playing' | 'answering' | 'evaluating' | 'result'
        prompt: null,
        replaysLeft: 1,
        reactionStartMs: 0,
        reactionMs: 0,
        timerExpired: false,
        userResponse: '',
        evaluation: null
    };

    const stopQuickOralTimersAndAudio = () => {
        if (quickOralCountdownInterval) {
            clearInterval(quickOralCountdownInterval);
            quickOralCountdownInterval = null;
        }
        if (window.AppTTS && typeof window.AppTTS.stop === 'function') {
            window.AppTTS.stop();
        }
        if (window.AppSTT && typeof window.AppSTT.abort === 'function') {
            window.AppSTT.abort();
        }
    };

    const getQuickOralPools = () => {
        const allWords = typeof getAllWords === 'function' ? getAllWords() : [];
        const allStructs = typeof getAllStructures === 'function' ? getAllStructures() : [];

        const bookFilteredWords = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesBookFilter === 'function')
            ? allWords.filter(w => APP_CONFIG.matchesBookFilter(w, quickOralBooks))
            : allWords;
        const bookFilteredStructs = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesBookFilter === 'function')
            ? allStructs.filter(s => APP_CONFIG.matchesBookFilter(s, quickOralBooks))
            : allStructs;

        const isAllLessons = quickOralLessons.includes('todas') || quickOralLessons.length === 0;
        if (isAllLessons) {
            return {
                focusWords: bookFilteredWords.length > 0 ? bookFilteredWords : allWords,
                supportWords: [],
                focusStructures: bookFilteredStructs.length > 0 ? bookFilteredStructs : allStructs,
                selectedLabels: ['B1L1–B1L9+']
            };
        }

        const selectedNums = quickOralLessons.map(Number).filter(n => !Number.isNaN(n));
        const maxNum = selectedNums.length > 0 ? Math.max(...selectedNums) : 9;
        const focusWords = bookFilteredWords.filter(w => APP_CONFIG.matchesLessonFilter(w, quickOralLessons));
        const supportWords = bookFilteredWords.filter(w => {
            const n = Number(w.leccion);
            return n && n <= maxNum && !selectedNums.includes(n);
        });
        const focusStructures = bookFilteredStructs.filter(s => APP_CONFIG.matchesLessonFilter(s, quickOralLessons));

        return {
            focusWords: focusWords.length > 0 ? focusWords : bookFilteredWords,
            supportWords,
            focusStructures: focusStructures.length > 0 ? focusStructures : bookFilteredStructs,
            selectedLabels: selectedNums.map(n => `L${n}`)
        };
    };

    const startQuickOralCountdown = () => {
        if (quickOralCountdownInterval) clearInterval(quickOralCountdownInterval);
        const totalMs = quickOralTimerSec * 1000;
        quickOralState.reactionStartMs = Date.now();
        quickOralState.reactionMs = 0;
        quickOralState.timerExpired = false;

        const barEl = document.getElementById('qo-timer-fill');
        const secEl = document.getElementById('qo-timer-sec');

        quickOralCountdownInterval = setInterval(() => {
            const elapsed = Date.now() - quickOralState.reactionStartMs;
            const remaining = Math.max(0, totalMs - elapsed);
            const pct = Math.max(0, (remaining / totalMs) * 100);
            if (barEl) {
                barEl.style.width = `${pct}%`;
                barEl.classList.toggle('is-urgent', pct < 30);
            }
            if (secEl) {
                secEl.textContent = `${(remaining / 1000).toFixed(1)}s`;
            }
            if (remaining <= 0) {
                clearInterval(quickOralCountdownInterval);
                quickOralCountdownInterval = null;
                quickOralState.timerExpired = true;
                if (secEl) secEl.textContent = '0.0s';
            }
        }, 80);
    };

    const pauseQuickOralReactionTimer = () => {
        if (quickOralState.reactionStartMs > 0 && quickOralState.reactionMs === 0) {
            quickOralState.reactionMs = Date.now() - quickOralState.reactionStartMs;
        }
        if (quickOralCountdownInterval) {
            clearInterval(quickOralCountdownInterval);
            quickOralCountdownInterval = null;
        }
    };

    const startNewQuickOralChallenge = async () => {
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        stopQuickOralTimersAndAudio();

        quickOralState = {
            status: 'loading',
            prompt: null,
            replaysLeft: 1,
            reactionStartMs: 0,
            reactionMs: 0,
            timerExpired: false,
            userResponse: '',
            evaluation: null
        };
        renderQuickOralPanel();

        try {
            const pools = getQuickOralPools();
            const prompt = await window.generateQuickOralPrompt({
                focusWords: pools.focusWords,
                supportWords: pools.supportWords,
                focusStructures: pools.focusStructures,
                selectedLessons: pools.selectedLabels,
                recentQuestions: quickOralRecentQuestions
            });

            quickOralRecentQuestions.push(prompt.pregunta);
            if (quickOralRecentQuestions.length > 8) quickOralRecentQuestions.shift();

            quickOralState.prompt = prompt;
            quickOralState.status = 'playing';
            renderQuickOralPanel();

            if (window.AppTTS && typeof window.AppTTS.speak === 'function') {
                await window.AppTTS.speak(prompt.pregunta, { rate: 1.0 });
            }

            if (quickOralState.status === 'playing' && quickOralState.prompt === prompt) {
                quickOralState.status = 'answering';
                renderQuickOralPanel();
                startQuickOralCountdown();
                if (!window.AppSTT || !window.AppSTT.isSupported()) {
                    document.getElementById('qo-text-input')?.focus();
                }
            }
        } catch (err) {
            console.error('Quick Oral error:', err);
            quickOralState.status = 'idle';
            renderQuickOralPanel();
            if (typeof showToast === 'function') {
                showToast(err.message || (isEn ? 'Could not generate question' : 'No se pudo generar la pregunta'), 'error');
            }
        }
    };

    const submitQuickOralResponse = async () => {
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        const inputEl = document.getElementById('qo-text-input');
        const answer = (inputEl ? inputEl.value : quickOralState.userResponse || '').trim();

        if (!answer) {
            if (typeof showToast === 'function') {
                showToast(isEn ? 'Speak or type a short answer first.' : 'Habla o escribe una respuesta corta primero.', 'warning');
            }
            return;
        }

        pauseQuickOralReactionTimer();
        if (window.AppSTT && window.AppSTT.isListening()) {
            window.AppSTT.stop();
        }

        quickOralState.userResponse = answer;
        quickOralState.status = 'evaluating';
        renderQuickOralPanel();

        try {
            const evaluation = await window.evaluateQuickOralResponse({
                question: quickOralState.prompt?.pregunta || '',
                userResponse: answer,
                reactionMs: quickOralState.reactionMs || (quickOralTimerSec * 1000),
                targetSeconds: quickOralTimerSec
            });
            quickOralState.evaluation = evaluation;
            quickOralState.status = 'result';
            renderQuickOralPanel();
        } catch (err) {
            console.error('Quick Oral eval error:', err);
            quickOralState.status = 'answering';
            renderQuickOralPanel();
            if (typeof showToast === 'function') {
                showToast(err.message || (isEn ? 'Could not evaluate response' : 'No se pudo evaluar la respuesta'), 'error');
            }
        }
    };

    const renderQuickOralPanel = () => {
        const panel = document.getElementById('quick-oral-container');
        if (!panel) return;
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        const sttSupported = Boolean(window.AppSTT && window.AppSTT.isSupported());
        const lessonsCfg = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons) || { items: [] };
        const tFn = (key) => (typeof I18N !== 'undefined' ? I18N.t(key) : key);

        const lessonsMenuHtml = (typeof window.buildLessonDropdownHtml === 'function')
            ? window.buildLessonDropdownHtml(quickOralLessons, { ...lessonsCfg, allowUnassigned: false }, tFn)
            : `
                <button type="button" class="dropdown-option ${quickOralLessons.includes('todas') ? 'active' : ''}" data-lesson-filter="todas">
                    <span class="dropdown-option-text">${isEn ? 'All' : 'Todas'}</span>
                    <span class="dropdown-check" aria-hidden="true">✓</span>
                </button>
                ${(lessonsCfg.items || []).map(item => `
                    <button type="button" class="dropdown-option ${quickOralLessons.includes(String(item.id)) ? 'active' : ''}" data-lesson-filter="${item.id}">
                        <span class="dropdown-option-text">${item.shortLabel || `B${item.book || 1}L${item.number}`}</span>
                        <span class="dropdown-check" aria-hidden="true">✓</span>
                    </button>
                `).join('')}
            `;

        const speakerSvg = (typeof TTS_SPEAKER_SVG !== 'undefined')
            ? TTS_SPEAKER_SVG
            : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

        const micHeroSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="28" height="28"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;

        const clockSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

        let bodyHtml = '';
        if (quickOralState.status === 'idle') {
            bodyHtml = `
                <div class="qo-stage-card qo-idle-card">
                    <div class="qo-idle-icon">${micHeroSvg}</div>
                    <h3>${isEn ? 'Classroom Quick Response' : 'Pregunta Rápida de Clase'}</h3>
                    <p>${isEn
                        ? 'The AI teacher asks a natural question by audio only (max 1 replay). Respond aloud in Taiwanese Mandarin before the timer runs out.'
                        : 'El profesor IA te hará una pregunta cotidiana solo por audio (máx. 1 repetición). Responde en voz alta antes de que se acabe el tiempo.'}</p>
                    <button type="button" class="btn btn-primary btn-lg" id="btn-qo-start">
                        ${isEn ? 'Start Quick Question' : 'Iniciar Pregunta Rápida'}
                    </button>
                </div>
            `;
        } else if (quickOralState.status === 'loading') {
            bodyHtml = `
                <div class="qo-stage-card qo-loading-card">
                    <div class="exam-spinner"></div>
                    <p>${isEn ? 'The teacher is thinking of a question...' : 'El profesor está formulando una pregunta...'}</p>
                </div>
            `;
        } else if (quickOralState.status === 'playing' || quickOralState.status === 'answering') {
            const isPlaying = quickOralState.status === 'playing';
            const replaysLeft = quickOralState.replaysLeft;
            bodyHtml = `
                <div class="qo-stage-card qo-active-card">
                    <div class="qo-prompt-audio-row">
                        <div class="qo-teacher-status ${isPlaying ? 'is-speaking' : ''}">
                            <span class="qo-wave-dot"></span>
                            <span>${isPlaying
                                ? (isEn ? 'Teacher is speaking...' : 'El profesor está hablando...')
                                : (isEn ? 'Your turn — answer now!' : '¡Tu turno — responde ahora!')}</span>
                        </div>
                        <button type="button" class="btn btn-secondary btn-sm qo-replay-btn" id="btn-qo-replay" ${(isPlaying || replaysLeft <= 0) ? 'disabled' : ''}>
                            ${speakerSvg}
                            <span>${isEn ? 'Replay' : 'Repetir'} (${replaysLeft}/1)</span>
                        </button>
                    </div>

                    <div class="qo-timer-bar-wrap">
                        <div class="qo-timer-track">
                            <div class="qo-timer-fill" id="qo-timer-fill" style="width: 100%;"></div>
                        </div>
                        <span class="qo-timer-sec" id="qo-timer-sec">${quickOralTimerSec.toFixed(1)}s</span>
                    </div>

                    <div class="qo-response-controls">
                        <button type="button" class="qo-mic-btn ${!sttSupported ? 'is-unsupported' : ''}" id="btn-qo-mic" ${isPlaying ? 'disabled' : ''}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22">
                                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                                <line x1="12" y1="19" x2="12" y2="23"/>
                                <line x1="8" y1="23" x2="16" y2="23"/>
                            </svg>
                            <span id="qo-mic-label">${sttSupported
                                ? (isEn ? 'Tap to speak (zh-TW)' : 'Toca para hablar (zh-TW)')
                                : (isEn ? 'Mic unavailable — type below' : 'Micrófono no disponible — escribe abajo')}</span>
                        </button>

                        <div class="qo-text-fallback-row">
                            <input type="text" id="qo-text-input" class="form-control qo-text-input"
                                   placeholder="${isEn ? 'Voice transcript appears here, or type quickly...' : 'Tu voz aparece aquí, o escribe rápido...'}"
                                   value="${(quickOralState.userResponse || '').replace(/"/g, '&quot;')}" ${isPlaying ? 'disabled' : ''}>
                            <button type="button" class="btn btn-primary" id="btn-qo-submit" ${isPlaying ? 'disabled' : ''}>
                                ${isEn ? 'Evaluate' : 'Evaluar'}
                            </button>
                        </div>
                    </div>
                </div>
            `;
        } else if (quickOralState.status === 'evaluating') {
            bodyHtml = `
                <div class="qo-stage-card qo-loading-card">
                    <div class="exam-spinner"></div>
                    <p>${isEn ? 'Evaluating communicative fluency...' : 'Evaluando fluidez comunicativa...'}</p>
                </div>
            `;
        } else if (quickOralState.status === 'result') {
            const ev = quickOralState.evaluation || {};
            const pr = quickOralState.prompt || {};
            const secStr = quickOralState.reactionMs > 0 ? `${(quickOralState.reactionMs / 1000).toFixed(1)}s` : `${quickOralTimerSec}s`;
            const verdictKey = (ev.veredicto || 'comprensible').toLowerCase();
            const verdictMeta = verdictKey === 'natural'
                ? { cls: 'verdict-natural', label: isEn ? 'Natural & Fluent' : 'Natural y Fluida' }
                : verdictKey === 'ajustar'
                    ? { cls: 'verdict-adjust', label: isEn ? 'Needs Adjustment' : 'Por Ajustar' }
                    : { cls: 'verdict-clear', label: isEn ? 'Clear & Understandable' : 'Comprensible' };

            bodyHtml = `
                <div class="qo-stage-card qo-result-card">
                    <div class="qo-result-top">
                        <span class="qo-verdict-badge ${verdictMeta.cls}">${verdictMeta.label}</span>
                        <span class="qo-reaction-badge">${clockSvg} ${secStr}</span>
                    </div>

                    <div class="qo-reveal-section">
                        <div class="qo-block-label">${isEn ? 'Teacher asked' : 'Pregunta del profesor'}</div>
                        <div class="qo-reveal-line">
                            <button type="button" class="tts-btn tts-btn-inline" data-tts-text="${(pr.pregunta || '').replace(/"/g, '&quot;')}" data-tts-rate="1" aria-label="Escuchar">${speakerSvg}</button>
                            <span class="qo-hanzi">${pr.pregunta || ''}</span>
                        </div>
                        ${pr.pinyin ? `<div class="qo-pinyin">${pr.pinyin}</div>` : ''}
                        ${pr.traduccion ? `<div class="qo-trans">${pr.traduccion}</div>` : ''}
                    </div>

                    <div class="qo-reveal-section">
                        <div class="qo-block-label">${isEn ? 'Your response' : 'Tu respuesta'}</div>
                        <div class="qo-hanzi">${quickOralState.userResponse}</div>
                    </div>

                    ${ev.feedback ? `
                        <div class="qo-feedback-box">
                            <p>${ev.feedback}</p>
                        </div>
                    ` : ''}

                    ${ev.respuesta_natural ? `
                        <div class="qo-reveal-section qo-suggested-section">
                            <div class="qo-block-label">${isEn ? 'Natural Taiwanese phrasing' : 'Forma natural en Taiwán'}</div>
                            <div class="qo-reveal-line">
                                <button type="button" class="tts-btn tts-btn-inline" data-tts-text="${(ev.respuesta_natural || '').replace(/"/g, '&quot;')}" data-tts-rate="1" aria-label="Escuchar">${speakerSvg}</button>
                                <span class="qo-hanzi">${ev.respuesta_natural}</span>
                            </div>
                            ${ev.pinyin_natural ? `<div class="qo-pinyin">${ev.pinyin_natural}</div>` : ''}
                        </div>
                    ` : ''}

                    <div class="qo-result-actions">
                        <button type="button" class="btn btn-primary" id="btn-qo-next">
                            ${isEn ? 'Next Question →' : 'Siguiente Pregunta →'}
                        </button>
                    </div>
                </div>
            `;
        }

        panel.innerHTML = `
            <div class="qo-toolbar">
                <div class="qo-toolbar-left">
                    <div class="filter-dropdown" data-dropdown="quick-oral-lessons">
                        <button type="button" class="filter-dropdown-trigger filter-dropdown-trigger-sm" aria-expanded="false">
                            <span class="trigger-label">${isEn ? 'Lessons' : 'Lecciones'}</span>
                            <span class="trigger-badge" style="display:none;"></span>
                            <svg class="trigger-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>
                        <div class="filter-dropdown-menu" id="quick-oral-lesson-chips">${lessonsMenuHtml}</div>
                    </div>
                </div>

                <div class="qo-toolbar-right">
                    <div class="qo-timer-pills" role="group" aria-label="Tiempo de reacción">
                        ${[5, 8, 12].map(sec => `
                            <button type="button" class="qo-timer-pill ${quickOralTimerSec === sec ? 'active' : ''}" data-qo-sec="${sec}">${sec}s</button>
                        `).join('')}
                    </div>

                    ${quickOralState.status !== 'idle' ? `
                        <button type="button" class="btn btn-secondary btn-sm" id="btn-qo-new-top">
                            ${isEn ? 'New' : 'Nueva'}
                        </button>
                    ` : ''}
                </div>
            </div>

            ${bodyHtml}
        `;

        if (typeof window.updateDropdownTriggerState === 'function') {
            window.updateDropdownTriggerState('quick-oral-lessons', quickOralLessons, 'todas');
        }

        panel.querySelector('#quick-oral-lesson-chips')?.addEventListener('click', (e) => {
            if (typeof window.toggleLessonOrBookFilter === 'function') {
                const next = window.toggleLessonOrBookFilter(quickOralLessons, e.target, 'todas');
                if (!next) return;
                quickOralLessons = next;
                quickOralBooks = ['todos'];
                renderQuickOralPanel();
                return;
            }
            const opt = e.target.closest('.dropdown-option');
            if (!opt) return;
            const val = opt.dataset.lessonFilter || 'todas';
            if (val === 'todas') {
                quickOralLessons = ['todas'];
            } else {
                let next = quickOralLessons.filter(l => l !== 'todas');
                next = next.includes(val) ? next.filter(l => l !== val) : [...next, val];
                quickOralLessons = next.length > 0 ? next : ['todas'];
            }
            quickOralBooks = ['todos'];
            renderQuickOralPanel();
        });

        panel.querySelectorAll('.qo-timer-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                quickOralTimerSec = parseInt(pill.dataset.qoSec, 10) || 8;
                renderQuickOralPanel();
            });
        });

        panel.querySelector('#btn-qo-start')?.addEventListener('click', startNewQuickOralChallenge);
        panel.querySelector('#btn-qo-new-top')?.addEventListener('click', startNewQuickOralChallenge);
        panel.querySelector('#btn-qo-next')?.addEventListener('click', startNewQuickOralChallenge);

        panel.querySelector('#btn-qo-replay')?.addEventListener('click', async () => {
            if (quickOralState.replaysLeft <= 0 || !quickOralState.prompt) return;
            quickOralState.replaysLeft--;
            const btn = panel.querySelector('#btn-qo-replay');
            if (btn) {
                btn.disabled = true;
                btn.innerHTML = `${speakerSvg}<span>${isEn ? 'Replay' : 'Repetir'} (0/1)</span>`;
            }
            if (window.AppTTS) {
                await window.AppTTS.speak(quickOralState.prompt.pregunta, { rate: 1.0 });
            }
        });

        const textInput = panel.querySelector('#qo-text-input');
        if (textInput) {
            textInput.addEventListener('input', () => {
                quickOralState.userResponse = textInput.value;
                if (textInput.value.trim().length > 0) pauseQuickOralReactionTimer();
            });
            textInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    submitQuickOralResponse();
                }
            });
        }

        const micBtn = panel.querySelector('#btn-qo-mic');
        if (micBtn && sttSupported) {
            micBtn.addEventListener('click', () => {
                if (window.AppSTT.isListening()) {
                    window.AppSTT.stop();
                    return;
                }
                pauseQuickOralReactionTimer();
                const labelEl = panel.querySelector('#qo-mic-label');
                window.AppSTT.start({
                    lang: 'zh-TW',
                    onStart: () => {
                        micBtn.classList.add('is-recording');
                        if (labelEl) labelEl.textContent = isEn ? 'Listening... tap to stop' : 'Escuchando... toca para detener';
                    },
                    onInterim: (txt) => {
                        quickOralState.userResponse = txt;
                        if (textInput) textInput.value = txt;
                    },
                    onResult: (finalTxt) => {
                        quickOralState.userResponse = finalTxt;
                        if (textInput) textInput.value = finalTxt;
                    },
                    onError: (_code, msg) => {
                        micBtn.classList.remove('is-recording');
                        if (labelEl) labelEl.textContent = isEn ? 'Tap to speak (zh-TW)' : 'Toca para hablar (zh-TW)';
                        if (typeof showToast === 'function') showToast(msg, 'warning');
                    },
                    onEnd: () => {
                        micBtn.classList.remove('is-recording');
                        if (labelEl) labelEl.textContent = isEn ? 'Tap to speak (zh-TW)' : 'Toca para hablar (zh-TW)';
                    }
                });
            });
        }

        panel.querySelector('#btn-qo-submit')?.addEventListener('click', submitQuickOralResponse);
    };

    if (typeof window !== 'undefined') {
        window.renderQuickOralPanel = renderQuickOralPanel;
        window.stopQuickOralTimersAndAudio = stopQuickOralTimersAndAudio;
    }
})();
