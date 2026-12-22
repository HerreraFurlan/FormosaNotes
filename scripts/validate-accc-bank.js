/**
 * =====================================================
 * Formosa Notes — scripts/validate-accc-bank.js
 * Validador automatizado de bancos de preguntas ACCC (Local-First)
 *
 * Uso:
 *   node scripts/validate-accc-bank.js [ruta-opcional.json]
 *
 * Verifica:
 * 1. Validez JSON, esquema obligatorio, book/lesson e IDs únicos globales
 * 2. Prohibición de comillas dobles literales dentro de strings JSON
 * 3. Filtro estricto de Chino Tradicional de Taiwán (sin simplificados ni léxico continental)
 * 4. Calibración de dificultad (basico | estandar | avanzado)
 * 5. Integridad estructural de las 9 secciones:
 *    - listeningMcq, listeningDictation, clozeDrag, sentenceScramble,
 *      errorSpotting, dialogueComplete, readingVF, readingMcq, writingPrompts
 * 6. Backtracking exacto en sentenceScramble (al menos 1 respuesta válida usa exactamente fichas[])
 * 7. En writingPrompts, respuestas_modelo contienen literalmente todas palabras_obligatorias
 * 8. Paridad ES/EN de explicaciones, pistas, escenarios y rúbricas
 * 9. Auditoría psicométrica de distribución A/B/C/D
 * =====================================================
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'data', 'accc', 'manifest.json');

const VALID_DIFFICULTIES = new Set(['basico', 'estandar', 'avanzado']);
const VALID_WRITING_KINDS = new Set(['situational', 'required_word']);

// Exact reliable Simplified-only trap list (reused from scripts/validate-tocfl-bank.js)
const STRICT_SIMPLIFIED = [
    '这', '国', '学', '车', '门', '说', '时', '发', '来', '买', '卖', '点', '东', '书',
    '画', '药', '头', '净', '脏', '乱', '辆', '裤', '袜', '谢', '邮', '给', '让', '试',
    '还', '过', '听', '读', '问', '习', '见', '关', '开', '电', '飞', '话', '请', '认',
    '欢', '乐', '银', '场', '园', '饭', '馆', '钱', '钥', '扫', '衬', '汉', '语', '湾',
    '体', '医', '边', '觉', '谁', '么', '张', '条', '块', '种', '对', '错', '经', '虽',
    '为', '两', '钟', '现', '应', '该', '准', '备', '复', '网', '篮', '墙', '纸', '齿',
    '伤', '处', '静', '环', '间', '离', '树', '镜', '诉', '报', '养', '项', '变', '请',
    '结', '晒', '烫', '讲', '节', '迟', '约', '刚', '轻', '纪', '顾', '杂', '盘',
    '识', '毕', '业', '兴', '装', '样', '们', '师', '机'
];

const MAINLAND_LEXICON = [
    { term: '地铁', suggest: '捷運' },
    { term: '地鐵', suggest: '捷運' },
    { term: '出租车', suggest: '計程車' },
    { term: '出租車', suggest: '計程車' },
    { term: '公交车', suggest: '公車' },
    { term: '公交車', suggest: '公車' },
    { term: '自行车', suggest: '腳踏車' },
    { term: '自行車', suggest: '腳踏車' },
    { term: '土豆', suggest: '馬鈴薯' },
    { term: '西红柿', suggest: '番茄' },
    { term: '西紅柿', suggest: '番茄' },
    { term: '盒饭', suggest: '便當' },
    { term: '盒飯', suggest: '便當' },
    { term: '怎么了', suggest: '怎麼了 (Traditional)' }
];

const errors = [];
const warnings = [];
const seenIds = new Set();

const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

const stripPunctAndSpaces = (str) =>
    String(str || '').replace(/[\s，。？！、；：「」『』（）(),.?!;:'"“”‘’—–-]/g, '');

const canBuildExact = (target, tokens) => {
    const cleanTarget = stripPunctAndSpaces(target);
    const cleanTokens = tokens.map(t => stripPunctAndSpaces(t));
    if (cleanTokens.some(t => !t)) return false;
    const totalLen = cleanTokens.reduce((sum, t) => sum + t.length, 0);
    if (totalLen !== cleanTarget.length) return false;

    const used = new Array(cleanTokens.length).fill(false);
    const dfs = (pos) => {
        if (pos === cleanTarget.length) return true;
        const tried = new Set();
        for (let i = 0; i < cleanTokens.length; i++) {
            if (used[i]) continue;
            const tok = cleanTokens[i];
            if (tried.has(tok)) continue;
            if (cleanTarget.startsWith(tok, pos)) {
                tried.add(tok);
                used[i] = true;
                if (dfs(pos + tok.length)) return true;
                used[i] = false;
            }
        }
        return false;
    };
    return dfs(0);
};

const checkNoDoubleQuotes = (val, ctx) => {
    if (typeof val === 'string') {
        if (val.includes('"')) {
            fail(`[Comillas] Comilla doble literal (") encontrada en ${ctx}: ${val}`);
        }
    } else if (Array.isArray(val)) {
        val.forEach((v, i) => checkNoDoubleQuotes(v, `${ctx}[${i}]`));
    } else if (val && typeof val === 'object') {
        Object.entries(val).forEach(([k, v]) => checkNoDoubleQuotes(v, `${ctx}.${k}`));
    }
};

const checkChineseText = (text, ctx) => {
    if (!text || typeof text !== 'string') return;
    for (const ch of STRICT_SIMPLIFIED) {
        if (text.includes(ch)) {
            fail(`[Chino Simplificado] "${ch}" detectado en ${ctx}: "${text}"`);
        }
    }
    if (/(?:吃|煮|買|賣|碗|盤|炒)面(?![對包])/.test(text)) {
        fail(`[Carácter] Posible uso de 面 en lugar de 麵 para fideos en ${ctx}: "${text}"`);
    }
    if (/(?:這|那|哪|家|教室|房間|學校|公園|銀行|郵局|皮包)里/.test(text)) {
        fail(`[Carácter] Posible uso de 里 en lugar de 裡 en ${ctx}: "${text}"`);
    }
    if (/雜志/.test(text)) {
        fail(`[Carácter] Posible uso de 雜志 en lugar de 雜誌 en ${ctx}: "${text}"`);
    }
    for (const { term, suggest } of MAINLAND_LEXICON) {
        if (text.includes(term)) {
            warn(`[Léxico continental] "${term}" en ${ctx} (en Taiwán usar ${suggest})`);
        }
    }
};

const checkBilingualText = (obj, label, ctx) => {
    if (!obj || typeof obj !== 'object') {
        fail(`[${label}] Falta objeto bilingüe en ${ctx}`);
        return;
    }
    if (!obj.es || !String(obj.es).trim()) fail(`[${label}:es] Vacío en ${ctx}`);
    if (!obj.en || !String(obj.en).trim()) fail(`[${label}:en] Vacío en ${ctx}`);
};

const checkBilingualArray = (obj, label, ctx, minLen = 2) => {
    if (!obj || typeof obj !== 'object') {
        fail(`[${label}] Falta objeto bilingüe en ${ctx}`);
        return;
    }
    if (!Array.isArray(obj.es) || obj.es.length < minLen) {
        fail(`[${label}:es] Debe tener al menos ${minLen} elementos en ${ctx}`);
    }
    if (!Array.isArray(obj.en) || obj.en.length < minLen) {
        fail(`[${label}:en] Debe tener al menos ${minLen} elementos en ${ctx}`);
    }
    if (Array.isArray(obj.es) && Array.isArray(obj.en) && obj.es.length !== obj.en.length) {
        fail(`[${label}] Paridad ES/EN rota (${obj.es.length} vs ${obj.en.length}) en ${ctx}`);
    }
    (obj.es || []).forEach((s, i) => {
        if (!String(s || '').trim()) fail(`[${label}:es[${i}]] Vacío en ${ctx}`);
    });
    (obj.en || []).forEach((s, i) => {
        if (!String(s || '').trim()) fail(`[${label}:en[${i}]] Vacío en ${ctx}`);
    });
};

const checkId = (id, ctx) => {
    if (!id || typeof id !== 'string' || !id.trim()) {
        fail(`[ID] Falta id en ${ctx}`);
    } else if (seenIds.has(id)) {
        fail(`[ID duplicado] ${id} en ${ctx}`);
    } else {
        seenIds.add(id);
    }
};

const checkDifficulty = (diff, ctx) => {
    if (!VALID_DIFFICULTIES.has(diff)) {
        fail(`[Dificultad] Valor inválido "${diff}" en ${ctx} (esperado: basico | estandar | avanzado)`);
    }
};

const checkTargetWords = (tw, ctx) => {
    if (!Array.isArray(tw) || tw.length === 0) {
        fail(`[targetWords] Debe ser un arreglo no vacío en ${ctx}`);
    } else {
        tw.forEach((w, i) => checkChineseText(w, `${ctx}.targetWords[${i}]`));
    }
};

const validateOptionsAndAnswer = (options, answer, ctx, answerCounts, expectedExactLen = null) => {
    if (!Array.isArray(options) || options.length < 3) {
        fail(`[Opciones] Se requieren al menos 3 opciones en ${ctx}`);
        return;
    }
    if (expectedExactLen !== null && options.length !== expectedExactLen) {
        fail(`[Opciones] Se requieren exactamente ${expectedExactLen} opciones en ${ctx} (encontradas ${options.length})`);
    }
    const normOpts = options.map(o => String(o || '').trim());
    if (normOpts.some(o => !o)) {
        fail(`[Opciones] Hay una opción vacía en ${ctx}`);
    }
    if (new Set(normOpts).size !== normOpts.length) {
        fail(`[Opciones] Opciones duplicadas en ${ctx}`);
    }
    normOpts.forEach((o, i) => checkChineseText(o, `${ctx}.opciones[${i}]`));
    if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) {
        fail(`[Respuesta] Índice (${answer}) fuera de rango en ${ctx}`);
    } else if (answerCounts) {
        answerCounts[answer] = (answerCounts[answer] || 0) + 1;
    }
};

const validateBankFile = (filePath) => {
    if (!fs.existsSync(filePath)) {
        fail(`Archivo no encontrado: ${filePath}`);
        return;
    }
    let data;
    try {
        data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (e) {
        fail(`JSON inválido en ${filePath}: ${e.message}`);
        return;
    }

    const bankLabel = path.basename(filePath);
    checkNoDoubleQuotes(data, bankLabel);

    if (!data.bankId || typeof data.bankId !== 'string') fail(`[Esquema] Falta bankId en ${bankLabel}`);
    if (typeof data.book !== 'number' || data.book < 1) fail(`[Esquema] book inválido en ${bankLabel}`);
    if (typeof data.lesson !== 'number' || data.lesson < 1) fail(`[Esquema] lesson inválido en ${bankLabel}`);

    const answerCounts = {};
    const counts = {
        listeningMcq: 0,
        listeningDictation: 0,
        clozeDrag: 0,
        sentenceScramble: 0,
        errorSpotting: 0,
        dialogueComplete: 0,
        readingVF: 0,
        readingMcq: 0,
        writingPrompts: 0
    };

    // 1. listeningMcq
    (data.listeningMcq || []).forEach((it, idx) => {
        counts.listeningMcq++;
        const ctx = `${bankLabel}:listeningMcq[${idx}](${it.id || '?'})`;
        checkId(it.id, ctx);
        checkDifficulty(it.difficulty, ctx);
        if (it.tipo !== 'dialogo' && it.tipo !== 'enunciado') {
            fail(`[listeningMcq] tipo inválido "${it.tipo}" en ${ctx}`);
        }
        if (!Array.isArray(it.turnos) || it.turnos.length === 0) {
            fail(`[listeningMcq] Falta turnos[] en ${ctx}`);
        } else {
            it.turnos.forEach((t, ti) => {
                if (!t.hablante) fail(`[listeningMcq] Falta hablante en ${ctx}.turnos[${ti}]`);
                if (t.genero !== 'male' && t.genero !== 'female') {
                    fail(`[listeningMcq] genero inválido "${t.genero}" en ${ctx}.turnos[${ti}]`);
                }
                if (!t.texto || !String(t.texto).trim()) fail(`[listeningMcq] texto vacío en ${ctx}.turnos[${ti}]`);
                checkChineseText(t.texto, `${ctx}.turnos[${ti}]`);
            });
        }
        if (!it.pregunta || !String(it.pregunta).trim()) fail(`[listeningMcq] Falta pregunta en ${ctx}`);
        checkChineseText(it.pregunta, `${ctx}.pregunta`);
        validateOptionsAndAnswer(it.opciones, it.respuesta_correcta, ctx, answerCounts);
        checkTargetWords(it.targetWords, ctx);
        checkBilingualText(it.explanation, 'explanation', ctx);
    });

    // 2. listeningDictation
    (data.listeningDictation || []).forEach((it, idx) => {
        counts.listeningDictation++;
        const ctx = `${bankLabel}:listeningDictation[${idx}](${it.id || '?'})`;
        checkId(it.id, ctx);
        checkDifficulty(it.difficulty, ctx);
        if (!it.texto || !String(it.texto).trim()) fail(`[listeningDictation] Falta texto en ${ctx}`);
        checkChineseText(it.texto, `${ctx}.texto`);
        if (!it.pinyin || !String(it.pinyin).trim()) fail(`[listeningDictation] Falta pinyin en ${ctx}`);
        if (!Array.isArray(it.aceptables_hanzi) || it.aceptables_hanzi.length === 0) {
            fail(`[listeningDictation] Falta aceptables_hanzi[] en ${ctx}`);
        } else {
            it.aceptables_hanzi.forEach((h, hi) => checkChineseText(h, `${ctx}.aceptables_hanzi[${hi}]`));
        }
        checkBilingualText(it.pista, 'pista', ctx);
        checkTargetWords(it.targetWords, ctx);
        checkBilingualText(it.explanation, 'explanation', ctx);
    });

    // 3. clozeDrag
    (data.clozeDrag || []).forEach((it, idx) => {
        counts.clozeDrag++;
        const ctx = `${bankLabel}:clozeDrag[${idx}](${it.id || '?'})`;
        checkId(it.id, ctx);
        checkDifficulty(it.difficulty, ctx);
        if (!it.oracion || !it.oracion.includes('[ ___ ]')) {
            fail(`[clozeDrag] Falta marcador [ ___ ] en ${ctx}`);
        }
        checkChineseText(it.oracion, `${ctx}.oracion`);
        const ans = String(it.palabra_faltante || '').trim();
        if (!ans) fail(`[clozeDrag] Falta palabra_faltante en ${ctx}`);
        checkChineseText(ans, `${ctx}.palabra_faltante`);
        if (!Array.isArray(it.distractores) || it.distractores.length < 2) {
            fail(`[clozeDrag] Se requieren al menos 2 distractores en ${ctx}`);
        } else {
            const normD = it.distractores.map(d => String(d || '').trim());
            if (normD.includes(ans)) {
                fail(`[clozeDrag] distractor duplica palabra_faltante "${ans}" en ${ctx}`);
            }
            if (new Set(normD).size !== normD.length) {
                fail(`[clozeDrag] distractores duplicados en ${ctx}`);
            }
            normD.forEach((d, di) => checkChineseText(d, `${ctx}.distractores[${di}]`));
        }
        checkTargetWords(it.targetWords, ctx);
        checkBilingualText(it.explanation, 'explanation', ctx);
    });

    // 4. sentenceScramble
    (data.sentenceScramble || []).forEach((it, idx) => {
        counts.sentenceScramble++;
        const ctx = `${bankLabel}:sentenceScramble[${idx}](${it.id || '?'})`;
        checkId(it.id, ctx);
        checkDifficulty(it.difficulty, ctx);
        checkBilingualText(it.pista, 'pista', ctx);
        if (!Array.isArray(it.fichas) || it.fichas.length < 3) {
            fail(`[sentenceScramble] Se requieren al menos 3 fichas en ${ctx}`);
        } else {
            it.fichas.forEach((f, fi) => checkChineseText(f, `${ctx}.fichas[${fi}]`));
        }
        if (!Array.isArray(it.respuestas_validas) || it.respuestas_validas.length === 0) {
            fail(`[sentenceScramble] Falta respuestas_validas[] en ${ctx}`);
        } else {
            it.respuestas_validas.forEach((r, ri) => checkChineseText(r, `${ctx}.respuestas_validas[${ri}]`));
            if (Array.isArray(it.fichas) && it.fichas.length >= 3) {
                const matched = it.respuestas_validas.some(r => canBuildExact(r, it.fichas));
                if (!matched) {
                    fail(`[sentenceScramble] Ninguna respuesta_valida coincide exactamente con fichas [${it.fichas.join(' | ')}] en ${ctx}`);
                }
            }
        }
        if (!it.targetGrammar || !String(it.targetGrammar).trim()) {
            fail(`[sentenceScramble] Falta targetGrammar en ${ctx}`);
        }
        checkTargetWords(it.targetWords, ctx);
        checkBilingualText(it.explanation, 'explanation', ctx);
    });

    // 5. errorSpotting
    (data.errorSpotting || []).forEach((it, idx) => {
        counts.errorSpotting++;
        const ctx = `${bankLabel}:errorSpotting[${idx}](${it.id || '?'})`;
        checkId(it.id, ctx);
        checkDifficulty(it.difficulty, ctx);
        if (!Array.isArray(it.segmentos) || it.segmentos.length !== 4) {
            fail(`[errorSpotting] segmentos[] debe tener exactamente 4 elementos en ${ctx}`);
        } else {
            it.segmentos.forEach((s, si) => checkChineseText(s, `${ctx}.segmentos[${si}]`));
        }
        if (!Number.isInteger(it.indice_error) || it.indice_error < 0 || it.indice_error > 3) {
            fail(`[errorSpotting] indice_error (${it.indice_error}) fuera de rango [0..3] en ${ctx}`);
        }
        validateOptionsAndAnswer(it.correcciones, it.correccion_correcta, ctx, answerCounts, 4);
        if (!it.oracion_corregida || !String(it.oracion_corregida).trim()) {
            fail(`[errorSpotting] Falta oracion_corregida en ${ctx}`);
        }
        checkChineseText(it.oracion_corregida, `${ctx}.oracion_corregida`);
        if (!it.targetGrammar || !String(it.targetGrammar).trim()) {
            fail(`[errorSpotting] Falta targetGrammar en ${ctx}`);
        }
        checkTargetWords(it.targetWords, ctx);
        checkBilingualText(it.explanation, 'explanation', ctx);
    });

    // 6. dialogueComplete
    (data.dialogueComplete || []).forEach((it, idx) => {
        counts.dialogueComplete++;
        const ctx = `${bankLabel}:dialogueComplete[${idx}](${it.id || '?'})`;
        checkId(it.id, ctx);
        checkDifficulty(it.difficulty, ctx);
        if (!Array.isArray(it.turnos) || it.turnos.length < 2) {
            fail(`[dialogueComplete] turnos[] debe tener al menos 2 turnos en ${ctx}`);
        } else {
            const huecos = it.turnos.filter(t => t.hueco === true);
            if (huecos.length !== 1) {
                fail(`[dialogueComplete] Debe haber exactamente 1 turno con hueco:true en ${ctx} (encontrados ${huecos.length})`);
            }
            it.turnos.forEach((t, ti) => {
                if (!t.hablante) fail(`[dialogueComplete] Falta hablante en ${ctx}.turnos[${ti}]`);
                if (!t.hueco) {
                    if (!t.texto || !String(t.texto).trim()) fail(`[dialogueComplete] texto vacío en ${ctx}.turnos[${ti}]`);
                    checkChineseText(t.texto, `${ctx}.turnos[${ti}]`);
                }
            });
        }
        validateOptionsAndAnswer(it.opciones, it.respuesta_correcta, ctx, answerCounts, 4);
        checkTargetWords(it.targetWords, ctx);
        checkBilingualText(it.explanation, 'explanation', ctx);
    });

    // 7. readingVF
    (data.readingVF || []).forEach((story, idx) => {
        counts.readingVF++;
        const ctx = `${bankLabel}:readingVF[${idx}](${story.id || '?'})`;
        checkId(story.id, ctx);
        checkDifficulty(story.difficulty, ctx);
        if (!story.titulo || !String(story.titulo).trim()) fail(`[readingVF] Falta titulo en ${ctx}`);
        checkChineseText(story.titulo, `${ctx}.titulo`);
        if (!story.historia || !String(story.historia).trim()) fail(`[readingVF] Falta historia en ${ctx}`);
        checkChineseText(story.historia, `${ctx}.historia`);
        if (!Array.isArray(story.verdadero_falso) || story.verdadero_falso.length < 2) {
            fail(`[readingVF] Se requieren al menos 2 afirmaciones verdadero_falso en ${ctx}`);
        } else {
            story.verdadero_falso.forEach((q, qi) => {
                const qCtx = `${ctx}.verdadero_falso[${qi}](${q.id || '?'})`;
                checkId(q.id, qCtx);
                if (!q.afirmacion || !String(q.afirmacion).trim()) fail(`[readingVF] afirmacion vacía en ${qCtx}`);
                checkChineseText(q.afirmacion, `${qCtx}.afirmacion`);
                if (typeof q.es_verdadera !== 'boolean') {
                    fail(`[readingVF] es_verdadera debe ser boolean en ${qCtx}`);
                }
                checkBilingualText(q.explanation, 'explanation', qCtx);
            });
        }
        checkTargetWords(story.targetWords, ctx);
    });

    // 8. readingMcq
    (data.readingMcq || []).forEach((story, idx) => {
        counts.readingMcq++;
        const ctx = `${bankLabel}:readingMcq[${idx}](${story.id || '?'})`;
        checkId(story.id, ctx);
        checkDifficulty(story.difficulty, ctx);
        if (!story.titulo || !String(story.titulo).trim()) fail(`[readingMcq] Falta titulo en ${ctx}`);
        checkChineseText(story.titulo, `${ctx}.titulo`);
        if (!story.historia || !String(story.historia).trim()) fail(`[readingMcq] Falta historia en ${ctx}`);
        checkChineseText(story.historia, `${ctx}.historia`);
        if (!Array.isArray(story.opcion_multiple) || story.opcion_multiple.length < 2) {
            fail(`[readingMcq] Se requieren al menos 2 preguntas opcion_multiple en ${ctx}`);
        } else {
            story.opcion_multiple.forEach((q, qi) => {
                const qCtx = `${ctx}.opcion_multiple[${qi}](${q.id || '?'})`;
                checkId(q.id, qCtx);
                if (!q.pregunta || !String(q.pregunta).trim()) fail(`[readingMcq] pregunta vacía en ${qCtx}`);
                checkChineseText(q.pregunta, `${qCtx}.pregunta`);
                validateOptionsAndAnswer(q.opciones, q.respuesta_correcta, qCtx, answerCounts);
                checkBilingualText(q.explanation, 'explanation', qCtx);
            });
        }
        checkTargetWords(story.targetWords, ctx);
    });

    // 9. writingPrompts
    (data.writingPrompts || []).forEach((it, idx) => {
        counts.writingPrompts++;
        const ctx = `${bankLabel}:writingPrompts[${idx}](${it.id || '?'})`;
        checkId(it.id, ctx);
        checkDifficulty(it.difficulty, ctx);
        if (!VALID_WRITING_KINDS.has(it.kind)) {
            fail(`[writingPrompts] kind inválido "${it.kind}" en ${ctx} (esperado: situational | required_word)`);
        }
        checkBilingualText(it.escenario, 'escenario', ctx);
        if (!it.pregunta || !String(it.pregunta).trim()) fail(`[writingPrompts] Falta pregunta en ${ctx}`);
        checkChineseText(it.pregunta, `${ctx}.pregunta`);
        if (!it.estructura_objetivo || !String(it.estructura_objetivo).trim()) {
            fail(`[writingPrompts] Falta estructura_objetivo en ${ctx}`);
        }
        if (!Array.isArray(it.palabras_obligatorias) || it.palabras_obligatorias.length === 0) {
            fail(`[writingPrompts] Falta palabras_obligatorias[] en ${ctx}`);
        } else {
            it.palabras_obligatorias.forEach((w, wi) => checkChineseText(w, `${ctx}.palabras_obligatorias[${wi}]`));
        }
        if (!Array.isArray(it.respuestas_modelo) || it.respuestas_modelo.length === 0) {
            fail(`[writingPrompts] Se requiere al menos 1 respuesta_modelo en ${ctx}`);
        } else {
            it.respuestas_modelo.forEach((rm, ri) => {
                checkChineseText(rm, `${ctx}.respuestas_modelo[${ri}]`);
                (it.palabras_obligatorias || []).forEach(reqWord => {
                    if (!String(rm || '').includes(reqWord)) {
                        fail(`[writingPrompts] respuestas_modelo[${ri}] ("${rm}") no contiene palabra obligatoria "${reqWord}" en ${ctx}`);
                    }
                });
            });
        }
        checkBilingualArray(it.rubrica, 'rubrica', ctx, 2);
        checkTargetWords(it.targetWords, ctx);
    });

    // Psychometric distribution check
    const totalMcq = Object.values(answerCounts).reduce((a, b) => a + b, 0);
    if (totalMcq >= 8) {
        const letters = ['A', 'B', 'C', 'D'];
        for (const [idxStr, count] of Object.entries(answerCounts)) {
            const pct = Math.round((count / totalMcq) * 100);
            if (pct > 40) {
                warn(`[Psicometría] Sesgo de respuesta en ${bankLabel}: opción (${letters[idxStr] || idxStr}) concentra ${pct}% (${count}/${totalMcq})`);
            }
        }
    }

    const distSummary = ['0', '1', '2', '3'].map(k => `${['A', 'B', 'C', 'D'][k]}:${answerCounts[k] || 0}`).join(' ');
    console.log(`✔ ${bankLabel} | L${data.lesson} | MCQ(${totalMcq}): ${distSummary} | LM:${counts.listeningMcq} LD:${counts.listeningDictation} CD:${counts.clozeDrag} SS:${counts.sentenceScramble} ES:${counts.errorSpotting} DC:${counts.dialogueComplete} RVF:${counts.readingVF} RMC:${counts.readingMcq} WR:${counts.writingPrompts}`);
};

const cliArg = process.argv[2];
if (cliArg) {
    validateBankFile(path.resolve(process.cwd(), cliArg));
} else {
    if (!fs.existsSync(MANIFEST_PATH)) {
        fail(`Falta manifest: ${MANIFEST_PATH}`);
    } else {
        const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
        (manifest.banks || []).forEach(b => {
            validateBankFile(path.join(ROOT, b.path));
        });
    }
}

console.log('=====================================================');
console.log('Formosa Notes — ACCC Bank Validation Report');
console.log('=====================================================');
console.log(`IDs únicos   : ${seenIds.size}`);
console.log(`Advertencias : ${warnings.length}`);
console.log(`Errores      : ${errors.length}`);

if (warnings.length) {
    console.log('\n--- ADVERTENCIAS ---');
    warnings.forEach(w => console.log('  ⚠', w));
}
if (errors.length) {
    console.log('\n--- ERRORES ---');
    errors.forEach(e => console.log('  ✖', e));
    process.exit(1);
}

console.log('\n✔ BANCO ACCC VALIDADO SIN ERRORES.');
