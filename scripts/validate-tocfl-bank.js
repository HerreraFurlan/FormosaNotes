/**
 * =====================================================
 * Formosa Notes — scripts/validate-tocfl-bank.js
 * Validador automatizado de bancos de preguntas TOCFL
 *
 * Uso:
 *   node scripts/validate-tocfl-bank.js [ruta-opcional.json]
 *
 * Verifica:
 * 1. Validez JSON, esquema obligatorio e IDs únicos globales
 * 2. Filtro estricto de Chino Tradicional de Taiwán (sin simplificados ni léxico continental)
 * 3. Géneros oficiales (6 tipos) y reglas maxPlays (1 o 2)
 * 4. Integridad de opciones, índices de respuesta y huecos {1}..{N} en Parte 4
 * 5. Paridad de explicaciones ES/EN y auditoría psicométrica de distribución A/B/C/D
 * =====================================================
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'data', 'tocfl', 'manifest.json');

const VALID_GENRES = new Set([
    'dialogue',
    'advertisement',
    'radio_show',
    'announcement',
    'speech',
    'weather_forecast',
    'note'
]);

// Caracteres exclusivamente simplificados (nunca existen como forma estándar en chino tradicional de Taiwán)
const SIMPLIFIED_ONLY_CHARS = new Set([
    '这', '国', '学', '车', '门', '说', '时', '发', '来', '买', '卖', '点', '东', '书',
    '画', '药', '头', '净', '脏', '乱', '辆', '裤', '袜', '谢', '邮', '给', '让', '试',
    '还', '过', '听', '读', '问', '习', '见', '关', '开', '电', '飞', '话', '请', '认',
    '欢', '乐', '银', '场', '园', '饭', '馆', '钱', '钥', '扫', '衬', '汉', '语', '湾',
    '体', '医', '院', '边', '觉', '谁', '什', '么', '个', '张', '只', '条', '块', '种',
    '对', '错', '经', '常', '虽', '然', '因', '为', '所', '两', '点', '钟', '现', '在',
    '应', '该', '准', '备', '复', '网', '篮', '墙', '窗', '户', '纸', '齿', '伤', '处',
    '静', '环', '间', '改', '离', '树', '头', '发', '裙', '带', '眼', '镜', '筷', '身',
    '注', '意', '告', '诉', '药', '报', '养', '符', '项', '变', '培', '戴', '忘', '匙',
    '裤', '请', '结', '晒', '烫', '讲', '喔', '刷', '睡', '节', '迟', '约', '全', '刚',
    '年', '轻', '纪', '照', '顾', '满', '杂', '志', '聊', '后', '散', '盘', '已', '食',
    '物', '送', '寄', '借', '收', '认', '识', '希', '毕', '业', '高', '兴', '感', '票',
    '另', '剩', '装', '这', '样', '必', '们', '您', '师', '校', '长', '医', '生', '机'
].filter(ch => ![
    // Safeguard: remove any characters that ARE valid Traditional Chinese!
    '年', '全', '全', '生', '必', '另', '另', '收', '借', '送', '寄', '物', '食', '已',
    '散', '聊', '高', '感', '票', '另', '剩', '必', '另', '注', '意', '告', '身', '眼',
    '裙', '房', '改', '培', '忘', '匙', '短', '袖', '刷', '睡', '約', '剛', '照', '滿',
    '在', '現', '所', '因', '常', '誰', '誰', '在', '中', '小', '大', '多', '少', '好',
    '有', '沒', '不', '是', '的', '了', '和', '跟', '給', '把', '被', '比', '才', '就',
    '再', '又', '很', '太', '最', '都', '也', '還', '只', '正', '戴', '穿', '帶', '拿',
    '用', '放', '停', '站', '過', '走', '跑', '煮', '洗', '病', '痛', '藥', '頭', '菜',
    '花', '樹', '狗', '貓', '魚', '書', '信', '封', '站', '城', '市', '路', '口', '山',
    '海', '天', '氣', '雨', '熱', '冷', '胖', '瘦', '重', '老', '新', '舊', '長', '短'
].includes(ch)));

// Exact reliable Simplified-only trap list (strict subset verified never valid in Taiwan Traditional)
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
    { term: '出租车', suggest: '計程車' },
    { term: '公交车', suggest: '公車' },
    { term: '自行车', suggest: '腳踏車' },
    { term: '土豆', suggest: '馬鈴薯' },
    { term: '西红柿', suggest: '番茄' },
    { term: '盒饭', suggest: '便當' },
    { term: '星期天', suggest: '星期天/禮拜天 (OK, evitar simplificado)' },
    { term: '怎么了', suggest: '怎麼了 (Traditional)' }
];

const errors = [];
const warnings = [];
const seenIds = new Set();

const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

const checkChineseText = (text, ctx) => {
    if (!text || typeof text !== 'string') return;
    for (const ch of STRICT_SIMPLIFIED) {
        if (text.includes(ch)) {
            fail(`[Chino Simplificado] "${ch}" detectado en ${ctx}: "${text}"`);
        }
    }
    if (/(?:吃|煮|買|賣|碗|盤|炒)面(?![對包])/.test(text)) {
        fail(`[Léxico/Carácter] Posible uso de 面 en lugar de 麵 para fideos en ${ctx}: "${text}"`);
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

const checkExplanation = (exp, ctx) => {
    if (!exp || typeof exp !== 'object') {
        fail(`[Explicación] Falta objeto explanation en ${ctx}`);
        return;
    }
    if (!exp.es || !String(exp.es).trim()) fail(`[Explicación:es] Vacía en ${ctx}`);
    if (!exp.en || !String(exp.en).trim()) fail(`[Explicación:en] Vacía en ${ctx}`);
};

const validateOptionsAndAnswer = (options, answer, ctx, answerCounts) => {
    if (!Array.isArray(options) || options.length < 3) {
        fail(`[Opciones] Se requieren al menos 3 opciones en ${ctx}`);
        return;
    }
    const normOpts = options.map(o => String(o || '').trim());
    if (new Set(normOpts).size !== normOpts.length) {
        fail(`[Opciones] Opciones duplicadas en ${ctx}`);
    }
    normOpts.forEach((o, i) => checkChineseText(o, `${ctx}.options[${i}]`));
    if (typeof answer !== 'number' || answer < 0 || answer >= options.length) {
        fail(`[Respuesta] Índice answer (${answer}) fuera de rango en ${ctx}`);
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
    if (!data.bankId) fail(`[Esquema] Falta bankId en ${bankLabel}`);
    if (!data.band) fail(`[Esquema] Falta band en ${bankLabel}`);
    if (!Array.isArray(data.sets) || data.sets.length === 0) fail(`[Esquema] Falta sets[] en ${bankLabel}`);

    const answerCounts = {};

    // 1. Listening
    (data.listening || []).forEach((it, idx) => {
        const ctx = `${bankLabel}:listening[${idx}](${it.id || '?'})`;
        if (!it.id) fail(`[ID] Falta id en ${ctx}`);
        else if (seenIds.has(it.id)) fail(`[ID duplicado] ${it.id}`);
        else seenIds.add(it.id);

        if (it.genre && !VALID_GENRES.has(it.genre)) {
            warn(`[Género] "${it.genre}" no es uno de los 6 géneros oficiales en ${ctx}`);
        }
        if (it.maxPlays !== 1 && it.maxPlays !== 2) {
            warn(`[Audio] maxPlays debería ser 1 o 2 en ${ctx} (recibido: ${it.maxPlays})`);
        }
        if (!Array.isArray(it.turns) || it.turns.length === 0) {
            fail(`[Audio] Falta turns[] en ${ctx}`);
        } else {
            it.turns.forEach((t, ti) => checkChineseText(t.text, `${ctx}.turns[${ti}]`));
        }
        checkChineseText(it.question, `${ctx}.question`);
        validateOptionsAndAnswer(it.options, it.answer, ctx, answerCounts);
        checkExplanation(it.explanation, ctx);
    });

    // 2. Reading Sentence
    (data.readingSentence || []).forEach((it, idx) => {
        const ctx = `${bankLabel}:readingSentence[${idx}](${it.id || '?'})`;
        if (!it.id) fail(`[ID] Falta id en ${ctx}`);
        else if (seenIds.has(it.id)) fail(`[ID duplicado] ${it.id}`);
        else seenIds.add(it.id);

        checkChineseText(it.sentence, `${ctx}.sentence`);
        checkChineseText(it.question, `${ctx}.question`);
        validateOptionsAndAnswer(it.options, it.answer, ctx, answerCounts);
        checkExplanation(it.explanation, ctx);
    });

    // 3. Reading Cloze (Part 3)
    (data.readingCloze || []).forEach((it, idx) => {
        const ctx = `${bankLabel}:readingCloze[${idx}](${it.id || '?'})`;
        if (!it.id) fail(`[ID] Falta id en ${ctx}`);
        else if (seenIds.has(it.id)) fail(`[ID duplicado] ${it.id}`);
        else seenIds.add(it.id);

        if (!it.sentence || !it.sentence.includes('____')) {
            fail(`[Cloze] Falta marcador ____ en ${ctx}`);
        }
        checkChineseText(it.sentence, `${ctx}.sentence`);
        validateOptionsAndAnswer(it.options, it.answer, ctx, answerCounts);
        checkExplanation(it.explanation, ctx);
    });

    // 4. Reading Paragraph Cloze (Part 4)
    (data.readingParagraphCloze || []).forEach((p, idx) => {
        const ctx = `${bankLabel}:readingParagraphCloze[${idx}](${p.id || '?'})`;
        if (!p.id) fail(`[ID] Falta id en ${ctx}`);
        else if (seenIds.has(p.id)) fail(`[ID duplicado] ${p.id}`);
        else seenIds.add(p.id);

        checkChineseText(p.passage, `${ctx}.passage`);
        const bank = p.bank || {};
        const bankKeys = Object.keys(bank);
        const blanks = Array.isArray(p.blanks) ? p.blanks : [];

        if (blanks.length === 0) {
            fail(`[Part 4] Falta blanks[] en ${ctx}`);
        }
        if (bankKeys.length !== blanks.length + 1) {
            warn(`[Part 4] Se esperan ${blanks.length + 1} opciones en bank (5 huecos + 1 distractor), encontradas ${bankKeys.length} en ${ctx}`);
        }
        Object.entries(bank).forEach(([k, v]) => checkChineseText(v, `${ctx}.bank.${k}`));

        const usedAns = new Set();
        blanks.forEach(b => {
            if (!p.passage || !p.passage.includes(`{${b.num}}`)) {
                fail(`[Part 4] Falta placeholder {${b.num}} en passage de ${ctx}`);
            }
            if (!bank[b.answer]) {
                fail(`[Part 4] La respuesta "${b.answer}" del hueco ${b.num} no existe en bank de ${ctx}`);
            }
            if (usedAns.has(b.answer)) {
                fail(`[Part 4] Respuesta duplicada "${b.answer}" entre huecos de ${ctx}`);
            }
            usedAns.add(b.answer);
            checkExplanation(b.explanation, `${ctx}.blank(${b.num})`);
        });
    });

    // 5. Reading Comprehension (Part 5)
    (data.readingComprehension || []).forEach((c, idx) => {
        const ctx = `${bankLabel}:readingComprehension[${idx}](${c.id || '?'})`;
        if (!c.id) fail(`[ID] Falta id en ${ctx}`);
        else if (seenIds.has(c.id)) fail(`[ID duplicado] ${c.id}`);
        else seenIds.add(c.id);

        checkChineseText(c.title, `${ctx}.title`);
        checkChineseText(c.passage, `${ctx}.passage`);
        (c.questions || []).forEach((q, qi) => {
            const qCtx = `${ctx}.q[${qi}](${q.id || '?'})`;
            if (!q.id) fail(`[ID] Falta id en ${qCtx}`);
            else if (seenIds.has(q.id)) fail(`[ID duplicado] ${q.id}`);
            else seenIds.add(q.id);

            checkChineseText(q.question, `${qCtx}.question`);
            validateOptionsAndAnswer(q.options, q.answer, qCtx, answerCounts);
            checkExplanation(q.explanation, qCtx);
        });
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

    console.log(`✔ Revisado ${bankLabel}: ${totalMcq} reactivos opción múltiple, ${(data.readingParagraphCloze || []).length} bloques Parte 4.`);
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
console.log('Formosa Notes — TOCFL Bank Validation Report');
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

console.log('\n✔ BANCO TOCFL VALIDADO SIN ERRORES.');
