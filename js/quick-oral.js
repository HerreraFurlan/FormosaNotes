/**
 * =====================================================
 * Formosa Notes — js/quick-oral.js
 * Sección "Conversación" (Charla Rápida Aleatoria en Taiwán)
 * - Motor principal: Gemini Live API (WebSocket audio nativo 16kHz/24kHz + Ephemeral Token)
 * - Fallback automático: Modo Turnos Rápidos (gemini-3.5-flash-lite + AppSTT + AppTTS zh-TW)
 * - Banco local de 20 escenarios aleatorios de Taiwán (0 tokens)
 * - Duración configurable: 1 min (4 turnos) / 2 min (6 turnos)
 * - Subtítulos ocultos por defecto con botón "Ver texto"
 * - 1 sola evaluación pedagógica compacta al finalizar
 * =====================================================
 */

(() => {
    const CONVERSATION_SCENARIOS = [
        { id: 'tea_shop', minLesson: 1, titleEs: 'En una tienda de té en Taipéi', titleEn: 'At a Taipei Tea Shop', aiRoleEs: 'Empleado amable de una tienda de bebidas', aiRoleEn: 'Friendly tea shop staff', goalEs: 'Ayudar al cliente a pedir una bebida.', goalEn: 'Help the customer order a drink.' },
        { id: 'first_meet', minLesson: 1, titleEs: 'Conociendo a un compañero nuevo', titleEn: 'Meeting a New Classmate', aiRoleEs: 'Estudiante taiwanés en tu misma clase', aiRoleEn: 'Taiwanese classmate', goalEs: 'Presentarse y preguntar de dónde es y qué estudia.', goalEn: 'Introduce each other and ask about background.' },
        { id: 'coffee_break', minLesson: 1, titleEs: 'Pausa para café en la universidad', titleEn: 'Coffee Break on Campus', aiRoleEs: 'Amigo de la universidad', aiRoleEn: 'University friend', goalEs: 'Charlar brevemente sobre qué tomar y cómo va el día.', goalEn: 'Chat briefly about drinks and how the day is going.' },
        { id: 'family_chat', minLesson: 2, titleEs: 'Hablando de la familia', titleEn: 'Talking About Family', aiRoleEs: 'Amigo curioso de Taiwán', aiRoleEn: 'Curious Taiwanese friend', goalEs: 'Conversar sobre cuántos son en la familia y qué hacen.', goalEn: 'Chat about family members.' },
        { id: 'photo_album', minLesson: 2, titleEs: 'Viendo una foto en el celular', titleEn: 'Looking at a Phone Photo', aiRoleEs: 'Compañero mirando tus fotos', aiRoleEn: 'Classmate looking at your photos', goalEs: 'Preguntar quiénes aparecen en la foto y qué les gusta hacer.', goalEn: 'Ask who is in the photo and what they like.' },
        { id: 'weekend_plans', minLesson: 3, titleEs: 'Planes para el fin de semana', titleEn: 'Weekend Plans', aiRoleEs: 'Amigo que te invita a salir', aiRoleEn: 'Friend inviting you out', goalEs: 'Acordar qué actividad hacer este fin de semana.', goalEn: 'Decide what to do this weekend.' },
        { id: 'hobby_talk', minLesson: 3, titleEs: 'Pasatiempos y tiempo libre', titleEn: 'Hobbies & Free Time', aiRoleEs: 'Compañero de intercambio de idiomas', aiRoleEn: 'Language exchange partner', goalEs: 'Descubrir qué les gusta hacer después de clase.', goalEn: 'Discover hobbies after class.' },
        { id: 'night_market', minLesson: 4, titleEs: 'En el mercado nocturno', titleEn: 'At the Night Market', aiRoleEs: 'Amigo paseando contigo por el mercado nocturno', aiRoleEn: 'Friend strolling through a night market', goalEs: 'Decidir qué comida o bebida comprar.', goalEn: 'Decide what food or drink to buy.' },
        { id: 'seven_eleven', minLesson: 4, titleEs: 'Comprando en un 7-Eleven', titleEn: 'Shopping at 7-Eleven', aiRoleEs: 'Cajero de tienda de conveniencia en Taiwán', aiRoleEn: 'Convenience store cashier in Taiwan', goalEs: 'Atender una compra rápida y preguntar si necesita bolsa o recibo.', goalEn: 'Handle a quick purchase.' },
        { id: 'restaurant_order', minLesson: 5, titleEs: 'Almorzando en un restaurante local', titleEn: 'Lunch at a Local Restaurant', aiRoleEs: 'Mesero de un restaurante de fideos en Taiwán', aiRoleEn: 'Server at a Taiwanese noodle shop', goalEs: 'Tomar el pedido de comida y bebida.', goalEn: 'Take a food and drink order.' },
        { id: 'spicy_food', minLesson: 5, titleEs: 'Recomendando comida de Taiwán', titleEn: 'Recommending Taiwanese Food', aiRoleEs: 'Amigo taiwanés recomendando platos', aiRoleEn: 'Taiwanese friend recommending dishes', goalEs: 'Preguntar gustos de comida y recomendar un plato.', goalEn: 'Ask about food preferences and recommend a dish.' },
        { id: 'directions_mrt', minLesson: 6, titleEs: 'Buscando la estación de MRT', titleEn: 'Finding the MRT Station', aiRoleEs: 'Transeúnte amable en Taipéi', aiRoleEn: 'Helpful passerby in Taipei', goalEs: 'Dar indicaciones sencillas para llegar a la estación.', goalEn: 'Give simple directions to the station.' },
        { id: 'meeting_time', minLesson: 6, titleEs: 'Quedando a una hora para estudiar', titleEn: 'Setting a Time to Study', aiRoleEs: 'Compañero organizando una sesión de estudio', aiRoleEn: 'Classmate planning a study session', goalEs: 'Acordar hora y lugar para verse mañana.', goalEn: 'Agree on time and place to meet tomorrow.' },
        { id: 'daily_routine', minLesson: 7, titleEs: 'Rutina de clases y horarios', titleEn: 'Class Schedule & Routine', aiRoleEs: 'Amigo preguntando por tu horario', aiRoleEn: 'Friend asking about your schedule', goalEs: 'Hablar de a qué hora te levantas y cuándo tienes clase.', goalEn: 'Chat about wake-up time and class schedule.' },
        { id: 'late_friend', minLesson: 7, titleEs: 'Esperando a un amigo', titleEn: 'Waiting for a Friend', aiRoleEs: 'Amigo que acaba de llegar tarde', aiRoleEn: 'Friend who just arrived late', goalEs: 'Disculparse y decidir a dónde ir ahora.', goalEn: 'Apologize and decide where to go next.' },
        { id: 'travel_hsr', minLesson: 8, titleEs: 'Viajando en tren de alta velocidad', titleEn: 'Taking the High-Speed Rail', aiRoleEs: 'Amigo planeando un viaje a Tainan o Kaohsiung', aiRoleEn: 'Friend planning a trip south', goalEs: 'Elegir transporte (高鐵/火車) y qué visitar.', goalEn: 'Choose transport and places to visit.' },
        { id: 'commute_taipei', minLesson: 8, titleEs: 'Cómo llegar a la escuela', titleEn: 'Commuting to School', aiRoleEs: 'Compañero hablando del transporte diario', aiRoleEn: 'Classmate chatting about daily commute', goalEs: 'Comparar MRT, autobús o caminar y cuánto tarda.', goalEn: 'Compare MRT, bus, or walking and travel time.' },
        { id: 'weather_trip', minLesson: 9, titleEs: 'Clima y planes al aire libre', titleEn: 'Weather & Outdoor Plans', aiRoleEs: 'Amigo revisando el clima antes de salir', aiRoleEn: 'Friend checking weather before going out', goalEs: 'Comentar el clima y decidir si ir al parque o a un café.', goalEn: 'Discuss the weather and adjust plans.' },
        { id: 'taiwan_seasons', minLesson: 9, titleEs: 'Verano e invierno en Taiwán', titleEn: 'Summer & Winter in Taiwan', aiRoleEs: 'Amigo local charlando sobre el clima', aiRoleEn: 'Local friend chatting about seasons', goalEs: 'Comparar el clima de Taiwán con el de tu país.', goalEn: 'Compare Taiwan weather with your home country.' },
        { id: 'gift_shopping', minLesson: 4, titleEs: 'Comprando un recuerdo', titleEn: 'Buying a Souvenir', aiRoleEs: 'Vendedor en una tienda de regalos en Taiwán', aiRoleEn: 'Gift shop clerk in Taiwan', goalEs: 'Ayudar a elegir un regalo y hablar del precio.', goalEn: 'Help choose a gift and discuss price.' }
    ];

    let convBooks = ['todos'];
    let convLessons = ['todas'];
    let convDurationMode = 'short'; // 'short' (1 min / 4 turnos) | 'long' (2 min / 6 turnos)
    let convRecentScenarioIds = [];

    // Estado principal de la sesión de conversación
    let convState = {
        status: 'idle', // 'idle' | 'connecting' | 'active' | 'evaluating' | 'summary'
        engine: 'live', // 'live' | 'turns'
        scenario: null,
        transcript: [], // [{ role: 'ai'|'user', text: string }]
        showTranscript: false,
        showHint: false,
        currentHint: '',
        isMuted: false,
        aiSpeaking: false,
        userThinking: false,
        remainingSec: 60,
        maxTurns: 4,
        liveStatusText: '',
        evaluation: null
    };

    // Recursos en vivo (WebSocket + Web Audio + Timer)
    let liveWs = null;
    let liveMicStream = null;
    let liveInputCtx = null;
    let liveInputNode = null;
    let liveOutputCtx = null;
    let liveNextPlayTime = 0;
    let liveActiveSources = [];
    let liveCountdownTimer = null;
    let livePendingUserText = '';
    let livePendingAiText = '';
    let convRunId = 0;

    const getDurationConfig = () => {
        return convDurationMode === 'long'
            ? { seconds: 120, turns: 8 }
            : { seconds: 60, turns: 4 };
    };

    // ---------------------------------------------------------
    // Utilidades de Audio PCM (Base64 <-> Int16 / Float32)
    // ---------------------------------------------------------
    const int16ToBase64 = (int16Array) => {
        const bytes = new Uint8Array(int16Array.buffer, int16Array.byteOffset, int16Array.byteLength);
        let binary = '';
        const chunk = 0x8000;
        for (let i = 0; i < bytes.length; i += chunk) {
            binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
        }
        return btoa(binary);
    };

    const base64ToInt16 = (b64) => {
        const binary = atob(b64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return new Int16Array(bytes.buffer);
    };

    const downsampleFloat32ToInt16 = (float32, inputRate, targetRate = 16000) => {
        if (!float32 || float32.length === 0) return new Int16Array(0);
        if (inputRate === targetRate) {
            const out = new Int16Array(float32.length);
            for (let i = 0; i < float32.length; i++) {
                const s = Math.max(-1, Math.min(1, float32[i]));
                out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
            }
            return out;
        }
        const ratio = inputRate / targetRate;
        const newLen = Math.round(float32.length / ratio);
        const out = new Int16Array(newLen);
        let offsetResult = 0;
        let offsetBuffer = 0;
        while (offsetResult < newLen) {
            const nextOffset = Math.round((offsetResult + 1) * ratio);
            let accum = 0;
            let count = 0;
            for (let i = offsetBuffer; i < nextOffset && i < float32.length; i++) {
                accum += float32[i];
                count++;
            }
            const sample = count > 0 ? Math.max(-1, Math.min(1, accum / count)) : 0;
            out[offsetResult] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
            offsetResult++;
            offsetBuffer = nextOffset;
        }
        return out;
    };

    const stopLivePlayback = () => {
        liveActiveSources.forEach(src => {
            try { src.stop(); } catch (_) {}
        });
        liveActiveSources = [];
        if (liveOutputCtx) {
            liveNextPlayTime = liveOutputCtx.currentTime;
        }
        convState.aiSpeaking = false;
    };

    const playPcm24kChunk = (base64Pcm) => {
        try {
            if (!liveOutputCtx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                liveOutputCtx = new AudioCtx({ sampleRate: 24000 });
            }
            if (liveOutputCtx.state === 'suspended') {
                liveOutputCtx.resume();
            }
            const pcm16 = base64ToInt16(base64Pcm);
            if (pcm16.length === 0) return;

            const audioBuf = liveOutputCtx.createBuffer(1, pcm16.length, 24000);
            const chData = audioBuf.getChannelData(0);
            for (let i = 0; i < pcm16.length; i++) {
                chData[i] = pcm16[i] / 32768;
            }

            const src = liveOutputCtx.createBufferSource();
            src.buffer = audioBuf;
            src.connect(liveOutputCtx.destination);

            const now = liveOutputCtx.currentTime;
            if (liveNextPlayTime < now) liveNextPlayTime = now + 0.02;
            src.start(liveNextPlayTime);
            liveNextPlayTime += audioBuf.duration;

            liveActiveSources.push(src);
            convState.aiSpeaking = true;
            updateLiveVisualIndicators();

            src.onended = () => {
                liveActiveSources = liveActiveSources.filter(s => s !== src);
                if (liveActiveSources.length === 0) {
                    convState.aiSpeaking = false;
                    updateLiveVisualIndicators();
                }
            };
        } catch (err) {
            console.warn('PCM playback warning:', err);
        }
    };

    const cleanupLiveResources = () => {
        if (liveCountdownTimer) {
            clearInterval(liveCountdownTimer);
            liveCountdownTimer = null;
        }
        stopLivePlayback();
        if (liveInputNode) {
            try { liveInputNode.disconnect(); } catch (_) {}
            liveInputNode = null;
        }
        if (liveInputCtx) {
            try { liveInputCtx.close(); } catch (_) {}
            liveInputCtx = null;
        }
        if (liveMicStream) {
            liveMicStream.getTracks().forEach(t => { try { t.stop(); } catch (_) {} });
            liveMicStream = null;
        }
        if (liveOutputCtx) {
            try { liveOutputCtx.close(); } catch (_) {}
            liveOutputCtx = null;
        }
        if (liveWs) {
            try {
                liveWs.onclose = null;
                liveWs.onerror = null;
                liveWs.onmessage = null;
                liveWs.close();
            } catch (_) {}
            liveWs = null;
        }
        liveNextPlayTime = 0;
        livePendingUserText = '';
        livePendingAiText = '';
    };

    const stopQuickOralTimersAndAudio = () => {
        convRunId += 1;
        cleanupLiveResources();
        if (window.AppTTS && typeof window.AppTTS.stop === 'function') {
            window.AppTTS.stop();
        }
        if (window.AppSTT && typeof window.AppSTT.abort === 'function') {
            window.AppSTT.abort();
        }
    };

    // ---------------------------------------------------------
    // Pools de vocabulario y selección aleatoria de escenarios (0 tokens)
    // ---------------------------------------------------------
    const getConversationPools = () => {
        const allWords = typeof getAllWords === 'function' ? getAllWords() : [];
        const allStructs = typeof getAllStructures === 'function' ? getAllStructures() : [];

        const bookFilteredWords = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesBookFilter === 'function')
            ? allWords.filter(w => APP_CONFIG.matchesBookFilter(w, convBooks))
            : allWords;
        const bookFilteredStructs = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.matchesBookFilter === 'function')
            ? allStructs.filter(s => APP_CONFIG.matchesBookFilter(s, convBooks))
            : allStructs;

        const isAllLessons = convLessons.includes('todas') || convLessons.length === 0;
        if (isAllLessons) {
            return {
                focusWords: bookFilteredWords.length > 0 ? bookFilteredWords : allWords,
                supportWords: [],
                focusStructures: bookFilteredStructs.length > 0 ? bookFilteredStructs : allStructs,
                selectedLabels: ['L1–L9+'],
                maxLesson: 9
            };
        }

        const selectedNums = convLessons.map(Number).filter(n => !Number.isNaN(n));
        const maxNum = selectedNums.length > 0 ? Math.max(...selectedNums) : 9;
        const focusWords = bookFilteredWords.filter(w => APP_CONFIG.matchesLessonFilter(w, convLessons));
        const supportWords = bookFilteredWords.filter(w => {
            const n = Number(w.leccion);
            return n && n <= maxNum && !selectedNums.includes(n);
        });
        const focusStructures = bookFilteredStructs.filter(s => APP_CONFIG.matchesLessonFilter(s, convLessons));

        return {
            focusWords: focusWords.length > 0 ? focusWords : bookFilteredWords,
            supportWords,
            focusStructures: focusStructures.length > 0 ? focusStructures : bookFilteredStructs,
            selectedLabels: selectedNums.map(n => `L${n}`),
            maxLesson: maxNum
        };
    };

    const pickRandomScenario = (maxLesson = 9) => {
        const eligible = CONVERSATION_SCENARIOS.filter(s => s.minLesson <= maxLesson);
        const pool = eligible.length > 0 ? eligible : CONVERSATION_SCENARIOS;
        const fresh = pool.filter(s => !convRecentScenarioIds.includes(s.id));
        const candidates = fresh.length > 0 ? fresh : pool;
        const chosen = candidates[Math.floor(Math.random() * candidates.length)];
        convRecentScenarioIds.push(chosen.id);
        if (convRecentScenarioIds.length > 8) convRecentScenarioIds.shift();
        return chosen;
    };

    const pushTranscriptLine = (role, text) => {
        const clean = String(text || '').trim();
        if (!clean) return;
        const last = convState.transcript[convState.transcript.length - 1];
        if (last && last.role === role) {
            last.text = `${last.text} ${clean}`.trim();
        } else {
            convState.transcript.push({ role, text: clean });
        }
        updateTranscriptBoxDOM();
    };

    const flushLivePendingTranscripts = () => {
        if (livePendingUserText.trim()) {
            pushTranscriptLine('user', livePendingUserText);
            livePendingUserText = '';
        }
        if (livePendingAiText.trim()) {
            pushTranscriptLine('ai', livePendingAiText);
            livePendingAiText = '';
        }
    };

    // ---------------------------------------------------------
    // Motor 1: Gemini Live API (WebSocket + AudioWorklet + Token Efímero)
    // ---------------------------------------------------------
    const requestLiveToken = async () => {
        const localKey = typeof getGeminiApiKey === 'function' ? getGeminiApiKey() : null;
        const isLocalFile = window.location.protocol === 'file:';

        if (!isLocalFile) {
            try {
                const headers = { 'Content-Type': 'application/json' };
                if (localKey) headers['x-gemini-key'] = localKey;
                const res = await fetch('/api/live-token', { method: 'POST', headers });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.token) {
                        return {
                            mode: 'ephemeral',
                            token: data.token,
                            models: Array.isArray(data.models) && data.models.length > 0
                                ? data.models
                                : ['gemini-2.5-flash-native-audio-latest', 'gemini-3.1-flash-live-preview', 'gemini-4-live']
                        };
                    }
                }
            } catch (err) {
                console.warn('/api/live-token no disponible:', err.message);
            }
        }

        if (localKey) {
            return {
                mode: 'direct',
                key: localKey,
                models: ['gemini-2.5-flash-native-audio-latest', 'gemini-3.1-flash-live-preview', 'gemini-4-live']
            };
        }

        throw new Error('No se pudo obtener token para Gemini Live API.');
    };

    const startMicStreamingToWs = async (ws) => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error('Micrófono no soportado en este navegador.');
        }

        liveMicStream = await navigator.mediaDevices.getUserMedia({
            audio: {
                channelCount: 1,
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
            }
        });

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        liveInputCtx = new AudioCtx();
        if (liveInputCtx.state === 'suspended') {
            await liveInputCtx.resume();
        }
        const source = liveInputCtx.createMediaStreamSource(liveMicStream);
        const inputRate = liveInputCtx.sampleRate;

        const sendFloatChunk = (floatChunk) => {
            if (!ws || ws.readyState !== WebSocket.OPEN || convState.isMuted) return;
            const pcm16 = downsampleFloat32ToInt16(floatChunk, inputRate, 16000);
            if (pcm16.length === 0) return;
            ws.send(JSON.stringify({
                realtimeInput: {
                    audio: {
                        mimeType: 'audio/pcm;rate=16000',
                        data: int16ToBase64(pcm16)
                    }
                }
            }));
        };

        // Intentar AudioWorklet moderno (inline Blob); fallback seguro a ScriptProcessorNode
        if (liveInputCtx.audioWorklet && typeof Blob !== 'undefined') {
            try {
                const workletCode = `
                    class PcmCaptureProcessor extends AudioWorkletProcessor {
                        constructor() { super(); this._buf = []; this._size = 2048; }
                        process(inputs) {
                            const ch = inputs[0] && inputs[0][0];
                            if (ch) {
                                for (let i = 0; i < ch.length; i++) this._buf.push(ch[i]);
                                if (this._buf.length >= this._size) {
                                    this.port.postMessage(new Float32Array(this._buf));
                                    this._buf = [];
                                }
                            }
                            return true;
                        }
                    }
                    registerProcessor('pcm-capture-processor', PcmCaptureProcessor);
                `;
                const blobUrl = URL.createObjectURL(new Blob([workletCode], { type: 'application/javascript' }));
                await liveInputCtx.audioWorklet.addModule(blobUrl);
                URL.revokeObjectURL(blobUrl);

                const workletNode = new AudioWorkletNode(liveInputCtx, 'pcm-capture-processor');
                workletNode.port.onmessage = (ev) => sendFloatChunk(ev.data);
                source.connect(workletNode);
                liveInputNode = workletNode;
                return;
            } catch (workletErr) {
                console.warn('AudioWorklet fallback a ScriptProcessor:', workletErr.message);
            }
        }

        const processor = liveInputCtx.createScriptProcessor(4096, 1, 1);
        processor.onaudioprocess = (ev) => {
            sendFloatChunk(ev.inputBuffer.getChannelData(0));
        };
        source.connect(processor);
        processor.connect(liveInputCtx.destination);
        liveInputNode = processor;
    };

    const connectLiveWebSocket = ({ authInfo, modelName, systemPrompt, runId }) => {
        return new Promise((resolve, reject) => {
            const wsUrl = authInfo.mode === 'ephemeral'
                ? `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(authInfo.token)}`
                : `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=${encodeURIComponent(authInfo.key)}`;

            const ws = new WebSocket(wsUrl);
            let settled = false;
            const timeoutId = setTimeout(() => {
                if (!settled) {
                    settled = true;
                    try { ws.close(); } catch (_) {}
                    reject(new Error('Tiempo de espera agotado al conectar con Gemini Live.'));
                }
            }, 6500);

            ws.onopen = () => {
                const is25Model = String(modelName || '').toLowerCase().startsWith('gemini-2.5');
                const setupMsg = {
                    setup: {
                        model: `models/${modelName}`,
                        generationConfig: {
                            responseModalities: ['AUDIO'],
                            speechConfig: {
                                voiceConfig: {
                                    prebuiltVoiceConfig: { voiceName: 'Aoede' }
                                }
                            },
                            ...(is25Model ? { thinkingConfig: { thinkingBudget: 0 } } : {})
                        },
                        realtimeInputConfig: {
                            automaticActivityDetection: {
                                endOfSpeechSensitivity: 'END_SENSITIVITY_HIGH',
                                silenceDurationMs: 500
                            }
                        },
                        inputAudioTranscription: {},
                        outputAudioTranscription: {},
                        systemInstruction: {
                            parts: [{ text: systemPrompt }]
                        }
                    }
                };
                ws.send(JSON.stringify(setupMsg));
            };

            ws.onmessage = async (event) => {
                if (runId !== convRunId) return;
                let textData = event.data;
                if (textData instanceof Blob) {
                    textData = await textData.text();
                }
                let msg;
                try {
                    msg = JSON.parse(textData);
                } catch (_) {
                    return;
                }

                if (msg.setupComplete && !settled) {
                    settled = true;
                    clearTimeout(timeoutId);
                    resolve(ws);
                    return;
                }

                const sc = msg.serverContent;
                if (!sc) return;

                if (sc.interrupted) {
                    stopLivePlayback();
                    if (livePendingAiText.trim()) {
                        pushTranscriptLine('ai', livePendingAiText);
                        livePendingAiText = '';
                    }
                }

                if (sc.inputTranscription && sc.inputTranscription.text) {
                    livePendingUserText += sc.inputTranscription.text;
                }
                if (sc.outputTranscription && sc.outputTranscription.text) {
                    if (livePendingUserText.trim()) {
                        pushTranscriptLine('user', livePendingUserText);
                        livePendingUserText = '';
                    }
                    livePendingAiText += sc.outputTranscription.text;
                }

                if (sc.modelTurn && Array.isArray(sc.modelTurn.parts)) {
                    sc.modelTurn.parts.forEach(part => {
                        if (part.inlineData && part.inlineData.data && String(part.inlineData.mimeType || '').includes('audio/pcm')) {
                            playPcm24kChunk(part.inlineData.data);
                        }
                    });
                }

                if (sc.turnComplete) {
                    flushLivePendingTranscripts();
                }
            };

            ws.onerror = () => {
                if (!settled) {
                    settled = true;
                    clearTimeout(timeoutId);
                    reject(new Error(`Error de conexión WebSocket (${modelName}).`));
                }
            };

            ws.onclose = (ev) => {
                if (!settled) {
                    settled = true;
                    clearTimeout(timeoutId);
                    reject(new Error(`Sesión cerrada antes de iniciar (${ev.code}).`));
                } else if (runId === convRunId && convState.status === 'active') {
                    finishConversation();
                }
            };
        });
    };

    const startLiveConversation = async (pools, scenario, runId) => {
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        const dur = getDurationConfig();
        const authInfo = await requestLiveToken();
        if (runId !== convRunId) return;

        const systemPrompt = window.buildConversationSystemPrompt({
            scenario,
            focusWords: pools.focusWords,
            supportWords: pools.supportWords,
            focusStructures: pools.focusStructures,
            selectedLessons: pools.selectedLabels
        });

        let connectedWs = null;
        let lastErr = null;
        for (const modelName of authInfo.models) {
            try {
                connectedWs = await connectLiveWebSocket({ authInfo, modelName, systemPrompt, runId });
                break;
            } catch (err) {
                lastErr = err;
                console.warn(`Live model ${modelName} falló:`, err.message);
                // Si el token efímero era single-use y falló el handshake, pedir otro para el siguiente candidato
                if (authInfo.mode === 'ephemeral' && modelName !== authInfo.models[authInfo.models.length - 1]) {
                    try {
                        const fresh = await requestLiveToken();
                        authInfo.token = fresh.token;
                    } catch (_) {
                        break;
                    }
                }
            }
        }

        if (!connectedWs) {
            throw lastErr || new Error('No se pudo conectar con Gemini Live API.');
        }

        if (runId !== convRunId) {
            try { connectedWs.close(); } catch (_) {}
            return;
        }

        liveWs = connectedWs;
        await startMicStreamingToWs(liveWs);

        convState.engine = 'live';
        convState.status = 'active';
        convState.remainingSec = dur.seconds;
        convState.isMuted = false;
        convState.liveStatusText = isEn ? 'Live voice active' : 'Voz en vivo activa';
        renderQuickOralPanel();

        // Pedir a la IA que salude primero en personaje
        liveWs.send(JSON.stringify({
            clientContent: {
                turns: [{
                    role: 'user',
                    parts: [{ text: 'Start the roleplay now with a short, friendly greeting in Taiwanese Traditional Mandarin.' }]
                }],
                turnComplete: true
            }
        }));

        // Cuenta regresiva protectora anti-fuga de tokens (1 min / 2 min)
        liveCountdownTimer = setInterval(() => {
            if (runId !== convRunId || convState.status !== 'active') {
                clearInterval(liveCountdownTimer);
                return;
            }
            convState.remainingSec = Math.max(0, convState.remainingSec - 1);
            const timerEl = document.getElementById('conv-live-timer');
            if (timerEl) {
                const m = Math.floor(convState.remainingSec / 60);
                const s = String(convState.remainingSec % 60).padStart(2, '0');
                timerEl.textContent = `${m}:${s}`;
            }
            if (convState.remainingSec <= 0) {
                clearInterval(liveCountdownTimer);
                liveCountdownTimer = null;
                finishConversation();
            }
        }, 1000);
    };

    // ---------------------------------------------------------
    // Motor 2 (Fallback automático o elección manual): Turnos Rápidos
    // ---------------------------------------------------------
    const runNextTurnBasedReply = async (pools, runId) => {
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        convState.userThinking = true;
        renderQuickOralPanel();

        try {
            const turn = await window.continueQuickConversationTurn({
                scenario: convState.scenario,
                focusWords: pools.focusWords,
                supportWords: pools.supportWords,
                focusStructures: pools.focusStructures,
                selectedLessons: pools.selectedLabels,
                history: convState.transcript,
                maxTurns: convState.maxTurns
            });
            if (runId !== convRunId) return;

            convState.userThinking = false;
            convState.currentHint = turn.hint || '';
            convState.showHint = false;
            pushTranscriptLine('ai', turn.reply);
            convState.aiSpeaking = true;
            renderQuickOralPanel();

            if (window.AppTTS && typeof window.AppTTS.speak === 'function') {
                await window.AppTTS.speak(turn.reply, { rate: 1.0 });
            }
            if (runId !== convRunId) return;

            convState.aiSpeaking = false;
            if (turn.done) {
                finishConversation();
            } else {
                renderQuickOralPanel();
            }
        } catch (err) {
            if (runId !== convRunId) return;
            convState.userThinking = false;
            convState.aiSpeaking = false;
            renderQuickOralPanel();
            if (typeof showToast === 'function') {
                showToast(isEn ? 'Could not get reply, try again.' : 'No se pudo obtener respuesta, intenta nuevamente.', 'error');
            }
        }
    };

    const startTurnBasedConversation = async (pools, scenario, runId) => {
        const dur = getDurationConfig();
        convState.engine = 'turns';
        convState.status = 'active';
        convState.maxTurns = dur.turns;
        convState.currentHint = '';
        convState.showHint = false;
        renderQuickOralPanel();
        await runNextTurnBasedReply(pools, runId);
    };

    // ---------------------------------------------------------
    // Ciclo de vida: Iniciar, Enviar turno (fallback) y Finalizar
    // ---------------------------------------------------------
    const startNewConversation = async ({ forceTurns = false } = {}) => {
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        stopQuickOralTimersAndAudio();

        const runId = convRunId;
        const pools = getConversationPools();
        const scenario = pickRandomScenario(pools.maxLesson);
        const dur = getDurationConfig();

        convState = {
            status: 'connecting',
            engine: forceTurns ? 'turns' : 'live',
            scenario,
            transcript: [],
            showTranscript: false,
            showHint: false,
            currentHint: '',
            isMuted: false,
            aiSpeaking: false,
            userThinking: false,
            remainingSec: dur.seconds,
            maxTurns: dur.turns,
            liveStatusText: '',
            evaluation: null
        };
        renderQuickOralPanel();

        if (forceTurns) {
            await startTurnBasedConversation(pools, scenario, runId);
            return;
        }

        // Intentar Gemini Live API primero; fallback transparente a Turnos si no hay mic o falla la conexión
        try {
            await startLiveConversation(pools, scenario, runId);
        } catch (liveErr) {
            if (runId !== convRunId) return;
            console.warn('Fallback automático de Gemini Live a Modo Turnos:', liveErr.message);
            cleanupLiveResources();
            if (typeof showToast === 'function') {
                showToast(
                    isEn
                        ? 'Live voice unavailable — switched to quick turn mode.'
                        : 'Voz en vivo no disponible — usando modo de turnos rápidos.',
                    'info'
                );
            }
            await startTurnBasedConversation(pools, scenario, runId);
        }
    };

    const submitTurnUserMessage = async (textOverride) => {
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        const inputEl = document.getElementById('conv-text-input');
        const msg = String(textOverride !== undefined ? textOverride : (inputEl ? inputEl.value : '')).trim();
        if (!msg) return;

        if (window.AppSTT && window.AppSTT.isListening()) {
            window.AppSTT.stop();
        }
        if (inputEl) inputEl.value = '';

        pushTranscriptLine('user', msg);
        const pools = getConversationPools();
        await runNextTurnBasedReply(pools, convRunId);
    };

    const finishConversation = async () => {
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        const runId = convRunId;

        flushLivePendingTranscripts();
        cleanupLiveResources();
        if (window.AppTTS && typeof window.AppTTS.stop === 'function') window.AppTTS.stop();
        if (window.AppSTT && typeof window.AppSTT.abort === 'function') window.AppSTT.abort();

        convState.status = 'evaluating';
        renderQuickOralPanel();

        try {
            const evaluation = await window.evaluateQuickConversation({
                scenario: convState.scenario,
                transcript: convState.transcript
            });
            if (runId !== convRunId) return;
            convState.evaluation = evaluation;
            convState.status = 'summary';
            renderQuickOralPanel();
        } catch (err) {
            if (runId !== convRunId) return;
            console.error('Error evaluando conversación:', err);
            convState.evaluation = {
                veredicto: 'comprensible',
                resumen: isEn ? 'Conversation completed.' : 'Conversación finalizada.',
                mejoras: []
            };
            convState.status = 'summary';
            renderQuickOralPanel();
        }
    };

    // ---------------------------------------------------------
    // Actualizaciones ligeras de DOM (sin re-renderizar todo)
    // ---------------------------------------------------------
    const updateLiveVisualIndicators = () => {
        const orb = document.getElementById('conv-live-orb');
        const statusEl = document.getElementById('conv-live-state-label');
        if (!orb || !statusEl) return;
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        orb.classList.toggle('is-speaking', convState.aiSpeaking);
        orb.classList.toggle('is-muted', convState.isMuted);
        if (convState.aiSpeaking) {
            statusEl.textContent = isEn ? 'Speaking...' : 'Hablando...';
        } else if (convState.isMuted) {
            statusEl.textContent = isEn ? 'Microphone muted' : 'Micrófono silenciado';
        } else {
            statusEl.textContent = isEn ? 'Listening — speak naturally' : 'Escuchando — habla con naturalidad';
        }
    };

    const updateTranscriptBoxDOM = () => {
        const box = document.getElementById('conv-transcript-list');
        if (!box) return;
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        if (convState.transcript.length === 0) {
            box.innerHTML = `<div class="conv-transcript-empty">${isEn ? 'Transcript will appear here...' : 'La transcripción aparecerá aquí...'}</div>`;
            return;
        }
        box.innerHTML = convState.transcript.map(m => `
            <div class="conv-bubble ${m.role === 'user' ? 'conv-bubble-user' : 'conv-bubble-ai'}">
                <span class="conv-bubble-text">${m.text}</span>
            </div>
        `).join('');
        box.scrollTop = box.scrollHeight;
    };

    // ---------------------------------------------------------
    // Renderizado Principal
    // ---------------------------------------------------------
    const renderQuickOralPanel = () => {
        const panel = document.getElementById('quick-oral-container');
        if (!panel) return;
        const isEn = (window.I18N && window.I18N.getLanguage) ? window.I18N.getLanguage() === 'en' : false;
        const sttSupported = Boolean(window.AppSTT && window.AppSTT.isSupported());
        const lessonsCfg = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons) || { items: [] };
        const tFn = (key) => (typeof I18N !== 'undefined' ? I18N.t(key) : key);

        const lessonsMenuHtml = (typeof window.buildLessonDropdownHtml === 'function')
            ? window.buildLessonDropdownHtml(convLessons, { ...lessonsCfg, allowUnassigned: false }, tFn)
            : `
                <button type="button" class="dropdown-option ${convLessons.includes('todas') ? 'active' : ''}" data-lesson-filter="todas">
                    <span class="dropdown-option-text">${isEn ? 'All' : 'Todas'}</span>
                    <span class="dropdown-check" aria-hidden="true">✓</span>
                </button>
                ${(lessonsCfg.items || []).map(item => `
                    <button type="button" class="dropdown-option ${convLessons.includes(String(item.id)) ? 'active' : ''}" data-lesson-filter="${item.id}">
                        <span class="dropdown-option-text">${item.shortLabel || `B${item.book || 1}L${item.number}`}</span>
                        <span class="dropdown-check" aria-hidden="true">✓</span>
                    </button>
                `).join('')}
            `;

        const speakerSvg = (typeof TTS_SPEAKER_SVG !== 'undefined')
            ? TTS_SPEAKER_SVG
            : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

        const micSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="24" height="24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;
        const micSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;
        const chatSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
        const pinSmSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;

        const scenarioTitle = convState.scenario
            ? (isEn ? convState.scenario.titleEn : convState.scenario.titleEs)
            : '';

        let bodyHtml = '';

        if (convState.status === 'idle') {
            bodyHtml = `
                <div class="qo-stage-card qo-idle-card">
                    <div class="qo-idle-icon">${micSvg}</div>
                    <h3>${isEn ? 'Quick Random Conversation' : 'Conversación Rápida Aleatoria'}</h3>
                    <p>${isEn
                        ? 'Practice a live voice conversation (1 to 2 minutes) or turn-by-turn (4 to 8 turns with pauses).'
                        : 'Practica una conversación en vivo (de 1 a 2 minutos) o por turnos (de 4 a 8 turnos con pausas).'}</p>
                    <div class="conv-idle-actions">
                        <button type="button" class="btn btn-primary conv-mode-btn" id="btn-conv-start-live">
                            ${micSmSvg}
                            <span>${isEn ? 'Start live conversation' : 'Iniciar conversación en vivo'}</span>
                        </button>
                        <button type="button" class="btn btn-secondary conv-mode-btn" id="btn-conv-start-turns">
                            ${chatSmSvg}
                            <span>${isEn ? 'Start turn-based conversation' : 'Iniciar conversación por turnos'}</span>
                        </button>
                    </div>
                </div>
            `;
        } else if (convState.status === 'connecting') {
            bodyHtml = `
                <div class="qo-stage-card qo-loading-card">
                    <div class="exam-spinner"></div>
                    <p>${isEn ? 'Preparing random scenario, please wait...' : 'Preparando escenario aleatorio, espera un momento...'}</p>
                </div>
            `;
        } else if (convState.status === 'active') {
            const isLive = convState.engine === 'live';
            const m = Math.floor(convState.remainingSec / 60);
            const s = String(convState.remainingSec % 60).padStart(2, '0');
            const userTurns = convState.transcript.filter(t => t.role === 'user').length;
            const lastAiMsg = [...convState.transcript].reverse().find(t => t.role === 'ai')?.text || '';

            const transcriptHtml = convState.showTranscript ? `
                <div class="conv-transcript-panel" id="conv-transcript-list">
                    ${convState.transcript.length === 0
                        ? `<div class="conv-transcript-empty">${isEn ? 'Transcript will appear here...' : 'La transcripción aparecerá aquí...'}</div>`
                        : convState.transcript.map(msg => `
                            <div class="conv-bubble ${msg.role === 'user' ? 'conv-bubble-user' : 'conv-bubble-ai'}">
                                <span class="conv-bubble-text">${msg.text}</span>
                            </div>
                        `).join('')}
                </div>
            ` : '';

            if (isLive) {
                bodyHtml = `
                    <div class="qo-stage-card conv-active-card">
                        <div class="conv-session-top">
                            <span class="conv-scenario-pill">${pinSmSvg}<span>${scenarioTitle}</span></span>
                            <span class="conv-timer-pill" id="conv-live-timer">${m}:${s}</span>
                        </div>

                        <div class="conv-live-stage">
                            <div class="conv-live-orb ${convState.aiSpeaking ? 'is-speaking' : ''} ${convState.isMuted ? 'is-muted' : ''}" id="conv-live-orb">
                                ${micSvg}
                            </div>
                            <div class="conv-live-state-label" id="conv-live-state-label">
                                ${convState.aiSpeaking
                                    ? (isEn ? 'Speaking...' : 'Hablando...')
                                    : (convState.isMuted
                                        ? (isEn ? 'Microphone muted' : 'Micrófono silenciado')
                                        : (isEn ? 'Listening — speak naturally' : 'Escuchando — habla con naturalidad'))}
                            </div>
                        </div>

                        ${transcriptHtml}

                        <div class="conv-controls-bar">
                            <button type="button" class="btn btn-secondary btn-sm" id="btn-conv-toggle-text">
                                ${convState.showTranscript ? (isEn ? 'Hide text' : 'Ocultar texto') : (isEn ? 'Show text' : 'Ver texto')}
                            </button>
                            <button type="button" class="btn btn-secondary btn-sm" id="btn-conv-mute">
                                ${convState.isMuted ? (isEn ? 'Unmute mic' : 'Activar mic') : (isEn ? 'Mute mic' : 'Silenciar mic')}
                            </button>
                            <button type="button" class="btn btn-primary btn-sm" id="btn-conv-finish">
                                ${isEn ? 'End & Review' : 'Finalizar'}
                            </button>
                        </div>
                    </div>
                `;
            } else {
                const disabled = convState.aiSpeaking || convState.userThinking;
                bodyHtml = `
                    <div class="qo-stage-card conv-active-card">
                        <div class="conv-session-top">
                            <span class="conv-scenario-pill">${pinSmSvg}<span>${scenarioTitle}</span></span>
                            <span class="conv-timer-pill">${userTurns} / ${convState.maxTurns}</span>
                        </div>

                        <div class="conv-turn-status-row">
                            <div class="qo-teacher-status ${convState.aiSpeaking ? 'is-speaking' : ''}">
                                <span class="qo-wave-dot"></span>
                                <span>${convState.userThinking
                                    ? (isEn ? 'Replying...' : 'Respondiendo...')
                                    : convState.aiSpeaking
                                        ? (isEn ? 'Speaking...' : 'Hablando...')
                                        : (isEn ? 'Your turn' : 'Tu turno')}</span>
                            </div>
                            <div class="conv-turn-mini-actions">
                                ${lastAiMsg ? `
                                    <button type="button" class="btn btn-secondary btn-sm" id="btn-conv-replay" ${disabled ? 'disabled' : ''}>
                                        ${speakerSvg}
                                        <span>${isEn ? 'Replay' : 'Repetir'}</span>
                                    </button>
                                ` : ''}
                                <button type="button" class="btn btn-secondary btn-sm" id="btn-conv-toggle-text">
                                    ${convState.showTranscript ? (isEn ? 'Hide text' : 'Ocultar texto') : (isEn ? 'Show text' : 'Ver texto')}
                                </button>
                                ${convState.currentHint ? `
                                    <button type="button" class="btn btn-ghost btn-sm" id="btn-conv-hint">
                                        ${isEn ? 'Hint' : 'Pista'}
                                    </button>
                                ` : ''}
                            </div>
                        </div>

                        ${convState.showHint && convState.currentHint ? `
                            <div class="conv-hint-banner">${convState.currentHint}</div>
                        ` : ''}

                        ${transcriptHtml}

                        <div class="qo-response-controls">
                            <button type="button" class="qo-mic-btn ${!sttSupported ? 'is-unsupported' : ''}" id="btn-conv-mic" ${disabled ? 'disabled' : ''}>
                                ${micSvg}
                                <span id="conv-mic-label">${sttSupported
                                    ? (isEn ? 'Tap to speak (zh-TW)' : 'Toca para hablar (zh-TW)')
                                    : (isEn ? 'Type your reply below' : 'Escribe tu respuesta abajo')}</span>
                            </button>

                            <div class="qo-text-fallback-row">
                                <input type="text" id="conv-text-input" class="form-control qo-text-input"
                                       placeholder="${isEn ? 'Speak or type in Traditional Chinese...' : 'Habla o escribe en chino tradicional...'}"
                                       ${disabled ? 'disabled' : ''}>
                                <button type="button" class="btn btn-primary" id="btn-conv-send" ${disabled ? 'disabled' : ''}>
                                    ${isEn ? 'Send' : 'Enviar'}
                                </button>
                            </div>
                        </div>

                        <div class="conv-controls-bar" style="margin-top: 0.75rem;">
                            <button type="button" class="btn btn-ghost btn-sm" id="btn-conv-finish">
                                ${isEn ? 'End & Review' : 'Finalizar y ver resumen'}
                            </button>
                        </div>
                    </div>
                `;
            }
        } else if (convState.status === 'evaluating') {
            bodyHtml = `
                <div class="qo-stage-card qo-loading-card">
                    <div class="exam-spinner"></div>
                    <p>${isEn ? 'Summarizing your conversation...' : 'Preparando resumen de la conversación...'}</p>
                </div>
            `;
        } else if (convState.status === 'summary') {
            const ev = convState.evaluation || {};
            const verdictKey = (ev.veredicto || 'comprensible').toLowerCase();
            const verdictMeta = verdictKey === 'natural'
                ? { cls: 'verdict-natural', label: isEn ? 'Natural & Fluent' : 'Natural y Fluida' }
                : verdictKey === 'ajustar'
                    ? { cls: 'verdict-adjust', label: isEn ? 'Keep Practicing' : 'Por Ajustar' }
                    : { cls: 'verdict-clear', label: isEn ? 'Clear & Understandable' : 'Comprensible' };

            const improvements = Array.isArray(ev.mejoras) ? ev.mejoras : [];

            bodyHtml = `
                <div class="qo-stage-card qo-result-card">
                    <div class="qo-result-top">
                        <span class="qo-verdict-badge ${verdictMeta.cls}">${verdictMeta.label}</span>
                        <span class="conv-scenario-pill">${pinSmSvg}<span>${scenarioTitle}</span></span>
                    </div>

                    ${ev.resumen ? `
                        <div class="qo-feedback-box">
                            <p>${ev.resumen}</p>
                        </div>
                    ` : ''}

                    ${improvements.length > 0 ? `
                        <div class="conv-improvements-list">
                            ${improvements.map(item => `
                                <div class="conv-improvement-item">
                                    <div class="conv-imp-row">
                                        <span class="conv-imp-label">${isEn ? 'You said:' : 'Dijiste:'}</span>
                                        <span class="conv-imp-hanzi">${item.dijiste || ''}</span>
                                    </div>
                                    <div class="conv-imp-row">
                                        <span class="conv-imp-label">${isEn ? 'Natural:' : 'Natural:'}</span>
                                        <button type="button" class="tts-btn tts-btn-inline" data-tts-text="${(item.natural || '').replace(/"/g, '&quot;')}" data-tts-rate="1" aria-label="Escuchar">${speakerSvg}</button>
                                        <span class="conv-imp-hanzi conv-imp-natural">${item.natural || ''}</span>
                                    </div>
                                    ${item.nota ? `<p class="conv-imp-note">${item.nota}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}

                    ${convState.transcript.length > 0 ? `
                        <details class="conv-summary-transcript">
                            <summary>${isEn ? 'View full transcript' : 'Ver transcripción completa'} (${convState.transcript.length})</summary>
                            <div class="conv-transcript-panel" style="margin-top: 0.6rem;">
                                ${convState.transcript.map(msg => `
                                    <div class="conv-bubble ${msg.role === 'user' ? 'conv-bubble-user' : 'conv-bubble-ai'}">
                                        <span class="conv-bubble-text">${msg.text}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </details>
                    ` : ''}

                    <div class="qo-result-actions conv-idle-actions">
                        <button type="button" class="btn btn-primary conv-mode-btn" id="btn-conv-again-live">
                            ${micSmSvg}
                            <span>${isEn ? 'Start live conversation' : 'Iniciar conversación en vivo'}</span>
                        </button>
                        <button type="button" class="btn btn-secondary conv-mode-btn" id="btn-conv-again-turns">
                            ${chatSmSvg}
                            <span>${isEn ? 'Start turn-based conversation' : 'Iniciar conversación por turnos'}</span>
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
                    <div class="qo-timer-pills" role="group" aria-label="${isEn ? 'Duration' : 'Duración'}">
                        <button type="button" class="qo-timer-pill ${convDurationMode === 'short' ? 'active' : ''}" data-conv-dur="short">
                            ${isEn ? '1 min · 4 turns' : '1 min · 4 turnos'}
                        </button>
                        <button type="button" class="qo-timer-pill ${convDurationMode === 'long' ? 'active' : ''}" data-conv-dur="long">
                            ${isEn ? '2 min · 8 turns' : '2 min · 8 turnos'}
                        </button>
                    </div>
                </div>
            </div>

            ${bodyHtml}
        `;

        // Eventos del dropdown de lecciones
        if (typeof window.initFilterDropdowns === 'function') {
            window.initFilterDropdowns(panel);
        }
        panel.querySelectorAll('#quick-oral-lesson-chips [data-lesson-filter]').forEach(btn => {
            btn.addEventListener('click', () => {
                const val = btn.dataset.lessonFilter;
                if (val === 'todas') {
                    convLessons = ['todas'];
                } else {
                    const next = convLessons.filter(l => l !== 'todas');
                    const idx = next.indexOf(val);
                    if (idx >= 0) next.splice(idx, 1);
                    else next.push(val);
                    convLessons = next.length > 0 ? next : ['todas'];
                }
                renderQuickOralPanel();
            });
        });

        // Selector de duración (1 min / 2 min)
        panel.querySelectorAll('[data-conv-dur]').forEach(btn => {
            btn.addEventListener('click', () => {
                convDurationMode = btn.dataset.convDur;
                renderQuickOralPanel();
            });
        });

        // Botones de inicio y reinicio (elección explícita de En vivo vs. Turnos)
        panel.querySelector('#btn-conv-start-live')?.addEventListener('click', () => startNewConversation({ forceTurns: false }));
        panel.querySelector('#btn-conv-start-turns')?.addEventListener('click', () => startNewConversation({ forceTurns: true }));
        panel.querySelector('#btn-conv-again-live')?.addEventListener('click', () => startNewConversation({ forceTurns: false }));
        panel.querySelector('#btn-conv-again-turns')?.addEventListener('click', () => startNewConversation({ forceTurns: true }));

        // Controles durante la conversación
        panel.querySelector('#btn-conv-toggle-text')?.addEventListener('click', () => {
            convState.showTranscript = !convState.showTranscript;
            renderQuickOralPanel();
            if (convState.showTranscript) updateTranscriptBoxDOM();
        });

        panel.querySelector('#btn-conv-mute')?.addEventListener('click', () => {
            convState.isMuted = !convState.isMuted;
            renderQuickOralPanel();
        });

        panel.querySelector('#btn-conv-finish')?.addEventListener('click', finishConversation);

        panel.querySelector('#btn-conv-hint')?.addEventListener('click', () => {
            convState.showHint = !convState.showHint;
            renderQuickOralPanel();
        });

        panel.querySelector('#btn-conv-replay')?.addEventListener('click', async () => {
            const lastAi = [...convState.transcript].reverse().find(t => t.role === 'ai')?.text;
            if (lastAi && window.AppTTS && typeof window.AppTTS.speak === 'function') {
                await window.AppTTS.speak(lastAi, { rate: 1.0 });
            }
        });

        // Controles de voz y texto en Modo Turnos
        const micBtn = panel.querySelector('#btn-conv-mic');
        const textInput = panel.querySelector('#conv-text-input');
        const sendBtn = panel.querySelector('#btn-conv-send');

        micBtn?.addEventListener('click', () => {
            if (!window.AppSTT || !window.AppSTT.isSupported()) {
                textInput?.focus();
                return;
            }
            if (window.AppSTT.isListening()) {
                window.AppSTT.stop();
                return;
            }
            const labelEl = panel.querySelector('#conv-mic-label');
            window.AppSTT.start({
                lang: 'zh-TW',
                onStart: () => {
                    micBtn.classList.add('is-recording');
                    if (labelEl) labelEl.textContent = isEn ? 'Listening...' : 'Escuchando...';
                },
                onInterim: (txt) => {
                    if (textInput) textInput.value = txt;
                },
                onResult: (finalTxt) => {
                    if (textInput) textInput.value = finalTxt;
                },
                onEnd: () => {
                    micBtn.classList.remove('is-recording');
                    if (labelEl) labelEl.textContent = isEn ? 'Tap to speak (zh-TW)' : 'Toca para hablar (zh-TW)';
                    const val = textInput ? textInput.value.trim() : '';
                    if (val) submitTurnUserMessage(val);
                },
                onError: (_, msg) => {
                    micBtn.classList.remove('is-recording');
                    if (labelEl) labelEl.textContent = isEn ? 'Tap to speak (zh-TW)' : 'Toca para hablar (zh-TW)';
                    if (typeof showToast === 'function' && msg) showToast(msg, 'warning');
                }
            });
        });

        sendBtn?.addEventListener('click', () => submitTurnUserMessage());
        textInput?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submitTurnUserMessage();
            }
        });
    };

    window.renderQuickOralPanel = renderQuickOralPanel;
    window.stopQuickOralTimersAndAudio = stopQuickOralTimersAndAudio;
    window.initQuickOral = renderQuickOralPanel;
    window.CONVERSATION_SCENARIOS = CONVERSATION_SCENARIOS;
})();
