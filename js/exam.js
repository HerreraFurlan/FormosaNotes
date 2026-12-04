/**
 * =====================================================
 * AppChino — exam.js
 * Modo Examen Personalizable en 3 Niveles + Enfoque por Lección (Bilingüe ES / EN)
 *
 * - Selección libre de Lecciones Foco (usando las lecciones anteriores como soporte base).
 * - Nivel 1 (Áreas a evaluar):
 *     1. Vocabulario (Fase 1: Pinyin->Hanzi, Fase 2: Hanzi->Pinyin)
 *     2. Gramática (Fase 3: Completado de frases, Fase 4: Selección múltiple)
 *     3. Redacción (Fase 5: Respuestas libres, Fase 6: Redacción con directrices)
 *     4. Lectura (Fase 7: Verdadero/Falso + Opción múltiple)
 * - Nivel 2 (Cantidad de preguntas por tema): Corto (3), Medio (5), Largo (10)
 * - Nivel 3 (Dificultad / Longitud de frases): Básico, Estándar, Avanzado
 * =====================================================
 */

const EXAM_STORAGE_KEY = 'appchino_exam_state_v3';
const EXAM_PREFS_STORAGE_KEY = 'appchino_exam_prefs_v3';

const isExamEnglish = () => {
    return (typeof I18N !== 'undefined' && typeof I18N.getLanguage === 'function')
        ? I18N.getLanguage() === 'en'
        : (typeof localStorage !== 'undefined' && localStorage.getItem('appchino_lang') === 'en');
};

const DEFAULT_EXAM_PREFS = {
    selectedLessons: [8],
    includeUnassigned: false,
    areas: {
        escucha: true,
        vocabulario: true,
        gramatica: true,
        redaccion: true,
        lectura: true
    },
    questionCount: 5, // 3 (Corto) | 5 (Medio) | 10 (Largo)
    difficulty: 'estandar' // 'basico' | 'estandar' | 'avanzado'
};

let examPrefs = JSON.parse(JSON.stringify(DEFAULT_EXAM_PREFS));

let examSession = {
    status: 'idle', // 'idle' | 'loading' | 'active' | 'evaluating' | 'completed'
    currentPhase: 0,
    activePhases: [0, 1, 2, 3, 4, 5, 6, 7],
    config: JSON.parse(JSON.stringify(DEFAULT_EXAM_PREFS)),
    data: {
        phase0: [],
        phase1: [],
        phase2: [],
        phase3: [],
        phase4: [],
        phase5: [],
        phase6: { banco_caracteres: [], preguntas: [] },
        phase7: { historia: '', verdadero_falso: [], opcion_multiple: [] }
    },
    userAnswers: {
        phase0: {},
        phase0_plays: {},
        phase1: {},
        phase2: {},
        phase3: {},
        phase4: {},
        phase5: {},
        phase6: {},
        phase7_vf: {},
        phase7_mcq: {}
    },
    results: null,
    loadingMessage: ''
};

/**
 * Carga preferencias de personalización del examen desde localStorage.
 */
const loadExamPrefs = () => {
    try {
        const raw = localStorage.getItem(EXAM_PREFS_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
                const availableLessons = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getAvailableLessons === 'function')
                    ? APP_CONFIG.getAvailableLessons()
                    : ((typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons?.items) || []);
                const validNums = new Set(availableLessons.map(l => Number(l.number)));
                if (Array.isArray(parsed.selectedLessons) && parsed.selectedLessons.length > 0) {
                    const filtered = parsed.selectedLessons.map(Number).filter(n => validNums.size === 0 ? n >= 1 : validNums.has(n));
                    if (filtered.length > 0) examPrefs.selectedLessons = filtered;
                }
                if (typeof parsed.includeUnassigned === 'boolean') {
                    examPrefs.includeUnassigned = parsed.includeUnassigned;
                }
                if (parsed.areas && typeof parsed.areas === 'object') {
                    examPrefs.areas = {
                        escucha: parsed.areas.escucha !== false,
                        vocabulario: parsed.areas.vocabulario !== false,
                        gramatica: parsed.areas.gramatica !== false,
                        redaccion: parsed.areas.redaccion !== false,
                        lectura: parsed.areas.lectura !== false
                    };
                    if (!Object.values(examPrefs.areas).some(Boolean)) {
                        examPrefs.areas.vocabulario = true;
                    }
                }
                if ([3, 5, 10].includes(Number(parsed.questionCount))) {
                    examPrefs.questionCount = Number(parsed.questionCount);
                }
                if (['basico', 'estandar', 'avanzado'].includes(parsed.difficulty)) {
                    examPrefs.difficulty = parsed.difficulty;
                }
            }
        }
    } catch (e) {
        console.warn("No se pudieron cargar las preferencias del examen:", e);
    }
};

/**
 * Guarda preferencias de personalización del examen en localStorage.
 */
const saveExamPrefs = () => {
    try {
        localStorage.setItem(EXAM_PREFS_STORAGE_KEY, JSON.stringify(examPrefs));
    } catch (e) {
        console.warn("No se pudieron guardar las preferencias del examen:", e);
    }
};

/**
 * Carga la sesión activa desde sessionStorage.
 */
const loadExamState = () => {
    loadExamPrefs();
    try {
        const raw = sessionStorage.getItem(EXAM_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.status) {
                examSession = parsed;
                if (!Array.isArray(examSession.activePhases) || examSession.activePhases.length === 0) {
                    examSession.activePhases = computeActivePhases(examSession.config?.areas || examPrefs.areas);
                }
            }
        }
    } catch (e) {
        console.warn("No se pudo cargar el estado del examen:", e);
    }
};

/**
 * Guarda la sesión activa en sessionStorage.
 */
const saveExamState = () => {
    try {
        sessionStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(examSession));
    } catch (e) {
        console.warn("No se pudo guardar el estado del examen:", e);
    }
};

/**
 * Determina qué fases numéricas (1..7) están activas según las áreas marcadas.
 */
const computeActivePhases = (areas = examPrefs.areas) => {
    const phases = [];
    if (areas.escucha) phases.push(0);
    if (areas.vocabulario) phases.push(1, 2);
    if (areas.gramatica) phases.push(3, 4);
    if (areas.redaccion) phases.push(5, 6);
    if (areas.lectura) phases.push(7);
    return phases.length > 0 ? phases : [1, 2];
};

/**
 * Obtiene los conjuntos de Vocabulario y Estructuras divididos en:
 * - FOCO (`focusWords`, `focusStructures`): pertenecen directamente a `selectedLessons`
 * - SOPORTE (`supportWords`, `supportStructures`): lecciones anteriores (`<= maxLesson`) para dar contexto
 */
const getExamPools = (prefs = examPrefs) => {
    const selectedSet = new Set((prefs.selectedLessons || [8]).map(Number));
    const maxSelectedLesson = selectedSet.size > 0 ? Math.max(...selectedSet) : 8;
    const allWords = getAllWords();
    const allStructs = getAllStructures();

    const focusWords = allWords.filter(w => {
        const lNum = Number(w.leccion);
        if (lNum && selectedSet.has(lNum)) return true;
        if (!w.leccion && prefs.includeUnassigned) return true;
        return false;
    });

    const supportWords = allWords.filter(w => {
        const lNum = Number(w.leccion);
        if (lNum && lNum <= maxSelectedLesson && !selectedSet.has(lNum)) return true;
        return false;
    });

    const focusStructures = allStructs.filter(s => {
        const lNum = Number(s.leccion);
        if (lNum && selectedSet.has(lNum)) return true;
        if (!s.leccion && prefs.includeUnassigned) return true;
        return false;
    });

    const supportStructures = allStructs.filter(s => {
        const lNum = Number(s.leccion);
        if (lNum && lNum <= maxSelectedLesson && !selectedSet.has(lNum)) return true;
        return false;
    });

    return {
        focusWords,
        supportWords,
        allAllowedWords: [...focusWords, ...supportWords],
        focusStructures: focusStructures.length > 0 ? focusStructures : supportStructures,
        supportStructures,
        maxSelectedLesson
    };
};

/**
 * Normaliza pinyin para comparación justa.
 */
const normalizePinyinComparison = (str) => {
    if (!str) return '';
    return str
        .toLowerCase()
        .replace(/[,.?!/]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
};

/**
 * Mezcla aleatoria (Fisher-Yates).
 */
const shuffleArray = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};

/**
 * Fase 1 Local: Reconocer caracteres dado el Pinyin y Zhuyin (`count` preguntas).
 * Prioriza 100% las palabras de las lecciones FOCO.
 */
const generatePhase1Local = (focusWords, supportWords, count = 5) => {
    const validFocus = focusWords.filter(w => w.tradicional && (w.pinyin || w.zhuyin));
    const validSupport = supportWords.filter(w => w.tradicional && (w.pinyin || w.zhuyin));
    const combinedPool = [...validFocus, ...validSupport];

    if (combinedPool.length === 0) return [];

    let targetWords = shuffleArray(validFocus).slice(0, count);
    if (targetWords.length < count) {
        const extra = shuffleArray(validSupport).slice(0, count - targetWords.length);
        targetWords = [...targetWords, ...extra];
    }

    return targetWords.map((target, idx) => {
        const focusDistractors = validFocus
            .filter(w => w.tradicional !== target.tradicional)
            .map(w => w.tradicional);
        const supportDistractors = validSupport
            .filter(w => w.tradicional !== target.tradicional)
            .map(w => w.tradicional);

        const uniqueDistractors = Array.from(new Set([...shuffleArray(focusDistractors), ...shuffleArray(supportDistractors)]));
        const selectedDistractors = uniqueDistractors.slice(0, 9);
        const options = shuffleArray([target.tradicional, ...selectedDistractors]);

        return {
            id: idx + 1,
            pinyin: target.pinyin || '',
            zhuyin: target.zhuyin || '',
            espanol: target.espanol || '',
            correctHanzi: target.tradicional,
            options
        };
    });
};

/**
 * Fase 2 Local: Reconocer y escribir el Pinyin con tonos dado el carácter (`count` preguntas).
 * Prioriza 100% las palabras de las lecciones FOCO.
 */
const generatePhase2Local = (focusWords, supportWords, count = 5) => {
    const validFocus = focusWords.filter(w => w.tradicional && w.pinyin);
    const validSupport = supportWords.filter(w => w.tradicional && w.pinyin);

    let selected = shuffleArray(validFocus).slice(0, count);
    if (selected.length < count) {
        const extra = shuffleArray(validSupport).slice(0, count - selected.length);
        selected = [...selected, ...extra];
    }

    return selected.map((w, idx) => ({
        id: idx + 1,
        hanzi: w.tradicional,
        pinyin: w.pinyin,
        zhuyin: w.zhuyin || '',
        categoria: w.categoria || ''
    }));
};

/**
 * Construye en local las `count` directrices para la Fase 6 (Redacción con directrices),
 * combinando palabras clave y estructuras gramaticales de las lecciones FOCO.
 * Compatible tanto con fórmulas en Español (`Afirm.:`) como en Inglés (`Affirm.:`).
 */
