/**
 * =====================================================
 * Formosa Notes — scripts/validate-i18n.js
 * Validador automatizado de calidad i18n (CI / local)
 *
 * Verifica:
 * 1. Validez JSON y paridad exacta de claves entre todos los idiomas en locales/*
 * 2. Integridad de placeholders ({param}) entre idiomas
 * 3. Cobertura 100% de data/core.json (palabras + estructuras) en cada content.json
 * 4. Existencia de todas las claves usadas en index.html y js/*.js
 * 5. Ausencia de ramificaciones binarias prohibidas (isEn, getLanguage() === 'en', etc.)
 * 6. Sintaxis válida en todos los archivos js/*.js
 * =====================================================
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const LOCALES_DIR = path.join(ROOT, 'locales');
const CORE_PATH = path.join(ROOT, 'data', 'core.json');
const UI_NAMESPACES = ['ui', 'exam', 'oral', 'syntax', 'ai'];

const errors = [];
const warnings = [];

const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

/**
 * Aplana un objeto JSON anidado a rutas con punto: { a: { b: "x" } } -> { "a.b": "x" }
 */
const flattenObject = (obj, prefix = '', out = {}) => {
    for (const [k, v] of Object.entries(obj || {})) {
        const key = prefix ? `${prefix}.${k}` : k;
        if (v && typeof v === 'object' && !Array.isArray(v)) {
            flattenObject(v, key, out);
        } else {
            out[key] = v;
        }
    }
    return out;
};

const extractPlaceholders = (str) => {
    if (typeof str !== 'string') return [];
    const set = new Set();
    for (const m of str.matchAll(/\{([a-zA-Z0-9_]+)\}/g)) {
        set.add(m[1]);
    }
    return [...set].sort();
};

// 1. Discover languages
const langs = fs.readdirSync(LOCALES_DIR).filter(d =>
    fs.statSync(path.join(LOCALES_DIR, d)).isDirectory()
).sort();

if (langs.length < 2) {
    fail(`Se esperaban al menos 2 idiomas en locales/, encontrados: ${langs.join(', ')}`);
}

const baseLang = langs.includes('es') ? 'es' : langs[0];
const allUiFlatByLang = {};

// 2. Validate UI namespaces JSON + key parity + placeholder parity
for (const lang of langs) {
    allUiFlatByLang[lang] = {};
    for (const ns of UI_NAMESPACES) {
        const filePath = path.join(LOCALES_DIR, lang, `${ns}.json`);
        if (!fs.existsSync(filePath)) {
            fail(`Falta archivo de namespace: locales/${lang}/${ns}.json`);
            continue;
        }
        try {
            const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            const flat = flattenObject(parsed, ns === 'ui' ? '' : ns);
            Object.assign(allUiFlatByLang[lang], flat);
        } catch (e) {
            fail(`JSON inválido en locales/${lang}/${ns}.json: ${e.message}`);
        }
    }
}

const baseFlat = allUiFlatByLang[baseLang] || {};
const baseKeys = new Set(Object.keys(baseFlat));

for (const lang of langs) {
    if (lang === baseLang) continue;
    const targetFlat = allUiFlatByLang[lang] || {};
    const targetKeys = new Set(Object.keys(targetFlat));

    for (const k of baseKeys) {
        if (!targetKeys.has(k)) {
            fail(`[Paridad] Clave presente en "${baseLang}" pero faltante en "${lang}": ${k}`);
        } else {
            const pBase = extractPlaceholders(baseFlat[k]);
            const pTarget = extractPlaceholders(targetFlat[k]);
            if (JSON.stringify(pBase) !== JSON.stringify(pTarget)) {
                fail(`[Placeholders] Desajuste en "${k}": ${baseLang}=[${pBase}] vs ${lang}=[${pTarget}]`);
            }
        }
    }
    for (const k of targetKeys) {
        if (!baseKeys.has(k)) {
            fail(`[Paridad] Clave extra en "${lang}" ausente en "${baseLang}": ${k}`);
        }
    }
}

// 3. Validate data/core.json vs locales/{lang}/content.json
if (!fs.existsSync(CORE_PATH)) {
    fail('Falta data/core.json');
} else {
    const core = JSON.parse(fs.readFileSync(CORE_PATH, 'utf8'));
    const coreWordIds = [];
    const coreStructIds = [];
    for (const [col, arr] of Object.entries(core)) {
        if (!Array.isArray(arr)) continue;
        if (col === 'estructuras') {
            arr.forEach(s => s?.id && coreStructIds.push(s.id));
        } else {
            arr.forEach(w => w?.id && coreWordIds.push(w.id));
        }
    }

    for (const lang of langs) {
        const contentPath = path.join(LOCALES_DIR, lang, 'content.json');
        if (!fs.existsSync(contentPath)) {
            fail(`Falta locales/${lang}/content.json`);
            continue;
        }
        try {
            const content = JSON.parse(fs.readFileSync(contentPath, 'utf8'));
            const words = content.words || {};
            const structs = content.structures || {};
            const missingWords = coreWordIds.filter(id => !words[id] || !words[id].meaning);
            const missingStructs = coreStructIds.filter(id => !structs[id] || !structs[id].nombre);
            if (missingWords.length > 0) {
                fail(`[Content:${lang}] Faltan ${missingWords.length} palabras (ej: ${missingWords.slice(0, 5).join(', ')})`);
            }
            if (missingStructs.length > 0) {
                fail(`[Content:${lang}] Faltan ${missingStructs.length} estructuras (ej: ${missingStructs.slice(0, 5).join(', ')})`);
            }
        } catch (e) {
            fail(`JSON inválido en locales/${lang}/content.json: ${e.message}`);
        }
    }
}

