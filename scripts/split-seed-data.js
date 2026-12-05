/**
 * One-time migration script:
 * Splits legacy js/data.js (ES) & js/data_en.js (EN) into:
 *   - data/core.json              (language-agnostic Chinese metadata, IDs, pinyin, zhuyin, tags)
 *   - locales/es/content.json     (Spanish meanings, notes, radical descriptions, example translations, structure texts)
 *   - locales/en/content.json     (English meanings, notes, radical descriptions, example translations, structure texts)
 */

const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const dataEsPath = path.join(ROOT, 'js', 'data.js');
const dataEnPath = path.join(ROOT, 'js', 'data_en.js');

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(dataEsPath, 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(dataEnPath, 'utf8'), ctx);

const esData = ctx.window.SEED_DATA;
const enData = ctx.window.SEED_DATA_EN;

if (!esData || !enData) {
    throw new Error('Could not load SEED_DATA or SEED_DATA_EN');
}

const core = {};
const esOverlay = { words: {}, structures: {} };
const enOverlay = { words: {}, structures: {} };

const collections = Object.keys(esData);

for (const col of collections) {
    if (col === 'estructuras') {
        core.estructuras = (esData.estructuras || []).map(s => {
            const { nombre, formula, ejemplo_espanol, notas, ...rest } = s;
            esOverlay.structures[s.id] = {
                nombre: nombre || '',
                formula: formula || '',
                ejemplo_traduccion: ejemplo_espanol || '',
                notas: notas || ''
            };
            return rest;
        });

        for (const s of (enData.estructuras || [])) {
            enOverlay.structures[s.id] = {
                nombre: s.nombre || '',
                formula: s.formula || '',
                ejemplo_traduccion: s.ejemplo_espanol || '',
                notas: s.notas || ''
            };
        }
    } else {
        core[col] = (esData[col] || []).map(w => {
            const { espanol, notas, radicales, ejemplos, ...rest } = w;
            const entry = { meaning: espanol || '' };
            if (notas) entry.notas = notas;
            if (Array.isArray(radicales) && radicales.length > 0) entry.radicales = radicales;
            if (Array.isArray(ejemplos) && ejemplos.length > 0) entry.ejemplos = ejemplos;
            esOverlay.words[w.id] = entry;
            return rest;
        });

        for (const w of (enData[col] || [])) {
            const entry = { meaning: w.espanol || '' };
            if (w.notas) entry.notas = w.notas;
            if (Array.isArray(w.radicales) && w.radicales.length > 0) entry.radicales = w.radicales;
            if (Array.isArray(w.ejemplos) && w.ejemplos.length > 0) entry.ejemplos = w.ejemplos;
            enOverlay.words[w.id] = entry;
        }
    }
}

fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'locales', 'es'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'locales', 'en'), { recursive: true });

const coreOut = path.join(ROOT, 'data', 'core.json');
const esOut = path.join(ROOT, 'locales', 'es', 'content.json');
const enOut = path.join(ROOT, 'locales', 'en', 'content.json');

fs.writeFileSync(coreOut, JSON.stringify(core), 'utf8');
fs.writeFileSync(esOut, JSON.stringify(esOverlay), 'utf8');
fs.writeFileSync(enOut, JSON.stringify(enOverlay), 'utf8');

console.log('Generated:');
console.log('  data/core.json:', fs.statSync(coreOut).size, 'bytes');
console.log('  locales/es/content.json:', fs.statSync(esOut).size, 'bytes', `(${Object.keys(esOverlay.words).length} words, ${Object.keys(esOverlay.structures).length} structures)`);
console.log('  locales/en/content.json:', fs.statSync(enOut).size, 'bytes', `(${Object.keys(enOverlay.words).length} words, ${Object.keys(enOverlay.structures).length} structures)`);
