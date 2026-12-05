/**
 * =====================================================
 * Formosa Notes — js/stt.js
 * Resilient Web Speech API Speech-to-Text wrapper for
 * Taiwanese Mandarin (zh-TW) with graceful fallback.
 * =====================================================
 */

(() => {
    const SpeechRecognitionCtor = (typeof window !== 'undefined')
        ? (window.SpeechRecognition || window.webkitSpeechRecognition || null)
        : null;

    let activeRecognition = null;
    let listening = false;

    const isSupported = () => Boolean(SpeechRecognitionCtor);
    const isListening = () => listening;

    const tr = (key, fallback) => (typeof window !== 'undefined' && window.I18N && window.I18N.t)
        ? window.I18N.t(key)
        : fallback;

    const mapErrorToMessage = (errorCode) => {
        switch (errorCode) {
            case 'not-allowed':
            case 'service-not-allowed':
                return tr('sttErrNotAllowed', 'Permiso de micrófono denegado.');
            case 'no-speech':
                return tr('sttErrNoSpeech', 'No se detectó voz.');
            case 'audio-capture':
                return tr('sttErrAudioCapture', 'No se encontró ningún micrófono.');
            case 'network':
                return tr('sttErrNetwork', 'El reconocimiento de voz requiere conexión a internet.');
            default:
                return tr('sttErrDefault', 'Se detuvo la captura de voz.');
        }
    };

    const stop = () => {
        if (activeRecognition) {
            try {
                activeRecognition.stop();
            } catch (_) {}
        }
        listening = false;
    };

    const abort = () => {
        if (activeRecognition) {
            try {
                activeRecognition.abort();
            } catch (_) {}
            activeRecognition = null;
        }
        listening = false;
    };

    /**
     * Starts a single-utterance zh-TW voice recognition session.
     * Automatically stops any playing TTS first to prevent echo.
     * @param {object} opts
     */
    const start = (opts = {}) => {
        if (!SpeechRecognitionCtor) {
            if (typeof opts.onError === 'function') {
                opts.onError('not-supported', tr('sttErrNotSupported', 'Este navegador no soporta reconocimiento de voz.'));
            }
            return false;
        }

        // Prevent TTS ↔ Mic echo
        if (typeof window !== 'undefined' && window.AppTTS && typeof window.AppTTS.stop === 'function') {
            window.AppTTS.stop();
        }

        abort();

        try {
            const rec = new SpeechRecognitionCtor();
            rec.lang = opts.lang || 'zh-TW';
            rec.continuous = Boolean(opts.continuous);
            rec.interimResults = true;
            rec.maxAlternatives = 1;

            let finalTranscript = '';

            rec.onstart = () => {
                listening = true;
                if (typeof opts.onStart === 'function') opts.onStart();
            };

            rec.onresult = (event) => {
                let interim = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const res = event.results[i];
                    const txt = (res[0]?.transcript || '').trim();
                    if (res.isFinal) {
                        finalTranscript += txt;
                    } else {
                        interim += txt;
                    }
                }
                const combined = (finalTranscript + interim).trim();
                if (combined && typeof opts.onInterim === 'function') {
                    opts.onInterim(combined, Boolean(finalTranscript));
                }
                if (finalTranscript && typeof opts.onResult === 'function') {
                    opts.onResult(finalTranscript.trim());
                }
            };

            rec.onerror = (event) => {
                listening = false;
                if (event.error === 'aborted') return;
                if (typeof opts.onError === 'function') {
                    opts.onError(event.error, mapErrorToMessage(event.error));
                }
            };

            rec.onend = () => {
                listening = false;
                if (activeRecognition === rec) activeRecognition = null;
                if (typeof opts.onEnd === 'function') opts.onEnd(finalTranscript.trim());
            };

            activeRecognition = rec;
            rec.start();
            return true;
        } catch (err) {
            listening = false;
            activeRecognition = null;
            if (typeof opts.onError === 'function') {
                opts.onError('start-failed', mapErrorToMessage('unknown'));
            }
            return false;
        }
    };

    if (typeof window !== 'undefined') {
        window.AppSTT = {
            isSupported,
            isListening,
            start,
            stop,
            abort
        };
    }
})();