const buildLocalDirectivesBank = (focusWords, focusStructures, count = 5) => {
    const directives = [];

    // 1. Tomar hasta la mitad de directrices de estructuras gramaticales foco
    const structCount = Math.min(focusStructures.length, Math.ceil(count / 2));
    const pickedStructs = shuffleArray(focusStructures).slice(0, structCount);
    pickedStructs.forEach(s => {
        const shortFormula = (s.formula || '')
            .split('|')[0]
            .replace(/^(Af+irm\.|Standard|Full|1\))\s*:?\s*/i, '')
            .replace(/"/g, "'")
            .trim();
        const fallbackName = (s.nombre || '').replace(/"/g, "'").trim();
        directives.push({
            tipo: 'estructura',
            valor: shortFormula || fallbackName
        });
    });

    // 2. Completar el resto con palabras versátiles del vocabulario foco
    const priorityWords = focusWords.filter(w =>
        ['V', 'Adv', 'Prep', 'Conj', 'Phr', 'N'].includes(w.categoria) && w.tradicional
    );
    const wordPool = priorityWords.length >= (count - directives.length) ? priorityWords : focusWords;
    const pickedWords = shuffleArray(wordPool).slice(0, count - directives.length);

    pickedWords.forEach(w => {
        directives.push({
            tipo: 'palabra',
            valor: w.tradicional
        });
    });

    return shuffleArray(directives).slice(0, count);
};

const verifyPhase1Answer = (targetHanzi, userAnswer) => {
    if (!targetHanzi || !userAnswer) return false;
    return userAnswer.trim() === targetHanzi.trim();
};

const verifyPhase2Answer = (expectedPinyin, userAnswer) => {
    const normUser = normalizePinyinComparison((userAnswer || '').trim());
    if (!normUser) return false;
    const alternatives = (expectedPinyin || '').split('/').map(a => normalizePinyinComparison(a));
    return alternatives.includes(normUser);
};

/**
 * Inicia y genera un nuevo examen personalizado.
 */
const startNewExam = async () => {
    const isEn = isExamEnglish();

    // Asegurar que el paquete de idioma activo (SEED_DATA o SEED_DATA_EN) esté cargado antes de consultar la BD
    if (typeof I18N !== 'undefined' && typeof I18N.ensureLanguageDataLoaded === 'function') {
        try {
            await I18N.ensureLanguageDataLoaded();
            if (typeof invalidateStorageCache === 'function') {
                invalidateStorageCache();
            }
        } catch (loadErr) {
            console.warn("Advertencia al verificar paquete de idioma antes del examen:", loadErr);
        }
    }

    loadExamPrefs();
    const pools = getExamPools(examPrefs);
    const activePhases = computeActivePhases(examPrefs.areas);
    const qCount = examPrefs.questionCount || 5;

    if (pools.focusWords.length < 3) {
        showToast(
            isEn
                ? "Select at least one lesson with available vocabulary."
                : "Selecciona al menos una lección con vocabulario disponible.",
            "warning"
        );
        return;
    }

    examSession.config = JSON.parse(JSON.stringify(examPrefs));
    examSession.activePhases = activePhases;
    examSession.currentPhase = activePhases[0];
    examSession.userAnswers = {
        phase0: {},
        phase0_plays: {},
        phase1: {},
        phase2: {},
        phase3: {},
        phase4: {},
        phase5: {},
        phase6: {},
        phase7_vf: {},
        phase7_mcq: {}
    };
    examSession.results = null;

    const needsAI = examPrefs.areas.escucha || examPrefs.areas.gramatica || examPrefs.areas.redaccion || examPrefs.areas.lectura;

    if (needsAI) {
        examSession.status = 'loading';
        examSession.loadingMessage = isEn
            ? `Designing exam focused on L${examPrefs.selectedLessons.join(', L')} (${qCount} questions per subphase)...`
            : `Diseñando examen enfocado en L${examPrefs.selectedLessons.join(', L')} (${qCount} preguntas por subfase)...`;
        saveExamState();
        renderExam();
    }

    try {
        // 1. Fases locales de Vocabulario (si el área Vocabulario está activa)
        const p1 = examPrefs.areas.vocabulario
            ? generatePhase1Local(pools.focusWords, pools.supportWords, qCount)
            : [];
        const p2 = examPrefs.areas.vocabulario
            ? generatePhase2Local(pools.focusWords, pools.supportWords, qCount)
            : [];

        // 2. Fases con IA (solo si Escucha, Gramática, Redacción o Lectura están activas)
        let aiData = { fase0: [], fase3: [], fase4: [], fase5: [], fase6: { banco_caracteres: [], preguntas: [] }, fase7: { historia: '', verdadero_falso: [], opcion_multiple: [] } };
        if (needsAI) {
            const directivesBank = examPrefs.areas.redaccion
                ? buildLocalDirectivesBank(pools.focusWords, pools.focusStructures, qCount)
                : [];

            aiData = await generateExamAIData({
                focusWords: pools.focusWords,
                supportWords: pools.supportWords,
                focusStructures: pools.focusStructures,
                supportStructures: pools.supportStructures,
                selectedLessons: examPrefs.selectedLessons,
                areas: examPrefs.areas,
                questionCount: qCount,
                difficulty: examPrefs.difficulty,
                directivesBank
            });
        }

        examSession.data = {
            phase0: (aiData.fase0 || []).slice(0, qCount),
            phase1: p1,
            phase2: p2,
            phase3: (aiData.fase3 || []).slice(0, qCount),
            phase4: (aiData.fase4 || []).slice(0, qCount),
            phase5: (aiData.fase5 || []).slice(0, qCount),
            phase6: {
                banco_caracteres: aiData.fase6?.banco_caracteres || [],
                preguntas: (aiData.fase6?.preguntas || []).slice(0, qCount)
            },
            phase7: {
                historia: aiData.fase7?.historia || '',
                verdadero_falso: (aiData.fase7?.verdadero_falso || []).slice(0, qCount),
                opcion_multiple: (aiData.fase7?.opcion_multiple || []).slice(0, qCount)
            }
        };

        examSession.status = 'active';
        examSession.currentPhase = activePhases[0];
        saveExamState();
        renderExam();
        showToast(isEn ? "Exam ready! Good luck." : "¡Examen listo! Mucho éxito.", "success");
    } catch (err) {
        console.error("Error al iniciar el examen:", err);
        examSession.status = 'idle';
        saveExamState();
        renderExam();
        showToast(
            (isEn ? "Error generating exam with AI: " : "Error al generar el examen con IA: ") +
                (err.message || (isEn ? "Please try again" : "Intenta nuevamente")),
            "error"
        );
    }
};

/**
 * Califica todas las áreas activas del examen.
 */
const finishAndEvaluateExam = async () => {
    const isEn = isExamEnglish();
    const missingPhases = checkIncompletePhases();
    if (missingPhases.length > 0) {
        const confirmMsg = isEn
            ? `You have unanswered questions in: ${missingPhases.join(', ')}. Do you want to grade and finish the exam anyway?`
            : `Tienes preguntas sin responder en: ${missingPhases.join(', ')}. ¿Deseas calificar y finalizar el examen de todos modos?`;
        if (!confirm(confirmMsg)) {
            return;
        }
    }

    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7];
    const hasWriting = activePhases.includes(5) || activePhases.includes(6);

    if (hasWriting) {
        examSession.status = 'evaluating';
        examSession.loadingMessage = isEn
            ? 'The AI teacher is grading your writing and calculating your score...'
            : 'El profesor IA está evaluando tu redacción y calculando tu puntuación...';
        saveExamState();
        renderExam();
    }

    const noAnsLabel = isEn ? '(No answer)' : '(Sin respuesta)';

    try {
        // 0. Fase 0 (Comprensión Auditiva - Listening)
        let scoreP0 = 0;
        const p0Details = (examSession.data.phase0 || []).map(q => {
            const userAns = (examSession.userAnswers.phase0 || {})[q.id];
            const expected = q.respuesta_correcta;
            const isCorrect = userAns === expected;
            if (isCorrect) scoreP0 += 1;
            return {
                id: q.id,
                tipo: q.tipo || 'dialogo',
                turnos: q.turnos || [],
                pregunta: q.pregunta,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        // 1. Fase 1
        let scoreP1 = 0;
        const p1Details = (examSession.data.phase1 || []).map(q => {
            const userAns = examSession.userAnswers.phase1[q.id];
            const isCorrect = verifyPhase1Answer(q.correctHanzi, userAns);
            if (isCorrect) scoreP1 += 1;
            return {
                id: q.id,
                pinyin: q.pinyin,
                zhuyin: q.zhuyin,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: q.correctHanzi,
                isCorrect
            };
        });

        // 2. Fase 2
        let scoreP2 = 0;
        const p2Details = (examSession.data.phase2 || []).map(q => {
            const userAns = (examSession.userAnswers.phase2[q.id] || '').trim();
            const expected = q.pinyin;
            const isCorrect = verifyPhase2Answer(expected, userAns);
            if (isCorrect) scoreP2 += 1;
            return {
                id: q.id,
                hanzi: q.hanzi,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        // 3. Fase 3
        let scoreP3 = 0;
        const p3Details = (examSession.data.phase3 || []).map(q => {
            const userAns = (examSession.userAnswers.phase3[q.id] || '').trim();
            const expected = (q.palabra_faltante || '').trim();
            const isCorrect = userAns.toLowerCase() === expected.toLowerCase();
            if (isCorrect) scoreP3 += 1;
            return {
                id: q.id,
                oracion: q.oracion,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        // 4. Fase 4
        let scoreP4 = 0;
        const p4Details = (examSession.data.phase4 || []).map(q => {
            const userAns = examSession.userAnswers.phase4[q.id];
            const expected = q.opcion_correcta;
            const isCorrect = userAns === expected;
            if (isCorrect) scoreP4 += 1;
            return {
                id: q.id,
                oracion: q.oracion,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        // 5. Fase 7 (Lectura)
        let scoreP7_vf = 0;
        const trueLabel = isEn ? 'True' : 'Verdadero';
        const falseLabel = isEn ? 'False' : 'Falso';
        const p7_vfDetails = (examSession.data.phase7?.verdadero_falso || []).map(q => {
            const userAns = examSession.userAnswers.phase7_vf[q.id];
            const expected = q.es_verdadera;
            const isCorrect = userAns === expected;
            if (isCorrect) scoreP7_vf += 1;
            return {
                id: q.id,
                afirmacion: q.afirmacion,
                userAnswer: userAns === undefined ? noAnsLabel : (userAns ? trueLabel : falseLabel),
                correctAnswer: expected ? trueLabel : falseLabel,
                isCorrect
            };
        });

        let scoreP7_mcq = 0;
        const p7_mcqDetails = (examSession.data.phase7?.opcion_multiple || []).map(q => {
            const userAns = examSession.userAnswers.phase7_mcq[q.id];
            const expected = q.respuesta_correcta;
            const isCorrect = userAns === expected;
            if (isCorrect) scoreP7_mcq += 1;
            return {
                id: q.id,
                pregunta: q.pregunta,
                userAnswer: userAns || noAnsLabel,
                correctAnswer: expected,
                isCorrect
            };
        });

        const scoreP7 = scoreP7_vf + scoreP7_mcq;

        // 6. Evaluación con IA para Redacción (Fases 5 y 6) solo si están activas
        let scoreP5 = 0;
        let scoreP6 = 0;
        let p5Details = [];
        let p6Details = [];
        let aiSummary = isEn
            ? 'Excellent practice focused on your selected lessons!'
            : '¡Excelente práctica enfocada en las lecciones seleccionadas!';

        if (hasWriting) {
            const p5Submissions = (examSession.data.phase5 || []).map(q => ({
                id: q.id,
                escenario: q.escenario,
                pregunta: q.pregunta,
                ejemplo_respuesta: q.ejemplo_respuesta || '',
                respuesta_usuario: examSession.userAnswers.phase5[q.id] || ''
            }));

            const p6Submissions = (examSession.data.phase6?.preguntas || []).map(q => ({
                id: q.id,
                caracter_asignado: q.caracter_asignado,
                pregunta: q.pregunta,
                ejemplo_respuesta: q.ejemplo_respuesta || '',
                respuesta_usuario: examSession.userAnswers.phase6[q.id] || ''
            }));

            let aiEvaluation = null;
            try {
                aiEvaluation = await evaluateExamAIAnswers(p5Submissions, p6Submissions);
            } catch (evalErr) {
                console.warn("Fallo al contactar IA para evaluar Fases 5 y 6, usando fallback:", evalErr);
                aiEvaluation = {
                    fase5_evaluacion: p5Submissions.map(s => ({
                        id: s.id,
                        es_correcta: s.respuesta_usuario.trim().length > 1,
                        puntaje: s.respuesta_usuario.trim().length > 1 ? 1.0 : 0.0,
                        comentario: s.respuesta_usuario.trim().length > 1
                            ? (isEn ? "Answer recorded." : "Respuesta registrada.")
                            : (isEn ? "No answer provided." : "No se ingresó respuesta."),
                        correccion_sugerida: s.ejemplo_respuesta || "",
                        pinyin_correccion: ""
                    })),
                    fase6_evaluacion: p6Submissions.map(s => {
                        const hasReply = s.respuesta_usuario.trim().length > 1;
                        return {
                            id: s.id,
                            es_correcta: hasReply,
                            uso_caracter_banco: hasReply,
                            puntaje: hasReply ? 1.0 : 0.0,
                            comentario: hasReply
                                ? (isEn ? "Answer recorded." : "Respuesta registrada.")
                                : (isEn ? "No answer provided." : "No se ingresó respuesta."),
                            correccion_sugerida: s.ejemplo_respuesta || "",
                            pinyin_correccion: ""
                        };
                    }),
                    resumen_general: isEn ? "Exam completed." : "Examen completado."
                };
            }

            const p5EvalMap = new Map((aiEvaluation.fase5_evaluacion || []).map(item => [item.id, item]));
            p5Details = (examSession.data.phase5 || []).map(q => {
                const ev = p5EvalMap.get(q.id) || { puntaje: 0, es_correcta: false, comentario: '' };
                scoreP5 += (ev.puntaje || 0);
                return {
                    id: q.id,
                    escenario: q.escenario,
                    pregunta: q.pregunta,
                    userAnswer: examSession.userAnswers.phase5[q.id] || noAnsLabel,
                    eval: ev
                };
            });

            const p6EvalMap = new Map((aiEvaluation.fase6_evaluacion || []).map(item => [item.id, item]));
            p6Details = (examSession.data.phase6?.preguntas || []).map(q => {
                const ev = p6EvalMap.get(q.id) || { puntaje: 0, es_correcta: false, comentario: '' };
                scoreP6 += (ev.puntaje || 0);
                return {
                    id: q.id,
                    caracter_asignado: q.caracter_asignado,
                    pregunta: q.pregunta,
                    userAnswer: examSession.userAnswers.phase6[q.id] || noAnsLabel,
                    eval: ev
                };
            });

            if (aiEvaluation.resumen_general) {
                aiSummary = aiEvaluation.resumen_general;
            }
        }

        const maxByPhase = {
            0: (examSession.data.phase0 || []).length,
            1: (examSession.data.phase1 || []).length,
            2: (examSession.data.phase2 || []).length,
            3: (examSession.data.phase3 || []).length,
            4: (examSession.data.phase4 || []).length,
            5: (examSession.data.phase5 || []).length,
            6: (examSession.data.phase6?.preguntas || []).length,
            7: (examSession.data.phase7?.verdadero_falso || []).length + (examSession.data.phase7?.opcion_multiple || []).length
        };

        const scoreByPhase = {
            0: scoreP0,
            1: scoreP1,
            2: scoreP2,
            3: scoreP3,
            4: scoreP4,
            5: scoreP5,
            6: scoreP6,
            7: scoreP7
        };

        let totalPoints = 0;
        let maxPoints = 0;
        activePhases.forEach(p => {
            totalPoints += (scoreByPhase[p] || 0);
            maxPoints += (maxByPhase[p] || 0);
        });
        totalPoints = Math.round(totalPoints * 10) / 10;
        const percentage = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0;

        examSession.results = {
            scores: {
                phase0: scoreP0,
                phase1: scoreP1,
                phase2: scoreP2,
                phase3: scoreP3,
                phase4: scoreP4,
                phase5: scoreP5,
                phase6: scoreP6,
                phase7: scoreP7,
                maxByPhase,
                totalPoints,
                maxPoints,
                percentage
            },
            details: {
                phase0: p0Details,
                phase1: p1Details,
                phase2: p2Details,
                phase3: p3Details,
                phase4: p4Details,
                phase5: p5Details,
                phase6: p6Details,
                phase7_vf: p7_vfDetails,
                phase7_mcq: p7_mcqDetails
            },
            aiSummary
        };

        examSession.status = 'completed';
        saveExamState();
        renderExam();
        showToast(isEn ? "Exam graded successfully!" : "¡Examen evaluado exitosamente!", "success");
    } catch (error) {
        console.error("Error durante la evaluación del examen:", error);
        examSession.status = 'active';
        saveExamState();
        renderExam();
        showToast(
            (isEn ? "An error occurred while grading the exam: " : "Ocurrió un error al evaluar el examen: ") + error.message,
            "error"
        );
    }
};

/**
 * Verifica preguntas incompletas únicamente en las fases activas.
 */
const checkIncompletePhases = () => {
    const isEn = isExamEnglish();
    const incomplete = [];
    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7];

    activePhases.forEach(p => {
        const status = getPhaseAnsweredStatus(p);
        if (!status.completed) {
            incomplete.push(`${isEn ? 'Phase' : 'Fase'} ${p} (${status.label})`);
        }
    });

    return incomplete;
};

/**
 * Cambia a una fase activa del examen.
 */
const setExamPhase = (phaseNumber) => {
    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7];
    if (!activePhases.includes(phaseNumber)) return;
    if (window.AppTTS && typeof window.AppTTS.stop === 'function') window.AppTTS.stop();
    examSession.currentPhase = phaseNumber;
    saveExamState();
    renderExam();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

/**
 * Abandona el examen actual y vuelve a la pantalla de configuración.
 */
const resetExam = () => {
    const isEn = isExamEnglish();
    const msg = isEn
        ? "Are you sure you want to leave the current exam? Unsaved answers will be lost."
        : "¿Estás seguro de que deseas salir del examen actual? Se perderán las respuestas no guardadas.";
    if (confirm(msg)) {
        examSession.status = 'idle';
        examSession.results = null;
        saveExamState();
        renderExam();
    }
};

/**
 * Renderizador principal del modo examen.
 */
const renderExam = () => {
    const container = document.getElementById('exam-container');
    if (!container) return;

    if (examSession.status === 'idle') {
        renderExamWelcome(container);
    } else if (examSession.status === 'loading' || examSession.status === 'evaluating') {
        renderExamLoading(container);
    } else if (examSession.status === 'active') {
        renderExamActive(container);
    } else if (examSession.status === 'completed') {
        renderExamResults(container);
    }
};

/**
 * Calcula el total de preguntas estimado según las preferencias seleccionadas.
 */
const getEstimatedTotalQuestions = (prefs = examPrefs) => {
    const n = prefs.questionCount || 5;
    let total = 0;
    if (prefs.areas.escucha) total += n;         // Fase 0 (Listening)
    if (prefs.areas.vocabulario) total += n * 2; // Fases 1 y 2
    if (prefs.areas.gramatica) total += n * 2;   // Fases 3 y 4
    if (prefs.areas.redaccion) total += n * 2;   // Fases 5 y 6
    if (prefs.areas.lectura) total += n * 2;     // Fase 7 (N V/F + N MCQ)
    return total;
};

/**
 * Pantalla de bienvenida y configuración en 3 niveles + selector libre de lecciones.
 */
const renderExamWelcome = (container) => {
    loadExamPrefs();
    const isEn = isExamEnglish();
    const totalQuestions = getEstimatedTotalQuestions(examPrefs);
    const qCount = examPrefs.questionCount;
    const pools = getExamPools(examPrefs);

    const lessonItems = (typeof APP_CONFIG !== 'undefined' && typeof APP_CONFIG.getAvailableLessons === 'function')
        ? APP_CONFIG.getAvailableLessons()
        : ((typeof APP_CONFIG !== 'undefined' && APP_CONFIG.lessons && APP_CONFIG.lessons.items) || []);
    const normalizedItems = lessonItems.length > 0
        ? lessonItems
        : [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => ({ id: String(n), book: 1, number: n, shortLabel: `B1L${n}` }));
    const allLessonNumbers = normalizedItems.map(l => Number(l.number));
    const allSelected = allLessonNumbers.length > 0 && allLessonNumbers.every(n => examPrefs.selectedLessons.includes(n));

    // Group lessons by book for clean visual hierarchy
    const lessonsByBook = new Map();
    normalizedItems.forEach(item => {
        const b = Number(item.book) || 1;
        if (!lessonsByBook.has(b)) lessonsByBook.set(b, []);
        lessonsByBook.get(b).push(item);
    });
    const sortedBooks = Array.from(lessonsByBook.keys()).sort((a, b) => a - b);

    const areaIcons = {
        escucha: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
        vocabulario: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
        gramatica: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
        redaccion: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
        lectura: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="18" height="18"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
    };

    const activeAreasCount = Object.values(examPrefs.areas).filter(Boolean).length;
    const diffLabelMap = isEn
        ? { basico: 'Basic', estandar: 'Standard', avanzado: 'Advanced' }
        : { basico: 'Básico', estandar: 'Estándar', avanzado: 'Avanzado' };

    const areasDef = [
        {
            key: 'escucha',
            featured: true,
            title: isEn ? 'Listening (TOCFL)' : 'Comprensión Auditiva',
            desc: isEn ? 'Mini-dialogues & statements · Max 2 replays' : 'Mini-diálogos y enunciados · Máx. 2 reproducciones',
            items: qCount
        },
        {
            key: 'vocabulario',
            title: isEn ? 'Vocabulary' : 'Vocabulario',
            desc: isEn ? 'Pinyin → Hanzi & Hanzi → Pinyin' : 'Pinyin → Hanzi y Hanzi → Pinyin',
            items: qCount * 2
        },
        {
            key: 'gramatica',
            title: isEn ? 'Grammar' : 'Gramática',
            desc: isEn ? 'Fill in blanks & multiple choice' : 'Completado y selección múltiple',
            items: qCount * 2
        },
        {
            key: 'redaccion',
            title: isEn ? 'Writing' : 'Redacción',
            desc: isEn ? 'Situational & guided writing' : 'Respuestas libres y con directrices',
            items: qCount * 2
        },
        {
            key: 'lectura',
            title: isEn ? 'Reading' : 'Lectura',
            desc: isEn ? 'Short story · T/F & MCQ' : 'Relato corto · V/F y opción múltiple',
            items: qCount * 2
        }
    ];

    container.innerHTML = `
        <div class="exam-studio-card">
            <div class="exam-studio-header">
                <div>
                    <h1 class="exam-studio-title">${isEn ? 'Exam Simulation' : 'Simulación de Examen'}</h1>
                    <p class="exam-studio-subtitle">${isEn
                        ? 'Configure target lessons, skills, length, and sentence complexity.'
                        : 'Configura las lecciones foco, habilidades, extensión y dificultad.'}</p>
                </div>
                <div class="exam-pool-pill" title="${isEn ? 'Content included from selected target lessons' : 'Contenido incluido en las lecciones foco seleccionadas'}">
                    <span><strong>${pools.focusWords.length}</strong> ${isEn ? 'words' : 'palabras'}</span>
                    <span class="exam-pool-sep">·</span>
                    <span><strong>${pools.focusStructures.length}</strong> ${isEn ? 'structures' : 'estructuras'}</span>
                </div>
            </div>

            <!-- SECCIÓN 1: Lecciones foco agrupadas por Libro (sin checkboxes viejos) -->
            <div class="exam-studio-block">
                <div class="exam-block-top">
                    <span class="exam-block-label">${isEn ? '1. Target lessons' : '1. Lecciones foco'}</span>
                    <div class="exam-block-tools">
                        <label class="switch-label exam-inline-switch">
                            <span>${isEn ? 'Unassigned (/)' : 'Sin lección (/)'}</span>
                            <span class="switch">
                                <input type="checkbox" id="exam-toggle-unassigned" ${examPrefs.includeUnassigned ? 'checked' : ''}>
                                <span class="slider"></span>
                            </span>
                        </label>
                        <button type="button" class="btn btn-ghost btn-sm exam-select-all-btn" id="btn-exam-all-lessons">
                            ${allSelected ? (isEn ? 'Only latest' : 'Solo última') : (isEn ? 'Select all' : 'Todas')}
                        </button>
                    </div>
                </div>

                <div class="exam-books-container" id="exam-lesson-pills">
                    ${sortedBooks.map(bookNum => {
                        const items = lessonsByBook.get(bookNum) || [];
                        const bookNums = items.map(i => Number(i.number));
                        const allBookActive = bookNums.length > 0 && bookNums.every(n => examPrefs.selectedLessons.includes(n));
                        const bookName = (typeof I18N !== 'undefined' && typeof I18N.getBookLabel === 'function')
                            ? I18N.getBookLabel(bookNum)
                            : (isEn ? `Book ${bookNum}` : `Libro ${bookNum}`);
                        return `
                            <div class="exam-book-row">
                                <button type="button" class="exam-book-tag ${allBookActive ? 'active' : ''}" data-exam-book="${bookNum}" title="${isEn ? `Toggle all of ${bookName}` : `Seleccionar todo ${bookName}`}">
                                    ${bookName}
                                </button>
                                <div class="exam-lesson-pill-list">
                                    ${items.map(it => {
                                        const num = Number(it.number);
                                        const isActive = examPrefs.selectedLessons.includes(num);
                                        const lbl = bookNum > 1 ? `B${bookNum}L${num}` : `L${num}`;
                                        return `
                                            <button type="button" class="exam-lesson-pill ${isActive ? 'active' : ''}" data-lesson="${num}" aria-pressed="${isActive}">
                                                ${lbl}
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            <!-- SECCIÓN 2: Áreas a evaluar (tarjetas limpias con icono SVG y check) -->
            <div class="exam-studio-block">
                <div class="exam-block-top">
                    <span class="exam-block-label">${isEn ? '2. Skills to evaluate' : '2. Áreas a evaluar'}</span>
                </div>
                <div class="exam-areas-grid exam-studio-areas" id="exam-areas-grid">
                    ${areasDef.map(area => {
                        const isActive = Boolean(examPrefs.areas[area.key]);
                        return `
                            <button type="button" class="exam-skill-card ${area.featured ? 'exam-area-card-featured' : ''} ${isActive ? 'active' : ''}" data-area="${area.key}" aria-pressed="${isActive}">
                                <span class="exam-skill-icon">${areaIcons[area.key]}</span>
                                <span class="exam-skill-body">
                                    <span class="exam-skill-head">
                                        <strong class="exam-skill-title">${area.title}</strong>
                                        <span class="exam-skill-count">${area.items} ${isEn ? 'items' : 'react.'}</span>
                                    </span>
                                    <span class="exam-skill-desc">${area.desc}</span>
                                </span>
                                <span class="exam-skill-check" aria-hidden="true">✓</span>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>

            <!-- SECCIÓN 3: Extensión y Dificultad (Segmented Controls) -->
            <div class="exam-studio-row-2col">
                <div class="exam-studio-block">
                    <div class="exam-block-top">
                        <span class="exam-block-label">${isEn ? '3. Length' : '3. Extensión'}</span>
                    </div>
                    <div class="exam-pill-segmented" id="exam-count-group">
                        <button type="button" class="exam-pill-seg ${examPrefs.questionCount === 3 ? 'active' : ''}" data-count="3">
                            <strong>${isEn ? 'Short' : 'Corto'}</strong>
                            <span>3 / ${isEn ? 'phase' : 'fase'}</span>
                        </button>
                        <button type="button" class="exam-pill-seg ${examPrefs.questionCount === 5 ? 'active' : ''}" data-count="5">
                            <strong>${isEn ? 'Medium' : 'Medio'}</strong>
                            <span>5 / ${isEn ? 'phase' : 'fase'}</span>
                        </button>
                        <button type="button" class="exam-pill-seg ${examPrefs.questionCount === 10 ? 'active' : ''}" data-count="10">
                            <strong>${isEn ? 'Long' : 'Largo'}</strong>
                            <span>10 / ${isEn ? 'phase' : 'fase'}</span>
                        </button>
                    </div>
                </div>

                <div class="exam-studio-block">
                    <div class="exam-block-top">
                        <span class="exam-block-label">${isEn ? '4. Difficulty' : '4. Dificultad'}</span>
                    </div>
                    <div class="exam-pill-segmented" id="exam-difficulty-group">
                        <button type="button" class="exam-pill-seg ${examPrefs.difficulty === 'basico' ? 'active' : ''}" data-diff="basico">
                            <strong>${isEn ? 'Basic' : 'Básico'}</strong>
                            <span>6–10 ${isEn ? 'chars' : 'car.'}</span>
                        </button>
                        <button type="button" class="exam-pill-seg ${examPrefs.difficulty === 'estandar' ? 'active' : ''}" data-diff="estandar">
                            <strong>${isEn ? 'Standard' : 'Estándar'}</strong>
                            <span>10–16 ${isEn ? 'chars' : 'car.'}</span>
                        </button>
                        <button type="button" class="exam-pill-seg ${examPrefs.difficulty === 'avanzado' ? 'active' : ''}" data-diff="avanzado">
                            <strong>${isEn ? 'Advanced' : 'Avanzado'}</strong>
                            <span>16–25 ${isEn ? 'chars' : 'car.'}</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Barra de lanzamiento -->
            <div class="exam-launch-bar">
                <div class="exam-launch-summary">
                    <span>${activeAreasCount} ${isEn ? (activeAreasCount === 1 ? 'skill' : 'skills') : (activeAreasCount === 1 ? 'área' : 'áreas')}</span>
                    <span class="exam-pool-sep">·</span>
                    <span><strong>${totalQuestions}</strong> ${isEn ? 'questions' : 'preguntas'}</span>
                    <span class="exam-pool-sep">·</span>
                    <span>${diffLabelMap[examPrefs.difficulty] || ''}</span>
                </div>
                <button class="btn btn-primary btn-lg" id="btn-start-exam">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    <span>${isEn ? 'Start Exam' : 'Comenzar Examen'}</span>
                </button>
            </div>
        </div>
    `;

    // Eventos de Lecciones (pills individuales y botón de Libro completo)
    const pillsContainer = container.querySelector('#exam-lesson-pills');
    if (pillsContainer) {
        pillsContainer.addEventListener('click', (e) => {
            const bookBtn = e.target.closest('.exam-book-tag[data-exam-book]');
            if (bookBtn) {
                const bNum = parseInt(bookBtn.dataset.examBook, 10);
                const bookNums = (lessonsByBook.get(bNum) || []).map(i => Number(i.number));
                if (bookNums.length === 0) return;
                const allBookActive = bookNums.every(n => examPrefs.selectedLessons.includes(n));
                if (allBookActive) {
                    const remaining = examPrefs.selectedLessons.filter(n => !bookNums.includes(n));
                    if (remaining.length === 0) {
                        showToast(isEn ? 'At least 1 lesson must remain selected.' : 'Debe haber al menos 1 lección seleccionada.', 'warning');
                        return;
                    }
                    examPrefs.selectedLessons = remaining;
                } else {
                    const merged = new Set([...examPrefs.selectedLessons, ...bookNums]);
                    examPrefs.selectedLessons = Array.from(merged).sort((a, b) => a - b);
                }
                saveExamPrefs();
                renderExamWelcome(container);
                return;
            }

            const pill = e.target.closest('.exam-lesson-pill[data-lesson]');
            if (!pill) return;
            const num = parseInt(pill.dataset.lesson, 10);
            if (examPrefs.selectedLessons.includes(num)) {
                if (examPrefs.selectedLessons.length <= 1) {
                    showToast(
                        isEn ? 'At least 1 lesson must remain selected.' : 'Debe haber al menos 1 lección seleccionada.',
                        'warning'
                    );
                    return;
                }
                examPrefs.selectedLessons = examPrefs.selectedLessons.filter(n => n !== num);
            } else {
                examPrefs.selectedLessons = [...examPrefs.selectedLessons, num].sort((a, b) => a - b);
            }
            saveExamPrefs();
            renderExamWelcome(container);
        });
    }

    container.querySelector('#btn-exam-all-lessons')?.addEventListener('click', () => {
        if (allSelected) {
            const latest = allLessonNumbers[allLessonNumbers.length - 1] || 1;
            examPrefs.selectedLessons = [latest];
        } else {
            examPrefs.selectedLessons = [...allLessonNumbers];
        }
        saveExamPrefs();
        renderExamWelcome(container);
    });

    container.querySelector('#exam-toggle-unassigned')?.addEventListener('change', (e) => {
        examPrefs.includeUnassigned = e.target.checked;
        saveExamPrefs();
        renderExamWelcome(container);
    });

    // Eventos Nivel 1: Áreas (tarjetas botón)
    container.querySelector('#exam-areas-grid')?.addEventListener('click', (e) => {
        const card = e.target.closest('.exam-skill-card[data-area]');
        if (!card) return;
        const areaKey = card.dataset.area;
        const nextVal = !examPrefs.areas[areaKey];
        examPrefs.areas[areaKey] = nextVal;
        if (!Object.values(examPrefs.areas).some(Boolean)) {
            examPrefs.areas[areaKey] = true;
            showToast(
                isEn ? 'Select at least one area to evaluate.' : 'Selecciona al menos un área a evaluar.',
                'warning'
            );
            return;
        }
        saveExamPrefs();
        renderExamWelcome(container);
    });

    // Eventos Nivel 2: Cantidad de preguntas
    container.querySelectorAll('#exam-count-group .exam-pill-seg').forEach(btn => {
        btn.addEventListener('click', () => {
            examPrefs.questionCount = parseInt(btn.dataset.count, 10);
            saveExamPrefs();
            renderExamWelcome(container);
        });
    });

    // Eventos Nivel 3: Dificultad
    container.querySelectorAll('#exam-difficulty-group .exam-pill-seg').forEach(btn => {
        btn.addEventListener('click', () => {
            examPrefs.difficulty = btn.dataset.diff;
            saveExamPrefs();
            renderExamWelcome(container);
        });
    });

    document.getElementById('btn-start-exam')?.addEventListener('click', startNewExam);
};

/**
 * Pantalla de carga / evaluación.
 */
const renderExamLoading = (container) => {
    const isEn = isExamEnglish();
    const isEvaluating = examSession.status === 'evaluating';
    const title = isEvaluating
        ? (isEn ? "Evaluating Exam" : "Evaluando Examen")
        : (isEn ? "Preparing Custom Exam" : "Preparando Examen Personalizado");
    const message = examSession.loadingMessage || (isEvaluating
        ? (isEn ? "The AI teacher is grading your answers..." : "El profesor IA está evaluando tus respuestas...")
        : (isEn ? "Generating questions focused on your selected lessons..." : "Generando reactivos enfocados en las lecciones seleccionadas..."));

    container.innerHTML = `
        <div class="exam-loading-card">
            <div class="exam-spinner"></div>
            <h2 class="exam-loading-title">${title}</h2>
            <p class="exam-loading-text">${message}</p>
            <div class="exam-loading-tips">
                <p>💡 <em>${isEn
                    ? 'Tip: In Phase 2 (Pinyin), press 1, 2, 3, or 4 after each syllable to place tone marks automatically (e.g. hao3 → hǎo).'
                    : 'Tip: En la Fase 2 (Pinyin), presiona 1, 2, 3 o 4 después de cada sílaba para poner los tonos automáticamente (ej: hao3 → hǎo).'}</em></p>
            </div>
        </div>
    `;
};

const getPhaseName = (phaseNum) => {
    const isEn = isExamEnglish();
    const mapEs = {
        0: "0. Comprensión Auditiva",
        1: "1. Reconocer Caracteres",
        2: "2. Escribir Pinyin",
        3: "3. Completar Frases",
        4: "4. Opción Múltiple Gramatical",
        5: "5. Respuestas Libres",
        6: "6. Redacción con Directriz",
        7: "7. Comprensión Lectora"
    };
    const mapEn = {
        0: "0. Listening Comprehension",
        1: "1. Recognize Characters",
        2: "2. Type Pinyin",
        3: "3. Fill in the Blanks",
        4: "4. Grammar Multiple Choice",
        5: "5. Free Responses",
        6: "6. Guided Writing",
        7: "7. Reading Comprehension"
    };
    return (isEn ? mapEn[phaseNum] : mapEs[phaseNum]) || `${phaseNum}`;
};

/**
 * Pantalla de Examen Activo (con Stepper dinámico solo para las fases seleccionadas).
 */
const renderExamActive = (container) => {
    const isEn = isExamEnglish();
    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7];
    const currentPhase = activePhases.includes(examSession.currentPhase) ? examSession.currentPhase : activePhases[0];
    examSession.currentPhase = currentPhase;

    const currentIdx = activePhases.indexOf(currentPhase);
    const prevPhase = currentIdx > 0 ? activePhases[currentIdx - 1] : null;
    const nextPhase = currentIdx < activePhases.length - 1 ? activePhases[currentIdx + 1] : null;
    const focusedLessons = (examSession.config?.selectedLessons || [8]).join(', L');

    container.innerHTML = `
        <div class="exam-active-layout">
            <div class="exam-active-header">
                <div class="exam-header-top">
                    <div class="exam-active-title">
                        <h2>${isEn ? `Exam · Lesson L${focusedLessons}` : `Examen · Lección L${focusedLessons}`}</h2>
                        <span class="exam-phase-indicator">${isEn
                            ? `Step ${currentIdx + 1} of ${activePhases.length}: ${getPhaseName(currentPhase)}`
                            : `Paso ${currentIdx + 1} de ${activePhases.length}: ${getPhaseName(currentPhase)}`}</span>
                    </div>
                    <div class="exam-header-actions">
                        <button class="btn btn-secondary btn-sm" id="btn-cancel-exam" title="${isEn ? 'Leave exam' : 'Salir del examen'}">
                            ${isEn ? 'Leave' : 'Abandonar'}
                        </button>
                    </div>
                </div>

                <!-- Stepper dinámico -->
                <div class="exam-stepper">
                    ${activePhases.map(num => {
                        const isCurrent = num === currentPhase;
                        const answeredStatus = getPhaseAnsweredStatus(num);
                        return `
                            <button class="exam-step-btn ${isCurrent ? 'active' : ''} ${answeredStatus.completed ? 'completed' : ''}" 
                                    data-phase="${num}">
                                <span class="step-num">${num}</span>
                                <span class="step-label">${answeredStatus.label}</span>
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="exam-phase-content" id="exam-phase-content">
                ${renderPhaseBody(currentPhase)}
            </div>

            <div class="exam-active-footer">
                <button class="btn btn-secondary" id="btn-prev-phase" ${prevPhase === null ? 'disabled' : ''}>
                    &larr; ${isEn ? 'Previous' : 'Anterior'}
                </button>
                <div class="exam-footer-info">
                    <span>${getPhaseProgressSummary(currentPhase)}</span>
                </div>
                ${nextPhase !== null ? `
                    <button class="btn btn-primary" id="btn-next-phase">
                        ${isEn ? 'Next' : 'Siguiente'} &rarr;
                    </button>
                ` : `
                    <button class="btn btn-primary btn-submit-exam" id="btn-finish-exam">
                        ${isEn ? 'Submit and Grade Exam' : 'Finalizar y Calificar Examen'}
                    </button>
                `}
            </div>
        </div>
    `;

    container.querySelectorAll('.exam-step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const phase = parseInt(btn.dataset.phase, 10);
            setExamPhase(phase);
        });
    });

    document.getElementById('btn-cancel-exam')?.addEventListener('click', resetExam);
    if (prevPhase !== null) {
        document.getElementById('btn-prev-phase')?.addEventListener('click', () => setExamPhase(prevPhase));
    }
    if (nextPhase !== null) {
        document.getElementById('btn-next-phase')?.addEventListener('click', () => setExamPhase(nextPhase));
    }
    document.getElementById('btn-finish-exam')?.addEventListener('click', finishAndEvaluateExam);

    initPhaseSpecificListeners(currentPhase, container);
};

/**
 * Calcula cuántas preguntas se han respondido en una fase respecto al total real de esa fase.
 */
const getPhaseAnsweredStatus = (phaseNum) => {
    switch (phaseNum) {
        case 0: {
            const total = (examSession.data.phase0 || []).length;
            const count = Object.keys(examSession.userAnswers.phase0 || {}).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 1: {
            const total = (examSession.data.phase1 || []).length;
            const count = Object.keys(examSession.userAnswers.phase1).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 2: {
            const total = (examSession.data.phase2 || []).length;
            const count = Object.values(examSession.userAnswers.phase2).filter(v => v && v.trim()).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 3: {
            const total = (examSession.data.phase3 || []).length;
            const count = Object.values(examSession.userAnswers.phase3).filter(v => v && v.trim()).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 4: {
            const total = (examSession.data.phase4 || []).length;
            const count = Object.keys(examSession.userAnswers.phase4).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 5: {
            const total = (examSession.data.phase5 || []).length;
            const count = Object.values(examSession.userAnswers.phase5).filter(v => v && v.trim()).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 6: {
            const total = (examSession.data.phase6?.preguntas || []).length;
            const count = Object.values(examSession.userAnswers.phase6).filter(v => v && v.trim()).length;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        case 7: {
            const total = (examSession.data.phase7?.verdadero_falso || []).length + (examSession.data.phase7?.opcion_multiple || []).length;
            const vf = Object.keys(examSession.userAnswers.phase7_vf).length;
            const mcq = Object.keys(examSession.userAnswers.phase7_mcq).length;
            const count = vf + mcq;
            return { completed: total > 0 && count >= total, label: `${count}/${total}` };
        }
        default:
            return { completed: false, label: '0/0' };
    }
};

const getPhaseProgressSummary = (phaseNum) => {
    const isEn = isExamEnglish();
    const status = getPhaseAnsweredStatus(phaseNum);
    return isEn ? `Answered: ${status.label} questions` : `Respondidas: ${status.label} preguntas`;
};

const renderPhaseBody = (phaseNum) => {
    switch (phaseNum) {
        case 0: return renderPhase0();
        case 1: return renderPhase1();
        case 2: return renderPhase2();
        case 3: return renderPhase3();
        case 4: return renderPhase4();
        case 5: return renderPhase5();
        case 6: return renderPhase6();
        case 7: return renderPhase7();
        default: return '';
    }
};

// --------------------------------------------------------------------------
// FASE 0: Comprensión Auditiva TOCFL (Listening · Máx. 2 reproducciones)
// --------------------------------------------------------------------------
const MAX_LISTENING_PLAYS = 2;

const renderPhase0 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase0 || [];
    const playsMap = examSession.userAnswers.phase0_plays || {};
    const answersMap = examSession.userAnswers.phase0 || {};

    return `
        <div class="phase-container phase-0-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 0: 聽力測驗 · Listening Comprehension (TOCFL)' : 'Fase 0: 聽力測驗 · Comprensión Auditiva (TOCFL)'}</h3>
                <p>${isEn
                    ? 'Listen carefully to each mini-dialogue or statement and select the correct answer. Each audio can only be played up to 2 times.'
                    : 'Escucha atentamente cada mini-diálogo o enunciado y elige la respuesta correcta. Cada audio solo puede reproducirse un máximo de 2 veces.'}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const usedPlays = Number(playsMap[q.id] || 0);
                    const remaining = Math.max(0, MAX_LISTENING_PLAYS - usedPlays);
                    const isExhausted = remaining <= 0;
                    const chosen = answersMap[q.id];
                    const typeTag = q.tipo === 'enunciado'
                        ? (isEn ? 'Statement' : 'Enunciado')
                        : (isEn ? 'Dialogue' : 'Diálogo');
                    return `
                        <div class="exam-question-card listening-question-card" data-listening-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${isEn ? `Audio ${idx + 1} of ${questions.length}` : `Audio ${idx + 1} de ${questions.length}`}</span>
                                <span class="q-badge-cat">${typeTag}</span>
                            </div>

                            <div class="listening-player-box">
                                <button type="button"
                                        class="btn btn-primary listening-play-btn"
                                        id="btn-listening-play-${q.id}"
                                        data-listening-id="${q.id}"
                                        disabled>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17">
                                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                                    </svg>
                                    <span class="listening-btn-text">${isExhausted
                                        ? (isEn ? 'No replays left' : 'Sin repeticiones')
                                        : (isEn ? 'Preloading audio...' : 'Cargando audio...')}</span>
                                </button>
                                <span class="listening-plays-badge ${isExhausted ? 'is-exhausted' : ''}" id="listening-plays-badge-${q.id}">
                                    ${remaining}/${MAX_LISTENING_PLAYS}
                                </span>
                            </div>

                            <div class="phase7-mcq-prompt listening-q-prompt">${q.pregunta}</div>

                            <div class="phase4-options-list">
                                ${(q.opciones || []).map((opt, optIdx) => {
                                    const letter = String.fromCharCode(65 + optIdx);
                                    const isChosen = chosen === opt;
                                    return `
                                        <button type="button"
                                                class="phase4-opt-btn listening-opt-btn ${isChosen ? 'selected' : ''}"
                                                data-listening-id="${q.id}"
                                                data-option="${opt}">
                                            <span class="opt-letter">${letter}</span>
                                            <span class="opt-text">${opt}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 1: Reconocer Caracteres dado el Pinyin/Zhuyin
// --------------------------------------------------------------------------
const renderPhase1 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase1 || [];
    return `
        <div class="phase-container phase-1-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 1: Character Recognition (Vocabulary)' : 'Fase 1: Reconocimiento de Caracteres (Vocabulario)'}</h3>
                <p>${isEn
                    ? 'Select the Traditional Chinese word that matches the Pinyin and Zhuyin shown.'
                    : 'Selecciona la palabra en caracteres tradicionales que corresponde al Pinyin y Zhuyin mostrados.'}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const selected = examSession.userAnswers.phase1[q.id];
                    return `
                        <div class="exam-question-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${isEn ? `Question ${idx + 1} of ${questions.length}` : `Pregunta ${idx + 1} de ${questions.length}`}</span>
                            </div>
                            <div class="q-prompt-center">
                                <div class="q-pinyin-display">${q.pinyin}</div>
                                ${q.zhuyin ? `<div class="q-zhuyin-display">${q.zhuyin}</div>` : ''}
                            </div>
                            <div class="q-options-grid-10">
                                ${q.options.map((opt) => `
                                    <button type="button" 
                                            class="option-btn-10 ${selected === opt ? 'selected' : ''}" 
                                            data-q-id="${q.id}" 
                                            data-option="${opt}">
                                        ${opt}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 2: Reconocer Pinyin dado el Carácter
// --------------------------------------------------------------------------
const renderPhase2 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase2 || [];
    return `
        <div class="phase-container phase-2-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 2: Write Pinyin from Character (Vocabulary)' : 'Fase 2: Reconocer el Pinyin dado el Carácter (Vocabulario)'}</h3>
                <p>${isEn
                    ? 'Type the Pinyin with tone marks for each word (use keys 1 to 5 to place tone marks).'
                    : 'Escribe el Pinyin con tonos para cada palabra (usa las teclas 1 a 5 para colocar tildes tonales).'}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const typed = examSession.userAnswers.phase2[q.id] || '';
                    return `
                        <div class="exam-question-card phase2-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">${isEn ? `Term ${idx + 1} of ${questions.length}` : `Término ${idx + 1} de ${questions.length}`}</span>
                                ${q.categoria ? `<span class="q-badge-cat">${(window.getCategoryLabel ? window.getCategoryLabel(q.categoria) : q.categoria)}</span>` : ''}
                            </div>
                            <div class="phase2-hanzi-banner">
                                <div class="phase2-hanzi">${q.hanzi}</div>
                            </div>
                            <div class="phase2-input-wrapper">
                                <label for="p2-input-${q.id}">${isEn ? 'Enter Pinyin with tones:' : 'Ingresa el Pinyin con tonos:'}</label>
                                <input type="text" 
                                       class="form-control phase2-pinyin-input" 
                                       id="p2-input-${q.id}" 
                                       data-q-id="${q.id}" 
                                       placeholder="${isEn ? 'Ex: nǐ hǎo' : 'Ej: nǐ hǎo'}" 
                                       value="${typed}" 
                                       autocomplete="off" 
                                       spellcheck="false">
                                <div class="phase2-tone-helper">
                                    <span>${isEn ? 'Tone 1: a1&rarr;ā' : 'Tono 1: a1&rarr;ā'}</span>
                                    <span>${isEn ? 'Tone 2: a2&rarr;á' : 'Tono 2: a2&rarr;á'}</span>
                                    <span>${isEn ? 'Tone 3: a3&rarr;ǎ' : 'Tono 3: a3&rarr;ǎ'}</span>
                                    <span>${isEn ? 'Tone 4: a4&rarr;à' : 'Tono 4: a4&rarr;à'}</span>
                                    <span>${isEn ? 'Neutral: a5&rarr;a' : 'Neutro: a5&rarr;a'}</span>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 3: Gramática — Completado de Frases
// --------------------------------------------------------------------------
const renderPhase3 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase3 || [];
    return `
        <div class="phase-container phase-3-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 3: 填空題 · Fill in the Blanks (Grammar)' : 'Fase 3: 填空題 · Completado de Frases (Gramática)'}</h3>
                <p>${isEn
                    ? `Read the following ${questions.length} sentences and type the missing word for <code>[ ___ ]</code>.`
                    : `Lee las siguientes ${questions.length} oraciones y escribe en el espacio <code>[ ___ ]</code> la palabra adecuada.`}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const typed = examSession.userAnswers.phase3[q.id] || '';
                    return `
                        <div class="exam-question-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">第 ${idx + 1} 題（共 ${questions.length} 題）</span>
                            </div>
                            <div class="phase3-sentence-box">
                                <div class="phase3-chinese-text">${q.oracion}</div>
                            </div>
                            <div class="phase3-input-box">
                                <label for="p3-input-${q.id}">請輸入缺少的字詞：</label>
                                <div style="display:flex; gap:0.5rem; max-width: 300px;">
                                    <input type="text" 
                                           class="form-control phase3-fill-input" 
                                           id="p3-input-${q.id}" 
                                           data-q-id="${q.id}" 
                                           placeholder="請輸入漢字..." 
                                           value="${typed}">
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 4: Gramática — Selección Múltiple
// --------------------------------------------------------------------------
const renderPhase4 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase4 || [];
    return `
        <div class="phase-container phase-4-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 4: 文法與句型選擇題 · Multiple Choice (Grammar)' : 'Fase 4: 文法與句型選擇題 · Selección Múltiple (Gramática)'}</h3>
                <p>${isEn
                    ? 'Choose the correct option (A, B, or C) that grammatically completes each sentence.'
                    : 'Elige la opción correcta (A, B o C) que completa gramaticalmente cada oración.'}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const selected = examSession.userAnswers.phase4[q.id];
                    return `
                        <div class="exam-question-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">第 ${idx + 1} 題（共 ${questions.length} 題）</span>
                            </div>
                            <div class="phase4-sentence-box">
                                <div class="phase4-chinese-text">${q.oracion}</div>
                            </div>
                            <div class="phase4-options-list">
                                ${(q.opciones || []).map((opt, optIdx) => {
                                    const letter = String.fromCharCode(65 + optIdx);
                                    const isChosen = selected === opt;
                                    return `
                                        <button type="button" 
                                                class="phase4-opt-btn ${isChosen ? 'selected' : ''}" 
                                                data-q-id="${q.id}" 
                                                data-option="${opt}">
                                            <span class="opt-letter">${letter}</span>
                                            <span class="opt-text">${opt}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 5: Redacción — Respuestas a Frases Libres
// --------------------------------------------------------------------------
const renderPhase5 = () => {
    const isEn = isExamEnglish();
    const questions = examSession.data.phase5 || [];
    return `
        <div class="phase-container phase-5-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 5: 情境問答 · Open Situational Responses (Writing)' : 'Fase 5: 情境問答 · Respuestas a Frases Libres (Redacción)'}</h3>
                <p>${isEn
                    ? 'Answer each question in Traditional Chinese according to the scenario presented.'
                    : 'Responde en chino tradicional a cada pregunta según el escenario planteado.'}</p>
            </div>
            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const typed = examSession.userAnswers.phase5[q.id] || '';
                    return `
                        <div class="exam-question-card phase5-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">情境 ${idx + 1}（共 ${questions.length} 題）</span>
                            </div>
                            <div class="phase5-scenario-desc">
                                <strong>📍 情境：</strong> ${q.escenario}
                            </div>
                            <div class="phase5-question-box">
                                <div class="phase5-chinese-q">${q.pregunta}</div>
                            </div>
                            <div class="phase5-input-box">
                                <label for="p5-input-${q.id}">請用繁體中文回答：</label>
                                <textarea class="form-control phase5-textarea" 
                                          id="p5-input-${q.id}" 
                                          data-q-id="${q.id}" 
                                          rows="2" 
                                          placeholder="請在此輸入你的中文回答...">${typed}</textarea>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 6: Redacción con Directrices (Palabra o Estructura obligatoria)
// --------------------------------------------------------------------------
const renderPhase6 = () => {
    const isEn = isExamEnglish();
    const bank = examSession.data.phase6?.banco_caracteres || [];
    const questions = examSession.data.phase6?.preguntas || [];
    return `
        <div class="phase-container phase-6-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 6: 指定詞語與句型造句 · Guided Writing with Directives' : 'Fase 6: 指定詞語與句型造句 · Redacción con Directrices'}</h3>
                <p>${isEn
                    ? 'Answer each question in a complete sentence using the required word or grammar structure.'
                    : 'Responde a cada pregunta utilizando obligatoriamente la palabra o estructura gramatical indicada.'}</p>
            </div>

            <div class="phase6-bank-panel">
                <div class="phase6-bank-title">🏷️ ${isEn ? 'Required directives in this section:' : 'Directrices obligatorias de esta sección:'}</div>
                <div class="phase6-bank-pills">
                    ${bank.map(char => `
                        <div class="bank-pill-char">${char}</div>
                    `).join('')}
                </div>
            </div>

            <div class="phase-questions-list">
                ${questions.map((q, idx) => {
                    const typed = examSession.userAnswers.phase6[q.id] || '';
                    return `
                        <div class="exam-question-card" data-q-id="${q.id}">
                            <div class="q-header">
                                <span class="q-number">第 ${idx + 1} 題（共 ${questions.length} 題）</span>
                                <span class="q-badge-required">${isEn ? 'Required directive:' : 'Directriz obligatoria:'} <strong>${q.caracter_asignado}</strong></span>
                            </div>
                            <div class="phase6-q-box">
                                <div class="phase6-chinese-q">${q.pregunta}</div>
                            </div>
                            <div class="phase6-input-box">
                                <label for="p6-input-${q.id}">${isEn ? `Your answer (using «${q.caracter_asignado}»):` : `Tu respuesta (usando «${q.caracter_asignado}»):`}</label>
                                <input type="text" 
                                       class="form-control phase6-input" 
                                       id="p6-input-${q.id}" 
                                       data-q-id="${q.id}" 
                                       placeholder="${isEn ? `Write a complete sentence applying «${q.caracter_asignado}»...` : `Escribe una oración completa aplicando «${q.caracter_asignado}»...`}" 
                                       value="${typed}">
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
};

// --------------------------------------------------------------------------
// FASE 7: Lectura (Verdadero/Falso + Opción Múltiple)
// --------------------------------------------------------------------------
const renderPhase7 = () => {
    const isEn = isExamEnglish();
    const p7 = examSession.data.phase7 || {};
    const story = p7.historia || '';
    const vfList = p7.verdadero_falso || [];
    const mcqList = p7.opcion_multiple || [];

    return `
        <div class="phase-container phase-7-container">
            <div class="phase-header-banner">
                <h3>${isEn ? 'Phase 7: 閱讀理解 · Reading Comprehension' : 'Fase 7: 閱讀理解 · Comprensión Lectora'}</h3>
                <p>${isEn
                    ? `Read the passage and answer the True/False (${vfList.length}) and Multiple Choice (${mcqList.length}) questions.`
                    : `Lee el texto y responde las preguntas de Verdadero/Falso (${vfList.length}) y Opción Múltiple (${mcqList.length}).`}</p>
            </div>

            <div class="phase7-story-card">
                <div class="phase7-story-header">
                    <h4>📖 短文閱讀</h4>
                </div>
                <div class="phase7-story-body">
                    <p class="phase7-story-chinese">${story}</p>
                </div>
            </div>

            <div class="phase7-sub-section">
                <div class="phase7-sub-title">第一部分：是非題（${isEn ? 'True / False' : 'Verdadero / Falso'} — ${vfList.length} 題）</div>
                <div class="phase-questions-list">
                    ${vfList.map((q, idx) => {
                        const chosen = examSession.userAnswers.phase7_vf[q.id];
                        return `
                            <div class="exam-question-card" data-vf-id="${q.id}">
                                <div class="q-header">
                                    <span class="q-number">第 ${idx + 1} 題</span>
                                </div>
                                <div class="phase7-statement-text">${q.afirmacion}</div>
                                <div class="phase7-vf-buttons">
                                    <button type="button" 
                                            class="btn-vf ${chosen === true ? 'selected-true' : ''}" 
                                            data-vf-id="${q.id}" 
                                            data-val="true">
                                        ✓ 是 (${isEn ? 'True' : 'Verdadero'})
                                    </button>
                                    <button type="button" 
                                            class="btn-vf ${chosen === false ? 'selected-false' : ''}" 
                                            data-vf-id="${q.id}" 
                                            data-val="false">
                                        ✗ 否 (${isEn ? 'False' : 'Falso'})
                                    </button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="phase7-sub-section">
                <div class="phase7-sub-title">第二部分：單選題（${isEn ? 'Multiple Choice' : 'Opción Múltiple'} — ${mcqList.length} 題）</div>
                <div class="phase-questions-list">
                    ${mcqList.map((q, idx) => {
                        const chosen = examSession.userAnswers.phase7_mcq[q.id];
                        return `
                            <div class="exam-question-card" data-mcq-id="${q.id}">
                                <div class="q-header">
                                    <span class="q-number">第 ${idx + 1} 題</span>
                                </div>
                                <div class="phase7-mcq-prompt">${q.pregunta}</div>
                                <div class="phase4-options-list">
                                    ${(q.opciones || []).map((opt, optIdx) => {
                                        const letter = String.fromCharCode(65 + optIdx);
                                        const isChosen = chosen === opt;
                                        return `
                                            <button type="button" 
                                                    class="phase4-opt-btn ${isChosen ? 'selected' : ''}" 
                                                    data-mcq-id="${q.id}" 
                                                    data-option="${opt}">
                                                <span class="opt-letter">${letter}</span>
                                                <span class="opt-text">${opt}</span>
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        </div>
    `;
};

const initPhaseSpecificListeners = (phaseNum, container) => {
    if (phaseNum === 0) {
        const isEn = isExamEnglish();
        const questions = examSession.data.phase0 || [];
        if (!examSession.userAnswers.phase0) examSession.userAnswers.phase0 = {};
        if (!examSession.userAnswers.phase0_plays) examSession.userAnswers.phase0_plays = {};

        // Preload every dialogue's turns into IndexedDB before enabling its Play button (0ms turn latency)
        questions.forEach((q) => {
            const playBtn = container.querySelector(`#btn-listening-play-${q.id}`);
            const badgeEl = container.querySelector(`#listening-plays-badge-${q.id}`);
            const textEl = playBtn?.querySelector('.listening-btn-text');
            const used = Number(examSession.userAnswers.phase0_plays[q.id] || 0);
            const remaining = Math.max(0, MAX_LISTENING_PLAYS - used);

            const enableIfReady = () => {
                if (!playBtn) return;
                if (remaining <= 0) {
                    playBtn.disabled = true;
                    if (textEl) textEl.textContent = isEn ? 'No replays left' : 'Sin repeticiones';
                } else {
                    playBtn.disabled = false;
                    if (textEl) textEl.textContent = isEn ? 'Play Audio' : 'Escuchar Audio';
                }
            };

            if (remaining > 0 && window.AppTTS && typeof window.AppTTS.preloadSequence === 'function') {
                window.AppTTS.preloadSequence(q.turnos || [], { rate: 1.0 }).finally(enableIfReady);
            } else {
                enableIfReady();
            }

            playBtn?.addEventListener('click', async () => {
                const curUsed = Number(examSession.userAnswers.phase0_plays[q.id] || 0);
                if (curUsed >= MAX_LISTENING_PLAYS) return;

                const nextUsed = curUsed + 1;
                const nextRem = Math.max(0, MAX_LISTENING_PLAYS - nextUsed);
                examSession.userAnswers.phase0_plays[q.id] = nextUsed;
                saveExamState();

                if (badgeEl) {
                    badgeEl.textContent = `${nextRem}/${MAX_LISTENING_PLAYS}`;
                    badgeEl.classList.toggle('is-exhausted', nextRem <= 0);
                }

                playBtn.disabled = true;
                if (textEl) textEl.textContent = isEn ? 'Playing...' : 'Reproduciendo...';

                if (window.AppTTS && typeof window.AppTTS.speakSequence === 'function') {
                    await window.AppTTS.speakSequence(q.turnos || [], { rate: 1.0, buttonEl: playBtn });
                }

                if (nextRem <= 0) {
                    playBtn.disabled = true;
                    if (textEl) textEl.textContent = isEn ? 'No replays left' : 'Sin repeticiones';
                } else {
                    playBtn.disabled = false;
                    if (textEl) textEl.textContent = isEn ? 'Replay Audio' : 'Volver a escuchar';
                }
            });
        });

        container.querySelectorAll('.listening-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const qId = parseInt(btn.dataset.listeningId, 10);
                const opt = btn.dataset.option;
                examSession.userAnswers.phase0[qId] = opt;
                saveExamState();

                const card = btn.closest('.exam-question-card');
                card.querySelectorAll('.listening-opt-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 1) {
        container.querySelectorAll('.option-btn-10').forEach(btn => {
            btn.addEventListener('click', () => {
                const qId = parseInt(btn.dataset.qId, 10);
                const opt = btn.dataset.option;
                examSession.userAnswers.phase1[qId] = opt;
                saveExamState();

                const card = btn.closest('.exam-question-card');
                card.querySelectorAll('.option-btn-10').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 2) {
        container.querySelectorAll('.phase2-pinyin-input').forEach(input => {
            if (typeof window.attachPinyinToneInput === 'function') {
                window.attachPinyinToneInput(input);
            }
            input.addEventListener('input', (e) => {
                const qId = parseInt(input.dataset.qId, 10);
                examSession.userAnswers.phase2[qId] = e.target.value;
                saveExamState();
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 3) {
        container.querySelectorAll('.phase3-fill-input').forEach(input => {
            input.addEventListener('input', (e) => {
                const qId = parseInt(input.dataset.qId, 10);
                examSession.userAnswers.phase3[qId] = e.target.value;
                saveExamState();
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 4) {
        container.querySelectorAll('.phase4-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const qId = parseInt(btn.dataset.qId, 10);
                const opt = btn.dataset.option;
                examSession.userAnswers.phase4[qId] = opt;
                saveExamState();

                const card = btn.closest('.exam-question-card');
                card.querySelectorAll('.phase4-opt-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 5) {
        container.querySelectorAll('.phase5-textarea').forEach(textarea => {
            textarea.addEventListener('input', (e) => {
                const qId = parseInt(textarea.dataset.qId, 10);
                examSession.userAnswers.phase5[qId] = e.target.value;
                saveExamState();
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 6) {
        container.querySelectorAll('.phase6-input').forEach(input => {
            input.addEventListener('input', (e) => {
                const qId = parseInt(input.dataset.qId, 10);
                examSession.userAnswers.phase6[qId] = e.target.value;
                saveExamState();
                updateStepperIndicators();
            });
        });
    } else if (phaseNum === 7) {
        container.querySelectorAll('.btn-vf').forEach(btn => {
            btn.addEventListener('click', () => {
                const vfId = parseInt(btn.dataset.vfId, 10);
                const val = btn.dataset.val === 'true';
                examSession.userAnswers.phase7_vf[vfId] = val;
                saveExamState();

                const card = btn.closest('.exam-question-card');
                card.querySelectorAll('.btn-vf').forEach(b => {
                    b.classList.remove('selected-true', 'selected-false');
                });
                btn.classList.add(val ? 'selected-true' : 'selected-false');
                updateStepperIndicators();
            });
        });

        container.querySelectorAll('.phase4-opt-btn[data-mcq-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const mcqId = parseInt(btn.dataset.mcqId, 10);
                const opt = btn.dataset.option;
                examSession.userAnswers.phase7_mcq[mcqId] = opt;
                saveExamState();

                const card = btn.closest('.exam-question-card');
                card.querySelectorAll('.phase4-opt-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                updateStepperIndicators();
            });
        });
    }
};

const updateStepperIndicators = () => {
    document.querySelectorAll('.exam-step-btn').forEach(btn => {
        const num = parseInt(btn.dataset.phase, 10);
        const status = getPhaseAnsweredStatus(num);
        const labelEl = btn.querySelector('.step-label');
        if (labelEl) labelEl.textContent = status.label;
        btn.classList.toggle('completed', status.completed);
    });

    const footerSpan = document.querySelector('.exam-footer-info span');
    if (footerSpan) {
        footerSpan.textContent = getPhaseProgressSummary(examSession.currentPhase);
    }
};

// --------------------------------------------------------------------------
// PANTALLA DE RESULTADOS (Solo muestra las fases que estuvieron activas)
// --------------------------------------------------------------------------
const renderExamResults = (container) => {
    const isEn = isExamEnglish();
    const res = examSession.results;
    if (!res) {
        container.innerHTML = `<p>${isEn ? 'No results available.' : 'No hay resultados disponibles.'}</p>`;
        return;
    }

    const { scores, details, aiSummary } = res;
    const activePhases = examSession.activePhases || [1, 2, 3, 4, 5, 6, 7];
    const isPassing = scores.percentage >= 60;
    const firstReviewPhase = activePhases[0] || 1;

    container.innerHTML = `
        <div class="exam-results-container">
            <div class="exam-score-hero ${isPassing ? 'passing' : 'failing'}">
                <div class="score-badge">${isPassing
                    ? (isEn ? "Exam Passed!" : "¡Examen Aprobado!")
                    : (isEn ? "Needs Practice" : "Requiere Refuerzo")}</div>
                <div class="score-circle">
                    <span class="score-number">${scores.percentage}%</span>
                    <span class="score-points">${scores.totalPoints} / ${scores.maxPoints} pts</span>
                </div>
                <p class="score-feedback-text">${aiSummary}</p>
                <div class="results-actions">
                    <button class="btn btn-primary" id="btn-configure-new-exam">
                        ${isEn ? 'Configure / New Exam' : 'Configurar / Nuevo Examen'}
                    </button>
                    <button class="btn btn-secondary" id="btn-review-library">
                        ${isEn ? 'Go to Library' : 'Ir a la Biblioteca'}
                    </button>
                </div>
            </div>

            <div class="exam-breakdown-cards">
                ${activePhases.map(num => {
                    const sc = scores[`phase${num}`] || 0;
                    const mx = scores.maxByPhase?.[num] || 0;
                    return `
                        <div class="breakdown-card">
                            <div class="b-phase">${getPhaseName(num)}</div>
                            <div class="b-score">${sc} / ${mx} pts</div>
                        </div>
                    `;
                }).join('')}
            </div>

            <div class="exam-review-section">
                <h3 class="review-title">${isEn ? 'Detailed Answer Review' : 'Revisión Detallada de Respuestas'}</h3>
                <div class="review-tabs">
                    ${activePhases.map((num, idx) => `
                        <button class="review-tab-btn ${idx === 0 ? 'active' : ''}" data-review-phase="${num}">
                            ${isEn ? `Phase ${num}` : `Fase ${num}`}
                        </button>
                    `).join('')}
                </div>
                <div class="review-phase-details" id="review-phase-details">
                    ${renderReviewPhaseContent(firstReviewPhase, details)}
                </div>
            </div>
        </div>
    `;

    document.getElementById('btn-configure-new-exam')?.addEventListener('click', () => {
        examSession.status = 'idle';
        examSession.results = null;
        saveExamState();
        renderExam();
    });
    document.getElementById('btn-review-library')?.addEventListener('click', () => {
        navigateTo('biblioteca');
    });

    const attachReviewListeningHandlers = () => {
        container.querySelectorAll('.review-listening-play-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const qId = parseInt(btn.dataset.reviewListeningId, 10);
                const item = (details.phase0 || []).find(i => i.id === qId);
                if (item && window.AppTTS && typeof window.AppTTS.speakSequence === 'function') {
                    window.AppTTS.speakSequence(item.turnos || [], { rate: 1.0, buttonEl: btn });
                }
            });
        });
    };
    attachReviewListeningHandlers();

    container.querySelectorAll('.review-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            container.querySelectorAll('.review-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const phase = parseInt(btn.dataset.reviewPhase, 10);
            const reviewContainer = document.getElementById('review-phase-details');
            if (reviewContainer) {
                reviewContainer.innerHTML = renderReviewPhaseContent(phase, details);
                attachReviewListeningHandlers();
            }
        });
    });
};

const renderReviewPhaseContent = (phaseNum, details) => {
    const isEn = isExamEnglish();
    switch (phaseNum) {
        case 0:
            return (details.phase0 || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${isEn ? `Listening ${idx + 1}` : `Audio ${idx + 1}`} · ${item.pregunta}</span>
                        <span class="review-status">${item.isCorrect
                            ? (isEn ? "✓ Correct (+1 pt)" : "✓ Correcto (+1 pt)")
                            : (isEn ? "✗ Incorrect (0 pts)" : "✗ Incorrecto (0 pts)")}</span>
                    </div>
                    <div class="review-listening-transcript">
                        <div class="review-transcript-header">
                            <strong>${isEn ? 'Transcript:' : 'Transcripción:'}</strong>
                            <button type="button" class="btn btn-secondary btn-sm review-listening-play-btn" data-review-listening-id="${item.id}">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                                <span>${isEn ? 'Listen again' : 'Escuchar de nuevo'}</span>
                            </button>
                        </div>
                        ${(item.turnos || []).map(t => `
                            <div class="review-transcript-line">
                                <span class="transcript-speaker">${t.genero === 'male' ? '👨' : '👩'} ${t.hablante || 'A'}:</span>
                                <span class="transcript-chinese">${t.texto}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your answer:' : 'Tu respuesta:'} <strong>${item.userAnswer}</strong></div>
                        <div>${isEn ? 'Correct answer:' : 'Respuesta correcta:'} <strong style="color:var(--accent);">${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

        case 1:
            return (details.phase1 || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${isEn ? `Question ${idx + 1}` : `Pregunta ${idx + 1}`} (${item.pinyin} ${item.zhuyin ? `/ ${item.zhuyin}` : ''})</span>
                        <span class="review-status">${item.isCorrect
                            ? (isEn ? "✓ Correct (+1 pt)" : "✓ Correcto (+1 pt)")
                            : (isEn ? "✗ Incorrect (0 pts)" : "✗ Incorrecto (0 pts)")}</span>
                    </div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your answer:' : 'Tu respuesta:'} <strong>${item.userAnswer}</strong></div>
                        <div>${isEn ? 'Correct answer:' : 'Respuesta correcta:'} <strong>${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

        case 2:
            return (details.phase2 || []).map((item) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${isEn ? 'Character:' : 'Carácter:'} <strong style="font-size:1.2rem; font-family:'Noto Sans TC';">${item.hanzi}</strong></span>
                        <span class="review-status">${item.isCorrect
                            ? (isEn ? "✓ Correct (+1 pt)" : "✓ Correcto (+1 pt)")
                            : (isEn ? "✗ Incorrect (0 pts)" : "✗ Incorrecto (0 pts)")}</span>
                    </div>
                    <div class="review-content-row">
                        <div>${isEn ? 'Your Pinyin:' : 'Tu Pinyin:'} <code>${item.userAnswer}</code></div>
                        <div>${isEn ? 'Expected Pinyin:' : 'Pinyin esperado:'} <code>${item.correctAnswer}</code></div>
                    </div>
                </div>
            `).join('');

        case 3:
            return (details.phase3 || []).map((item) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>題目：${item.oracion}</span>
                        <span class="review-status">${item.isCorrect ? '✓ 正確 (+1 pt)' : '✗ 錯誤 (0 pts)'}</span>
                    </div>
                    <div class="review-content-row">
                        <div>你的答案：<strong>${item.userAnswer}</strong></div>
                        <div>正確答案：<strong style="color:var(--accent);">${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

        case 4:
            return (details.phase4 || []).map((item) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>題目：${item.oracion}</span>
                        <span class="review-status">${item.isCorrect ? '✓ 正確 (+1 pt)' : '✗ 錯誤 (0 pts)'}</span>
                    </div>
                    <div class="review-content-row">
                        <div>你的選擇：<strong>${item.userAnswer}</strong></div>
                        <div>正確選項：<strong style="color:var(--accent);">${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

        case 5:
            return (details.phase5 || []).map((item, idx) => `
                <div class="review-item ${item.eval.puntaje >= 1 ? 'correct' : item.eval.puntaje > 0 ? 'partial' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>情境 ${idx + 1}：${item.escenario}</span>
                        <span class="review-status">${item.eval.puntaje} / 1 pt</span>
                    </div>
                    <div class="review-q-prompt">
                        <strong>問題：</strong> ${item.pregunta}
                    </div>
                    <div class="review-content-row">
                        <div>你的回答：<strong style="font-family:'Noto Sans TC';">${item.userAnswer}</strong></div>
                    </div>
                    <div class="review-ai-feedback">
                        <p><strong>${isEn ? 'Teacher Feedback:' : '教師評語：'}</strong> ${item.eval.comentario || (isEn ? 'Evaluated.' : '已完成評估。')}</p>
                        ${item.eval.correccion_sugerida ? `
                            <p><strong>${isEn ? 'Suggested Answer:' : '建議範例：'}</strong> <span style="font-family:'Noto Sans TC'; font-size:1.05rem;">${item.eval.correccion_sugerida}</span></p>
                        ` : ''}
                    </div>
                </div>
            `).join('');

        case 6:
            return (details.phase6 || []).map((item) => `
                <div class="review-item ${item.eval.puntaje >= 1 ? 'correct' : item.eval.puntaje > 0 ? 'partial' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>${isEn ? 'Directive:' : 'Directriz:'} <strong style="color:var(--accent); font-size:1.1rem;">${item.caracter_asignado}</strong></span>
                        <span class="review-status">${item.eval.puntaje} / 1 pt</span>
                    </div>
                    <div class="review-q-prompt">
                        <strong>問題：</strong> ${item.pregunta}
                    </div>
                    <div class="review-content-row">
                        <div>你的造句：<strong style="font-family:'Noto Sans TC';">${item.userAnswer}</strong></div>
                    </div>
                    <div class="review-ai-feedback">
                        <p><strong>${isEn ? 'Teacher Feedback:' : '教師評語：'}</strong> ${item.eval.comentario || (isEn ? 'Evaluated.' : '已完成評估。')}</p>
                        ${item.eval.correccion_sugerida ? `
                            <p><strong>${isEn ? 'Suggested Answer:' : '建議範例：'}</strong> <span style="font-family:'Noto Sans TC'; font-size:1.05rem;">${item.eval.correccion_sugerida}</span></p>
                        ` : ''}
                    </div>
                </div>
            `).join('');

        case 7: {
            const vfHtml = (details.phase7_vf || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>是非題 ${idx + 1}：${item.afirmacion}</span>
                        <span class="review-status">${item.isCorrect ? '✓ 正確 (+1 pt)' : '✗ 錯誤 (0 pts)'}</span>
                    </div>
                    <div class="review-content-row">
                        <div>你的答案：<strong>${item.userAnswer}</strong></div>
                        <div>正確答案：<strong>${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

            const mcqHtml = (details.phase7_mcq || []).map((item, idx) => `
                <div class="review-item ${item.isCorrect ? 'correct' : 'incorrect'}">
                    <div class="review-item-header">
                        <span>單選題 ${idx + 1}：${item.pregunta}</span>
                        <span class="review-status">${item.isCorrect ? '✓ 正確 (+1 pt)' : '✗ 錯誤 (0 pts)'}</span>
                    </div>
                    <div class="review-content-row">
                        <div>你的選項：<strong>${item.userAnswer}</strong></div>
                        <div>正確選項：<strong>${item.correctAnswer}</strong></div>
                    </div>
                </div>
            `).join('');

            return `
                <div style="margin-bottom:1.5rem;">
                    <h4 style="margin-bottom:0.75rem; color:var(--text-secondary);">第一部分：是非題</h4>
                    ${vfHtml}
                </div>
                <div>
                    <h4 style="margin-bottom:0.75rem; color:var(--text-secondary);">第二部分：單選題</h4>
                    ${mcqHtml}
                </div>
            `;
        }

        default:
            return '';
    }
};

const initExamMode = () => {
    loadExamState();
    renderExam();
};

window.initExamMode = initExamMode;
window.renderExam = renderExam;