// 4. Validate keys referenced in index.html and js/*.js
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const referencedKeys = new Set();
for (const m of html.matchAll(/data-i18n(?:-[a-z]+)?="([^"]+)"/g)) {
    referencedKeys.add(m[1]);
}

const jsDir = path.join(ROOT, 'js');
const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort();

const forbiddenPatterns = [
    { name: 'isExamEnglish', regex: /\bisExamEnglish\b/ },
    { name: 'isAILangEnglish', regex: /\bisAILangEnglish\b/ },
    { name: 'isQuickOralEnglish', regex: /\bisQuickOralEnglish\b/ },
    { name: 'isEn ternary/var', regex: /\bisEn\b/ },
    { name: "getLanguage() === 'en'", regex: /getLanguage\(\)\s*===?\s*['"]en['"]/ }
];

for (const f of jsFiles) {
    const filePath = path.join(jsDir, f);
    const src = fs.readFileSync(filePath, 'utf8');

    // Syntax check via node --check
    try {
        execFileSync(process.execPath, ['--check', filePath], { stdio: 'pipe' });
    } catch (e) {
        fail(`[Sintaxis JS] Error en js/${f}: ${e.stderr ? e.stderr.toString().trim() : e.message}`);
    }

    // Forbidden binary checks (outside i18n.js)
    if (f !== 'i18n.js') {
        for (const { name, regex } of forbiddenPatterns) {
            if (regex.test(src)) {
                fail(`[Regresión binaria] Patrón prohibido "${name}" encontrado en js/${f}`);
            }
        }
    }

    // Collect static translation calls (ignore dynamic prefix strings ending with '.')
    for (const m of src.matchAll(/\b(?:I18N\.t|t|tFn)\(\s*['"]([a-zA-Z0-9_.]+)['"]/g)) {
        if (f !== 'i18n.js' && !m[1].endsWith('.')) referencedKeys.add(m[1]);
    }
    for (const m of src.matchAll(/\btExam\(\s*['"]([a-zA-Z0-9_.]+)['"]/g)) {
        if (!m[1].endsWith('.')) referencedKeys.add(`exam.${m[1]}`);
    }
    for (const m of src.matchAll(/\btOral\(\s*['"]([a-zA-Z0-9_.]+)['"]/g)) {
        if (!m[1].endsWith('.')) referencedKeys.add(`oral.${m[1]}`);
    }
    for (const m of src.matchAll(/\btSyn\(\s*['"]([a-zA-Z0-9_.]+)['"]/g)) {
        if (!m[1].endsWith('.')) referencedKeys.add(`syntax.${m[1]}`);
    }
    for (const m of src.matchAll(/\btAI\(\s*['"]([a-zA-Z0-9_.]+)['"]/g)) {
        if (!m[1].endsWith('.')) referencedKeys.add(`ai.${m[1]}`);
    }
}

// Verify every referenced key exists in baseFlat (supporting pluralized _one/_other)
for (const k of referencedKeys) {
    if (!baseKeys.has(k) && !baseKeys.has(`${k}_other`) && !baseKeys.has(`${k}_one`)) {
        fail(`[Clave faltante] "${k}" se usa en código/HTML pero no existe en locales/${baseLang}/*.json`);
    }
}

// Report
console.log('=====================================================');
console.log('Formosa Notes — i18n Validation Report');
console.log('=====================================================');
console.log(`Idiomas detectados : ${langs.join(', ')}`);
console.log(`Claves UI (${baseLang})     : ${baseKeys.size}`);
console.log(`Claves referenciadas: ${referencedKeys.size}`);
console.log(`Archivos JS revisados: ${jsFiles.length}`);
console.log(`Advertencias        : ${warnings.length}`);
console.log(`Errores             : ${errors.length}`);

if (warnings.length) {
    console.log('\n--- ADVERTENCIAS ---');
    warnings.forEach(w => console.log('  ⚠', w));
}
if (errors.length) {
    console.log('\n--- ERRORES ---');
    errors.forEach(e => console.log('  ✖', e));
    process.exit(1);
}

console.log('\n✔ TODAS LAS VALIDACIONES i18n PASARON CORRECTAMENTE.');
