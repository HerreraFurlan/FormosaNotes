/**
 * =====================================================
 * AppChino (Formosa Notes) — syntax-engine.js
 * Motor Determinista de Sintaxis China y "Sintagmas Magnéticos" (Latencia 0 ms)
 * 
 * Basado en la gramática pedagógica estándar de Taiwán (TOCFL / 詞類表):
 * - Categorías Gramaticales: N, V, Adv, Conj, Prep, M, Ptc, Det, Num, Phr
 * - Subclasificación Verbal (動詞分類): V, Vi, V-sep, Vs, Vst, Vs-attr, Vs-pred, Vs-sep, Vaux, Vp, Vpt, Vp-sep
 * - Modelo Canónico de Slots (SVO Chino):
 *   [Tópico/Sujeto] → [Tiempo] → [Compañía/Ámbito (跟/給)] → [Lugar (在)] → [Modal/Neg] → [Verbo/Estado] → [Objeto] → [Partícula Final]
 * =====================================================
 */

const SyntaxEngine = (() => {

    const tSyn = (key, params) => (typeof window !== 'undefined' && window.I18N && window.I18N.t)
        ? window.I18N.t('syntax.' + key, params)
        : key;

    const getTokenMeaning = (tok) => {
        if (!tok) return '';
        if (typeof window !== 'undefined' && window.I18N && window.I18N.getWordMeaning) {
            const resolved = window.I18N.getWordMeaning(tok);
            if (resolved) return resolved;
        }
        return tok.meaning || tok.espanol || tok.english || '';
    };

    // Mapa auxiliar de caracteres conocidos para enriquecer tokens anónimos o divididos
    const CHAR_FALLBACK_METADATA = {
        '在': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepPlace', 'locativeVerb'], pinyin: 'zài' },
        '跟': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepCompany', 'nounLinker'], pinyin: 'gēn' },
        '給': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepRecipient', 'action'], pinyin: 'gěi' },
        '從': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepSource', 'prepTime'], pinyin: 'cóng' },
        '到': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepPlace', 'prepTime', 'allowsPostPlace'], pinyin: 'dào' },
        '對': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepTarget'], pinyin: 'duì' },
        '幫': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepBeneficiary', 'action'], pinyin: 'bāng' },
        '替': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepBeneficiary'], pinyin: 'tì' },
        '把': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepDisposal'], pinyin: 'bǎ' },
        '被': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepPassive'], pinyin: 'bèi' },
        '比': { categoria: 'Prep', posSymbol: 'Prep', semanticTags: ['prepComparison'], pinyin: 'bǐ' },
        '不': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['negation'], pinyin: 'bù' },
        '沒': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['negation', 'pastNegation'], pinyin: 'méi' },
        '很': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['degree'], pinyin: 'hěn' },
        '也': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['scope', 'additive'], pinyin: 'yě' },
        '都': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['scope', 'all'], pinyin: 'dōu' },
        '常': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['frequency'], pinyin: 'cháng' },
        '再': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['frequency', 'repetition'], pinyin: 'zài' },
        '先': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['time'], pinyin: 'xiān' },
        '才': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['time', 'condition'], pinyin: 'cái' },
        '就': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['time', 'immediacy'], pinyin: 'jiù' },
        '已經': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['time'], pinyin: 'yǐjīng' },
        '正在': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['aspect'], pinyin: 'zhèngzài' },
        '一直': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['frequency'], pinyin: 'yīzhí' },
        '真': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['degree'], pinyin: 'zhēn' },
        '最': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['degree', 'superlative'], pinyin: 'zuì' },
        '太': { categoria: 'Adv', posSymbol: 'Adv', semanticTags: ['degree', 'excessive'], pinyin: 'tài' },
        '的': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['structural', 'attributiveDe'], pinyin: 'de' },
        '得': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['structural', 'complementDe'], pinyin: 'de' },
        '了': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['aspect', 'finalModal'], pinyin: 'le' },
        '著': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['aspect', 'durative'], pinyin: 'zhe' },
        '過': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['aspect', 'experiential'], pinyin: 'guò' },
        '嗎': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['finalModal', 'question'], pinyin: 'ma' },
        '呢': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['finalModal', 'question'], pinyin: 'ne' },
        '吧': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['finalModal', 'suggestion'], pinyin: 'ba' },
        '啊': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['finalModal', 'emphasis'], pinyin: 'a' },
        '們': { categoria: 'Ptc', posSymbol: 'Ptc', semanticTags: ['pluralSuffix'], pinyin: 'men' },
        '這': { categoria: 'Det', posSymbol: 'Det', semanticTags: ['demonstrative'], pinyin: 'zhè' },
        '那': { categoria: 'Det', posSymbol: 'Det', semanticTags: ['demonstrative'], pinyin: 'nà' },
        '哪': { categoria: 'Det', posSymbol: 'Det', semanticTags: ['demonstrative', 'question'], pinyin: 'nǎ' },
        '每': { categoria: 'Det', posSymbol: 'Det', semanticTags: ['demonstrative', 'distributive'], pinyin: 'měi' },
        '第': { categoria: 'Det', posSymbol: 'Det', semanticTags: ['ordinalPrefix'], pinyin: 'dì' },
        '一': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'yī' },
        '二': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'èr' },
        '兩': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'liǎng' },
        '三': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'sān' },
        '四': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'sì' },
        '五': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'wǔ' },
        '六': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'liù' },
        '七': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'qī' },
        '八': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'bā' },
        '九': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'jiǔ' },
        '十': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'shí' },
        '百': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'bǎi' },
        '千': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'qiān' },
        '萬': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'wàn' },
        '半': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral'], pinyin: 'bàn' },
        '幾': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral', 'question'], pinyin: 'jǐ' },
        '多少': { categoria: 'Num', posSymbol: 'Num', semanticTags: ['numeral', 'question'], pinyin: 'duōshǎo' },
        '個': { categoria: 'M', posSymbol: 'M', semanticTags: ['measure'], pinyin: 'ge' },
        '是': { categoria: 'V', posSymbol: 'Vst', verbSubtype: 'Vst', semanticTags: ['state', 'transitiveState', 'copula'], pinyin: 'shì' },
        '有': { categoria: 'V', posSymbol: 'V', verbSubtype: 'V', semanticTags: ['action', 'possession', 'existential'], pinyin: 'yǒu' },
        '臭': { categoria: 'V', posSymbol: 'Vs', verbSubtype: 'Vs', semanticTags: ['state', 'hasDegree'], pinyin: 'chòu' }
    };

    // Listas cerradas y patrones seguros para evitar contaminación por subcadena (ej. 甜點)
    const EXACT_TIME_WORDS = new Set([
        '今天', '明天', '昨天', '前天', '後天', '現在', '早上', '上午', '中午', '下午', '晚上', '半夜',
        '週末', '今年', '明年', '去年', '什麼時候', '幾點', '以前', '以後', '從前', '最近', '有時候', '多久',
        '一會兒', '一會兒 / 一會', '平常', '剛剛',
        '點', '點鐘', '分', '分鐘', '刻', '號', '日', '年', '月', '天', '禮拜', '星期', '小時', '鐘頭',
        '禮拜一', '禮拜二', '禮拜三', '禮拜四', '禮拜五', '禮拜六', '禮拜日', '禮拜天', '禮拜幾',
        '星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日', '星期天', '星期幾'
    ]);
    const SAFE_TIME_REGEX = /^(禮拜[一二三四五六日天幾]|星期[一二三四五六日天幾]|(上|下|這)個?(禮拜|星期|月|週末)|[一二三四五六七八九十]+月|[一二三四五六七八九十零〇兩千]+年|[一二三四五六七八九十兩幾半]+(點|點鐘|分|分鐘|刻|天|號|日|個?月|個?禮拜|個?星期|個?小時|個?鐘頭))$/;

    const EXACT_PLACE_WORDS = new Set([
        '學校', '大學', '公司', '語言中心', '國家', '家', '教室', '餐廳', '店', '台灣', '臺灣', '中國', '美國', '日本', '越南', '英國', '法國', '德國', '韓國', '泰國',
        '房子', '房間', '客廳', '廚房', '浴室', '套房', '左邊', '右邊', '醫院', '路口', '城市', '公園', '郵局', '哪裡', '那裡', '這裡', '山上', '山', '海', '海邊', '前面', '後面', '外面', '裡面', '旁邊', '附近', '樓下', '樓上',
        '樓', '一樓', '二樓', '三樓', '大樓', '地方', '花蓮', '台北', '臺北', '高雄', '台南', '臺南', '台中', '臺中', '台東', '臺東', '墾丁', '故宮', '夜市', '貓空', '茶館',
        '商店', '書店', '宿舍', '圖書館', '游泳池', '銀行', '超市', 'KTV', '飯館', '咖啡店', '洗手間', '電影院', '捷運站', '火車站'
    ]);

    const NUMERAL_WORDS = new Set([
        '零', '〇', '一', '二', '兩', '三', '四', '五', '六', '七', '八', '九', '十', '百', '千', '萬', '半', '幾', '多少', '一次'
    ]);

    /**
     * Normaliza cualquier objeto palabra o token DOM a un Token sintáctico enriquecido.
     * @param {object} raw
     * @param {number} index
     * @returns {object}
     */
    const normalizeToken = (raw, index = 0) => {
        if (!raw) return null;
        // Buscar en la base de datos por ID o tradicional si le faltan metadatos
        let dbWord = null;
        if (typeof getWordById === 'function' && raw.id && !String(raw.id).startsWith('anon_') && !String(raw.id).startsWith('sep_')) {
            dbWord = getWordById(raw.id);
        }
        if (!dbWord && typeof getAllWords === 'function' && raw.tradicional) {
            const all = getAllWords();
            dbWord = all.find(w => w.tradicional === raw.tradicional);
        }

        const isAnon = !raw.id || String(raw.id).startsWith('anon_');
        const fallbackMeta = CHAR_FALLBACK_METADATA[raw.tradicional] || {};
        const merged = isAnon && !dbWord
            ? Object.assign({}, raw, fallbackMeta)
            : Object.assign({}, fallbackMeta, dbWord || {}, raw);
        const hz = (merged.tradicional || '').trim();
        let catId = (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.normalizeCategoryId)
            ? APP_CONFIG.normalizeCategoryId(merged.categoria)
            : (merged.categoria || 'N');

        // Asegurar que los numerales puros tengan categoría Num incluso si vienen de cachés antiguas
        if (NUMERAL_WORDS.has(hz) && (catId === 'Det' || !merged.categoria)) {
            catId = 'Num';
        }

        let verbSubtype = merged.verbSubtype || (catId === 'V' ? (merged.posSymbol && merged.posSymbol !== 'V' ? merged.posSymbol : 'V') : null);
        if (verbSubtype === 'Va') verbSubtype = 'Vs';
        const posSymbol = (catId === 'Num') ? 'Num' : (merged.posSymbol === 'Va' ? 'Vs' : (merged.posSymbol || verbSubtype || catId));
        const semanticTags = Array.isArray(merged.semanticTags) ? [...merged.semanticTags] : [];

        // Inferir etiquetas semánticas sin contaminación por subcadena
        if (catId === 'N' || catId === 'M') {
            if ((EXACT_TIME_WORDS.has(hz) || SAFE_TIME_REGEX.test(hz)) && !semanticTags.includes('time')) {
                semanticTags.push('time');
            }
            if (EXACT_PLACE_WORDS.has(hz) && !semanticTags.includes('place')) {
                semanticTags.push('place');
            }
            if (['我', '你', '他', '她', '我們', '你們', '他們', '您', '妳', '誰', '自己', '大家'].includes(hz) && !semanticTags.includes('pronoun')) {
                semanticTags.push('pronoun', 'person');
            }
        }
        if ((catId === 'Num' || catId === 'Det') && (NUMERAL_WORDS.has(hz) || /^[一二兩三四五六七八九十百千萬零〇半幾]+$/.test(hz)) && !semanticTags.includes('numeral')) {
            semanticTags.push('numeral');
        }
        if (catId === 'Det' && ['這', '那', '哪', '每', '這些', '那些'].includes(hz) && !semanticTags.includes('demonstrative')) {
            semanticTags.push('demonstrative');
        }

        const fallbackMeaning = CHAR_FALLBACK_METADATA[hz] ? tSyn('chars.' + hz) : '';
        const resolvedMeaning = merged.meaning || getTokenMeaning(merged) || fallbackMeaning;

        return {
            instanceId: raw.instanceId || (`tok_${index}_${raw.id || hz}`),
            id: merged.id || `anon_${hz}`,
            index,
            tradicional: hz,
            pinyin: merged.pinyin || '',
            zhuyin: merged.zhuyin || '',
            meaning: resolvedMeaning,
            espanol: merged.espanol || resolvedMeaning || '',
            english: merged.english || '',
            categoria: catId,
            posSymbol,
            verbSubtype,
            sepParts: merged.sepParts || null,
            isSplitVerbHead: !!raw.isSplitVerbHead,
            isSplitVerbObject: !!raw.isSplitVerbObject,
            splitGroupId: raw.splitGroupId || null,
            parentSepWord: raw.parentSepWord || null,
            clasificador: merged.clasificador || '',
            semanticTags
        };
    };

    // Helpers de predicado sobre un token
    const isPOS = (tok, pos) => tok && tok.categoria === pos;
    const hasTag = (tok, tag) => tok && Array.isArray(tok.semanticTags) && tok.semanticTags.includes(tag);
    const isNominalToken = (tok) => tok && (tok.categoria === 'N' || (tok.categoria === 'Phr' && (hasTag(tok, 'object') || hasTag(tok, 'place')) && !hasTag(tok, 'conversationalExpression')));
    const isNumeral = (tok) => tok && (tok.categoria === 'Num' || hasTag(tok, 'numeral'));
    const isDetOrNum = (tok) => tok && (tok.categoria === 'Det' || isNumeral(tok));
    const isStateVerb = (tok) => tok && ((tok.categoria === 'V' && ['Vs', 'Vst', 'Vs-pred', 'Vs-attr', 'Vs-sep'].includes(tok.verbSubtype)) || (tok.categoria === 'Phr' && (tok.verbSubtype === 'Vs' || hasTag(tok, 'state')) && !hasTag(tok, 'conversationalExpression')));
    const isActionOrProcessVerb = (tok) => tok && tok.categoria === 'V' && ['V', 'Vi', 'V-sep', 'Vp', 'Vpt', 'Vp-sep'].includes(tok.verbSubtype || 'V');
    const isAuxVerb = (tok) => tok && tok.categoria === 'V' && tok.verbSubtype === 'Vaux';
    const isSeparableVerb = (tok) => tok && tok.categoria === 'V' && ['V-sep', 'Vs-sep', 'Vp-sep'].includes(tok.verbSubtype);
    const isTimeToken = (tok) => tok && (hasTag(tok, 'time') || hasTag(tok, 'timeMeasure') || EXACT_TIME_WORDS.has(tok.tradicional) || SAFE_TIME_REGEX.test(tok.tradicional));
    const isPlaceToken = (tok) => tok && (hasTag(tok, 'place') || EXACT_PLACE_WORDS.has(tok.tradicional));
    const isPersonOrPronoun = (tok) => tok && (hasTag(tok, 'person') || hasTag(tok, 'pronoun'));

    /**
     * Desambiguador contextual de homógrafos (Latencia 0 ms):
     * Resuelve colisiones entre palabras que comparten el mismo Hanzi (家, 得, 點, 在, 要, 到, 照/做/唱).
     * @param {Array<object>} normalizedTokens
     * @returns {Array<object>}
     */
    const resolveContextualHomographs = (normalizedTokens) => {
        const list = (normalizedTokens || []).map((t, idx) => Object.assign({}, t, { index: idx }));
        for (let i = 0; i < list.length; i++) {
            const cur = list[i];
            const prev = list[i - 1] || null;
            const nxt = list[i + 1] || null;
            const nxt2 = list[i + 2] || null;
            const hz = cur.tradicional;

            // 1. 家: Clasificador M (這家餐廳 / 兩家書店) vs Sustantivo N (在家 / 我家 / 回家)
            if (hz === '家') {
                const precededByQuantifier = prev && (isPOS(prev, 'Det') || isNumeral(prev) || prev.tradicional === '幾');
                const followedByPossessiveOrPlace = prev && (hasTag(prev, 'pronoun') || prev.tradicional === '在' || prev.tradicional === '回' || prev.tradicional === '去' || prev.tradicional === '到' || prev.tradicional === '的');
                if (precededByQuantifier && !followedByPossessiveOrPlace) {
                    cur.id = 'id_clf_jia_shop';
                    cur.categoria = 'M';
                    cur.posSymbol = 'M';
                    cur.verbSubtype = null;
                    cur.semanticTags = ['measure'];
                    cur.meaning = tSyn('homographs.jiaMeasure');
                    cur.espanol = cur.meaning;
                } else {
                    cur.id = 'id_mty003_jia';
                    cur.categoria = 'N';
                    cur.posSymbol = 'N';
                    cur.verbSubtype = null;
                    cur.semanticTags = ['noun', 'place'];
                    cur.meaning = tSyn('homographs.jiaNoun');
                    cur.espanol = cur.meaning;
                }
            }

            // 2. 得: Partícula de complemento de grado Ptc (說得很好) vs Verbo auxiliar Vaux děi (得去上課)
            if (hz === '得') {
                const precededByVerb = prev && (isPOS(prev, 'V') || ['說', '做', '唱', '寫', '照', '跳', '過', '吃', '喝', '看', '學', '走', '跑', '睡'].includes(prev.tradicional));
                if (precededByVerb) {
                    cur.id = 'id_l5_de';
                    cur.categoria = 'Ptc';
                    cur.posSymbol = 'Ptc';
                    cur.verbSubtype = null;
                    cur.pinyin = 'de';
                    cur.semanticTags = ['structural', 'complementDe'];
                    cur.meaning = tSyn('homographs.deComplement');
                    cur.espanol = cur.meaning;
                } else {
                    cur.id = 'id_l7_dei';
                    cur.categoria = 'V';
                    cur.posSymbol = 'Vaux';
                    cur.verbSubtype = 'Vaux';
                    cur.pinyin = 'děi';
                    cur.semanticTags = ['auxiliary', 'modal'];
                    cur.meaning = tSyn('homographs.deiAux');
                    cur.espanol = cur.meaning;
                }
            }

            // 3. 點: Clasificador de hora M (八點半 / 幾點) vs Verbo V (點菜 / 點牛肉麵)
            if (hz === '點') {
                const isClockContext = (prev && (isNumeral(prev) || prev.tradicional === '幾' || prev.tradicional === '兩')) ||
                    (nxt && ['分', '半', '刻', '鐘'].includes(nxt.tradicional));
                if (isClockContext) {
                    cur.id = 'id_clf_dian';
                    cur.categoria = 'M';
                    cur.posSymbol = 'M';
                    cur.verbSubtype = null;
                    cur.semanticTags = ['measure', 'timeMeasure', 'time'];
                    cur.meaning = tSyn('homographs.dianClock');
                    cur.espanol = cur.meaning;
                } else {
                    cur.id = 'id_v_dian_order';
                    cur.categoria = 'V';
                    cur.posSymbol = 'V';
                    cur.verbSubtype = 'V';
                    cur.semanticTags = ['action'];
                    cur.meaning = tSyn('homographs.dianOrder');
                    cur.espanol = cur.meaning;
                }
            }

            // 4. 在: Verbo progresivo Vs (在看書) vs Preposición Prep (在家看書) vs Verbo locativo Vst (我在家 / 在哪裡)
            if (hz === '在') {
                const followedDirectlyByVerb = nxt && (isActionOrProcessVerb(nxt) || ['忙', '看', '吃', '喝', '做', '寫', '說', '聽', '學', '上', '玩', '唱', '跳', '游', '睡'].includes(nxt.tradicional));
                if (followedDirectlyByVerb) {
                    cur.id = 'id_l7_zai_va';
                    cur.categoria = 'V';
                    cur.posSymbol = 'Vs';
                    cur.verbSubtype = 'Vs';
                    cur.semanticTags = ['aspect', 'progressive', 'state'];
                    cur.meaning = tSyn('homographs.zaiProgressive');
                    cur.espanol = cur.meaning;
                } else {
                    // Verificar si después del sintagma de lugar hay otro verbo predicativo en la misma cláusula
                    let hasSubsequentVerb = false;
                    for (let m = i + 2; m < list.length; m++) {
                        const tokM = list[m];
                        if (['，', ',', '。', '？', '！', '；'].includes(tokM.tradicional)) break;
                        // Ignorar elDe atributivo (在我的學校看書)
                        if (tokM.tradicional === '的') continue;
                        if (isPOS(tokM, 'V') || isAuxVerb(tokM) || ['看', '吃', '喝', '做', '寫', '說', '聽', '學', '買', '賣', '玩', '上', '等', '工作', '讀', '教'].includes(tokM.tradicional)) {
                            hasSubsequentVerb = true;
                            break;
                        }
                    }
                    if (hasSubsequentVerb) {
                        cur.id = 'id_voc_zai_loc';
                        cur.categoria = 'Prep';
                        cur.posSymbol = 'Prep';
                        cur.verbSubtype = null;
                        cur.semanticTags = ['prepPlace'];
                        cur.meaning = tSyn('homographs.zaiPrep');
                        cur.espanol = cur.meaning;
                    } else {
                        cur.id = 'id_l6_zai_vst';
                        cur.categoria = 'V';
                        cur.posSymbol = 'Vst';
                        cur.verbSubtype = 'Vst';
                        cur.semanticTags = ['state', 'transitiveState', 'locativeVerb', 'allowsPostPlace'];
                        cur.meaning = tSyn('homographs.zaiLocative');
                        cur.espanol = cur.meaning;
                    }
                }
            }

            // 5. 到: Preposición espacial/temporal (到學校去 / 從早到晚) vs Verbo de llegada (幾點到花蓮)
            if (hz === '到') {
                const hasFromBefore = list.slice(0, i).some(t => t.tradicional === '從');
                let hasDirectionalOrActionAfter = false;
                for (let m = i + 2; m < list.length; m++) {
                    if (isPOS(list[m], 'V') || ['去', '來', '玩', '看', '買', '吃', '學', '游泳'].includes(list[m].tradicional)) {
                        hasDirectionalOrActionAfter = true;
                        break;
                    }
                }
                if (hasFromBefore || hasDirectionalOrActionAfter) {
                    cur.categoria = 'Prep';
                    cur.posSymbol = 'Prep';
                    cur.verbSubtype = null;
                    cur.semanticTags = ['prepPlace', 'prepTime', 'allowsPostPlace'];
                } else {
                    cur.categoria = 'V';
                    cur.posSymbol = 'V';
                    cur.verbSubtype = 'V';
                    cur.semanticTags = ['action', 'allowsPostPlace'];
                }
            }

            // 6. 要: Verbo auxiliar Vaux (要去 / 要買 / 要跟朋友吃) vs Verbo transitivo V (要一杯茶)
            if (hz === '要') {
                const followedByVerbOrPrep = nxt && (isPOS(nxt, 'V') || isPOS(nxt, 'Prep') || isPOS(nxt, 'Adv'));
                if (followedByVerbOrPrep) {
                    cur.id = 'id_l4_yao_vaux';
                    cur.categoria = 'V';
                    cur.posSymbol = 'Vaux';
                    cur.verbSubtype = 'Vaux';
                    cur.semanticTags = ['auxiliary', 'modal'];
                } else {
                    cur.id = 'id_mth2f1b2_9x8z1';
                    cur.categoria = 'V';
                    cur.posSymbol = 'V';
                    cur.verbSubtype = 'V';
                    cur.semanticTags = ['action'];
                }
            }

            // 7. Verbo copiado antes de 得 tras verbo separable o V+O (ej. 照相 + 照 + 得 + 很 + 好 / 做飯 + 做 + 得 + 很 + 好)
            if (nxt && nxt.tradicional === '得' && !isPOS(cur, 'V') && !isPersonOrPronoun(cur)) {
                const matchesPrevVerbHead = prev && ((isSeparableVerb(prev) && cur.tradicional === prev.tradicional[0]) ||
                    (i >= 2 && isPOS(list[i - 2], 'V') && cur.tradicional === list[i - 2].tradicional));
                if (matchesPrevVerbHead || ['照', '做', '唱', '跳', '寫', '說', '走', '跑', '睡', '考'].includes(cur.tradicional)) {
                    cur.categoria = 'V';
                    cur.posSymbol = 'V';
                    cur.verbSubtype = 'V';
                    if (!cur.semanticTags.includes('action')) cur.semanticTags.push('action');
                }
            }

            // 8. 多 aproximado después de Numeral o Clasificador (一百多個人 / 三個多月)
            if (hz === '多' && prev && (isNumeral(prev) || isPOS(prev, 'M')) && nxt && (isPOS(nxt, 'M') || isNominalToken(nxt))) {
                cur.categoria = 'Num';
                cur.posSymbol = 'Num';
                cur.verbSubtype = null;
                cur.semanticTags = ['numeral', 'approximative'];
            }

            // 9. 坐: Verbo transitivo V (坐火車 / 坐捷運 / 坐公車 / 坐計程車) vs intransitivo Vi (請坐 / 坐在這裡)
            if (hz === '坐') {
                const VEHICLES = ['火車', '高鐵', '捷運', '公車', '公共汽車', '計程車', '車', '飛機', '船'];
                const followedByVehicle = nxt && (VEHICLES.includes(nxt.tradicional) ||
                    (isDetOrNum(nxt) && list.slice(i + 1, i + 5).some(t => VEHICLES.includes(t.tradicional))));
                if (followedByVehicle) {
                    cur.id = 'id_l8_zuo_v';
                    cur.categoria = 'V';
                    cur.posSymbol = 'V';
                    cur.verbSubtype = 'V';
                    cur.semanticTags = ['action', 'allowsPostPlace'];
                } else {
                    cur.id = 'id_l6_zuo';
                    cur.categoria = 'V';
                    cur.posSymbol = 'Vi';
                    cur.verbSubtype = 'Vi';
                    cur.semanticTags = ['action', 'intransitive', 'allowsPostPlace'];
                }
            }
        }
        return list;
    };

    /**
     * Avanza el índice mientras haya una secuencia contigua de Numerales (ej. 三 + 萬 + 四 + 千 / 一 + 百 + 五 + 十 + 多).
     */
    const consumeNumeralRun = (tokens, startIdx) => {
        let k = startIdx;
        while (k < tokens.length && isNumeral(tokens[k]) && tokens[k].tradicional !== '一次') {
            k++;
        }
        return k;
    };

    /**
     * Metadatos de las Cápsulas Sintácticas (Moléculas).
     */
    const CAPSULE_META = {
        TIME_FRAME: {
            type: 'TIME_FRAME',
            canonicalSlot: 'TIME',
            slotOrder: 2,
            color: '#6366F1',
            bgSoft: 'rgba(99, 102, 241, 0.09)',
            borderColor: 'rgba(99, 102, 241, 0.42)',
            labelKey: 'capsules.TIME_FRAME',
            formulaTag: '[Tiempo]'
        },
        LOCATION: {
            type: 'LOCATION',
            canonicalSlot: 'PLACE',
            slotOrder: 4,
            color: '#3B6998',
            bgSoft: 'rgba(59, 105, 152, 0.10)',
            borderColor: 'rgba(59, 105, 152, 0.45)',
            labelKey: 'capsules.LOCATION',
            formulaTag: '[Prep(在) + Lugar]'
        },
        COMPANY_SCOPE: {
            type: 'COMPANY_SCOPE',
            canonicalSlot: 'COMPANY',
            slotOrder: 3,
            color: '#0E7490',
            bgSoft: 'rgba(14, 116, 144, 0.09)',
            borderColor: 'rgba(14, 116, 144, 0.42)',
            labelKey: 'capsules.COMPANY_SCOPE',
            formulaTag: '[Prep + N]'
        },
        NOUN_PHRASE: {
            type: 'NOUN_PHRASE',
            canonicalSlot: 'NOUN_PHRASE', // Resuelto contextualmente a TOPIC_SUBJ (1) u OBJECT (7)
            slotOrder: 1,
            color: '#8D5B4C',
            bgSoft: 'rgba(141, 91, 76, 0.09)',
            borderColor: 'rgba(141, 91, 76, 0.42)',
            labelKey: 'capsules.NOUN_PHRASE',
            formulaTag: '[Det + Num + M + N]'
        },
        VERBAL_COMPLEX: {
            type: 'VERBAL_COMPLEX',
            canonicalSlot: 'VERB_STATE',
            slotOrder: 6,
            color: '#D4760A',
            bgSoft: 'rgba(212, 118, 10, 0.10)',
            borderColor: 'rgba(212, 118, 10, 0.45)',
            labelKey: 'capsules.VERBAL_COMPLEX',
            formulaTag: '[Aux/Adv + V]'
        },
        ASPECTUAL_STATE: {
            type: 'ASPECTUAL_STATE',
            canonicalSlot: 'VERB_STATE',
            slotOrder: 6,
            color: '#C2410C',
            bgSoft: 'rgba(194, 65, 12, 0.09)',
            borderColor: 'rgba(194, 65, 12, 0.42)',
            labelKey: 'capsules.ASPECTUAL_STATE',
            formulaTag: '[V + Ptc]'
        },
        STATE_DEGREE: {
            type: 'STATE_DEGREE',
            canonicalSlot: 'VERB_STATE',
            slotOrder: 6,
            color: '#1E8C5E',
            bgSoft: 'rgba(30, 140, 94, 0.09)',
            borderColor: 'rgba(30, 140, 94, 0.42)',
            labelKey: 'capsules.STATE_DEGREE',
            formulaTag: '[Adv + Vs]'
        },
        SEPARABLE_EXPANDED: {
            type: 'SEPARABLE_EXPANDED',
            canonicalSlot: 'VERB_STATE',
            slotOrder: 6,
            color: '#9A3412',
            bgSoft: 'rgba(154, 52, 18, 0.09)',
            borderColor: 'rgba(154, 52, 18, 0.45)',
            labelKey: 'capsules.SEPARABLE_EXPANDED',
            formulaTag: '[V-sep expandido]'
        }
    };

    /**
     * Reductor de Fusión Inmediata (`detectSyntagmas(tokens)`):
     * Agrupa tokens contiguos válidos en Cápsulas Sintácticas (Moléculas).
     * Soporta consistentemente la cadena Det + Num + M + N.
     * @param {Array<object>} rawTokens
     * @param {string} [lang]
     * @returns {Array<object>} Lista de Syntagmas (cápsulas de >=2 tokens o átomos individuales)
     */
    const detectSyntagmas = (rawTokens, lang) => {
        const rawNorm = (rawTokens || []).map((t, idx) => normalizeToken(t, idx)).filter(Boolean);
        const tokens = resolveContextualHomographs(rawNorm);
        const syntagmas = [];
        let i = 0;

        const makeCapsule = (metaKey, slice, customSubformula = null, customLabel = null) => {
            const meta = CAPSULE_META[metaKey];
            const label = customLabel || tSyn(meta.labelKey);
            return {
                id: `cap_${metaKey}_${slice[0].index}_${slice[slice.length - 1].index}`,
                isCapsule: true,
                type: metaKey,
                canonicalSlot: meta.canonicalSlot,
                slotOrder: meta.slotOrder,
                color: meta.color,
                bgSoft: meta.bgSoft,
                borderColor: meta.borderColor,
                label,
                formulaTag: customSubformula || meta.formulaTag,
                tokens: slice,
                startIndex: slice[0].index,
                endIndex: slice[slice.length - 1].index,
                text: slice.map(t => t.tradicional).join(''),
                pinyin: slice.map(t => t.pinyin).join(' ')
            };
        };

        const makeAtom = (tok) => {
            const slotInfo = inferAtomicSlot(tok);
            return {
                id: `atom_${tok.index}_${tok.id}`,
                isCapsule: false,
                type: 'ATOM',
                canonicalSlot: slotInfo.slot,
                slotOrder: slotInfo.order,
                color: slotInfo.color,
                label: slotInfo.label,
                formulaTag: tok.posSymbol || tok.categoria,
                tokens: [tok],
                startIndex: tok.index,
                endIndex: tok.index,
                text: tok.tradicional,
                pinyin: tok.pinyin
            };
        };

        while (i < tokens.length) {
            const t0 = tokens[i];
            const t1 = tokens[i + 1];
            const t2 = tokens[i + 2];
            const t3 = tokens[i + 3];

            // ---------------------------------------------------------
            // 1. Prep(在/從/到) + Lugar / Tiempo -> Capsule[LOCATION] o Capsule[TIME_FRAME]
            // ---------------------------------------------------------
            if (isPOS(t0, 'Prep') && ['在', '從', '到'].includes(t0.tradicional) && t1) {
                // Caso A: Estructura 從 + A + 到 + B (ej. 從早上到晚上, 從台北到高雄)
                if (t0.tradicional === '從') {
                    let daoIdx = -1;
                    for (let m = i + 2; m <= Math.min(tokens.length - 2, i + 6); m++) {
                        if (tokens[m].tradicional === '到') {
                            daoIdx = m;
                            break;
                        }
                    }
                    if (daoIdx !== -1) {
                        let end = daoIdx + 2;
                        while (end < tokens.length && (isTimeToken(tokens[end]) || isNumeral(tokens[end]))) end++;
                        const isTemporalRange = isTimeToken(t1) || isNumeral(t1);
                        syntagmas.push(makeCapsule(
                            isTemporalRange ? 'TIME_FRAME' : 'LOCATION',
                            tokens.slice(i, end),
                            isTemporalRange ? '[從 + Tiempo + 到 + Tiempo]' : '[從 + Lugar + 到 + Lugar]'
                        ));
                        i = end;
                        continue;
                    }
                    if (isTimeToken(t1) || isNumeral(t1)) {
                        let end = i + 2;
                        while (end < tokens.length && (isTimeToken(tokens[end]) || isNumeral(tokens[end]))) end++;
                        syntagmas.push(makeCapsule('TIME_FRAME', tokens.slice(i, end), '[Prep(從) + Tiempo]'));
                        i = end;
                        continue;
                    }
                }

                // Caso B: 在/到 + Pron/N + 的 + Lugar (ej. 在 + 我 + 的 + 學校)
                if (isNominalToken(t1) && t2 && t2.tradicional === '的' && t3 && isNominalToken(t3)) {
                    syntagmas.push(makeCapsule('LOCATION', tokens.slice(i, i + 4), `[Prep(${t0.tradicional}) + N + 的 + Lugar]`));
                    i += 4;
                    continue;
                }
                // Caso C: 在/到 + Pron + 家/學校 (ej. 在 + 我 + 家, 到 + 我 + 家)
                if (hasTag(t1, 'pronoun') && t2 && isPlaceToken(t2)) {
                    syntagmas.push(makeCapsule('LOCATION', tokens.slice(i, i + 3), `[Prep(${t0.tradicional}) + Pron + Lugar]`));
                    i += 3;
                    continue;
                }
                // Caso D: 在/到 + [Det] + [Num] + M + N (ej. 在 + 這 + 家 + 餐廳) o 在/到 + Num + 樓 (ej. 在 + 二 + 樓)
                if (isDetOrNum(t1)) {
                    let curIdx = i + 1;
                    if (isPOS(tokens[curIdx], 'Det')) curIdx++;
                    curIdx = consumeNumeralRun(tokens, curIdx);
                    if (tokens[curIdx] && ['樓', '號'].includes(tokens[curIdx].tradicional)) {
                        syntagmas.push(makeCapsule('LOCATION', tokens.slice(i, curIdx + 1), `[Prep(${t0.tradicional}) + Lugar]`));
                        i = curIdx + 1;
                        continue;
                    }
                    if (tokens[curIdx] && isPOS(tokens[curIdx], 'M') && tokens[curIdx + 1] && isNominalToken(tokens[curIdx + 1])) {
                        syntagmas.push(makeCapsule('LOCATION', tokens.slice(i, curIdx + 2), `[Prep(${t0.tradicional}) + Det/Num + M + Lugar]`));
                        i = curIdx + 2;
                        continue;
                    }
                }
                // Caso E: 在/到 + Lugar [+ 旁邊/裡面/外面/前面/後面/附近/樓下]
                if (isPlaceToken(t1) || isNominalToken(t1)) {
                    let end = i + 2;
                    if (tokens[end] && ['旁邊', '裡面', '外面', '前面', '後面', '附近', '樓下', '樓上', '上', '裡'].includes(tokens[end].tradicional)) {
                        end++;
                    }
                    syntagmas.push(makeCapsule('LOCATION', tokens.slice(i, end), `[Prep(${t0.tradicional}) + Lugar]`));
                    i = end;
                    continue;
                }
            }

            // ---------------------------------------------------------
            // 2. Prep(跟/給/對/幫/比) + Persona/Sustantivo [+ 一起] -> Capsule[COMPANY_SCOPE]
            // ---------------------------------------------------------
            if (isPOS(t0, 'Prep') && ['跟', '給', '對', '幫', '比'].includes(t0.tradicional) && t1) {
                if (isNominalToken(t1) && t2 && t2.tradicional === '的' && t3 && isNominalToken(t3)) {
                    let end = i + 4;
                    if (tokens[end] && tokens[end].tradicional === '一起') end++;
                    syntagmas.push(makeCapsule('COMPANY_SCOPE', tokens.slice(i, end), `[Prep(${t0.tradicional}) + N]`));
                    i = end;
                    continue;
                }
                if (isNominalToken(t1) || isPersonOrPronoun(t1)) {
                    let end = i + 2;
                    if (tokens[end] && tokens[end].tradicional === '一起') end++;
                    syntagmas.push(makeCapsule('COMPANY_SCOPE', tokens.slice(i, end), `[Prep(${t0.tradicional}) + N]`));
                    i = end;
                    continue;
                }
            }

            // ---------------------------------------------------------
            // 3. Marco Temporal: Num + 點/分/號/日/月/年 o N[time] + N[time]
            //    o [Det] + [Num] + M + N[time] (ej. 這 + 個 + 週末, 三 + 個 + 月)
            // ---------------------------------------------------------
            if (isNumeral(t0)) {
                const afterNumIdx = consumeNumeralRun(tokens, i);
                const unitTok = tokens[afterNumIdx];
                if (unitTok && ['點', '點鐘', '分', '分鐘', '刻', '號', '日', '月', '年', '天'].includes(unitTok.tradicional)) {
                    let end = afterNumIdx + 1;
                    while (end < tokens.length && (isTimeToken(tokens[end]) || isNumeral(tokens[end]) || ['點', '分', '半', '刻', '號', '日', '月', '年'].includes(tokens[end].tradicional))) {
                        end++;
                    }
                    syntagmas.push(makeCapsule('TIME_FRAME', tokens.slice(i, end), '[Num + Tiempo]'));
                    i = end;
                    continue;
                }
            }
            if (isTimeToken(t0) && t1 && (isTimeToken(t1) || (isNumeral(t1) && t2 && ['點', '分', '號', '日'].includes(t2.tradicional)))) {
                let end = i + 2;
                while (end < tokens.length && (isTimeToken(tokens[end]) || (isNumeral(tokens[end]) && tokens[end + 1] && ['點', '分', '半', '刻', '號', '日'].includes(tokens[end + 1].tradicional)) || ['點', '分', '半', '刻'].includes(tokens[end].tradicional))) {
                    end++;
                }
                syntagmas.push(makeCapsule('TIME_FRAME', tokens.slice(i, end), '[Marco Temporal]'));
                i = end;
                continue;
            }

            // ---------------------------------------------------------
            // 4. Verbo Separable Expandido: V-head + [Ptc/Det/Num/M] + V-obj (ej. 唱 + 了 + 歌)
            // ---------------------------------------------------------
            if (t0.isSplitVerbHead && t1) {
                let objIdx = -1;
                for (let k = i + 1; k <= Math.min(tokens.length - 1, i + 5); k++) {
                    const matchGroup = t0.splitGroupId
                        ? tokens[k].splitGroupId === t0.splitGroupId
                        : tokens[k].parentSepWord === t0.parentSepWord;
                    if (tokens[k].isSplitVerbObject && matchGroup) {
                        objIdx = k;
                        break;
                    }
                }
                if (objIdx !== -1) {
                    syntagmas.push(makeCapsule('SEPARABLE_EXPANDED', tokens.slice(i, objIdx + 1), '[V + Compl. + Obj interno]'));
                    i = objIdx + 1;
                    continue;
                }
            }

            // ---------------------------------------------------------
            // 5. Sintagma Nominal Completo: [Det] + [Num] + M + [Adv] + [Vs] + [的] + [N]
            //    Soporta:
            //    - Det + Num + M + N (這 + 兩 + 杯 + 茶)
            //    - Det + M + N (這 + 個 + 人)
            //    - Num + M + N (三 + 本 + 書, 一百 + 多 + 個 + 人, 三 + 個 + 多 + 月)
            //    - Det + Num + M / Num + M / Det + M (cuantificadores pronominales)
            //    - 第 + Num + [M/課/樓] (第 + 二 + 課, 二 + 樓)
            // ---------------------------------------------------------
            if (isDetOrNum(t0)) {
                let ptr = i;
                const hasDet = isPOS(tokens[ptr], 'Det');
                if (hasDet) ptr++;

                const numStart = ptr;
                ptr = consumeNumeralRun(tokens, ptr);
                const hasNum = ptr > numStart;

                // Caso especial: 第 + Num + 課/樓/次/天 o Num + 樓/課/歲/天/年
                if ((t0.tradicional === '第' && hasNum && tokens[ptr] && ['課', '樓', '次', '天', '年', '個', '家', '本'].includes(tokens[ptr].tradicional)) ||
                    (!hasDet && hasNum && tokens[ptr] && ['樓', '課', '歲'].includes(tokens[ptr].tradicional))) {
                    const end = ptr + 1;
                    const tag = hasDet ? '[Det(第) + Num + N]' : '[Num + N]';
                    syntagmas.push(makeCapsule('NOUN_PHRASE', tokens.slice(i, end), tag));
                    i = end;
                    continue;
                }

                // Verificar presencia de Clasificador (M)
                if (tokens[ptr] && isPOS(tokens[ptr], 'M')) {
                    ptr++; // Consumir M
                    // Soportar "多" o "半" post-clasificador (ej. 三 + 個 + 多 + 月 / 兩 + 個 + 半 + 小時)
                    if (tokens[ptr] && ['多', '半'].includes(tokens[ptr].tradicional)) {
                        ptr++;
                    }
                    // Soportar modificador adjetival opcional [Adv] + Vs + [的] antes del sustantivo
                    let modPtr = ptr;
                    if (tokens[modPtr] && isPOS(tokens[modPtr], 'Adv') && tokens[modPtr + 1] && isStateVerb(tokens[modPtr + 1])) {
                        modPtr += 2;
                        if (tokens[modPtr] && tokens[modPtr].tradicional === '的') modPtr++;
                    } else if (tokens[modPtr] && isStateVerb(tokens[modPtr])) {
                        modPtr += 1;
                        if (tokens[modPtr] && tokens[modPtr].tradicional === '的') modPtr++;
                    }

                    let hasNoun = false;
                    if (tokens[modPtr] && isNominalToken(tokens[modPtr])) {
                        ptr = modPtr + 1;
                        hasNoun = true;
                    }

                    const slice = tokens.slice(i, ptr);
                    const lastTok = slice[slice.length - 1];
                    const isTemporalNP = hasNoun && isTimeToken(lastTok) && !['時間', '時候', '生日'].includes(lastTok.tradicional);

                    const tagParts = [];
                    if (hasDet) tagParts.push('Det');
                    if (hasNum) tagParts.push('Num');
                    tagParts.push('M');
                    if (hasNoun) tagParts.push(isTemporalNP ? 'Tiempo' : 'N');
                    const formulaStr = `[${tagParts.join(' + ')}]`;

                    syntagmas.push(makeCapsule(isTemporalNP ? 'TIME_FRAME' : 'NOUN_PHRASE', slice, formulaStr));
                    i = ptr;
                    continue;
                }

                // Caso: Numeral compuesto sin M ni N todavía (ej. 二 + 十, 一 + 百 + 五 + 十)
                if (!hasDet && ptr - i >= 2) {
                    syntagmas.push(makeCapsule('NOUN_PHRASE', tokens.slice(i, ptr), '[Num compuesto]'));
                    i = ptr;
                    continue;
                }
            }

            // 5b. Pronombre pluralizado: 我/你/他 + 們 [+ 的 + N]
            if (hasTag(t0, 'pronoun') && t1 && t1.tradicional === '們') {
                if (t2 && t2.tradicional === '的' && t3 && isNominalToken(t3)) {
                    syntagmas.push(makeCapsule('NOUN_PHRASE', tokens.slice(i, i + 4), '[Pron + 們 + 的 + N]'));
                    i += 4;
                    continue;
                }
                syntagmas.push(makeCapsule('NOUN_PHRASE', tokens.slice(i, i + 2), '[Pron + 們]'));
                i += 2;
                continue;
            }

            // 5c. Modificador posesivo o atributivo con 的: (N/Pron/[Adv]+Vs) + 的 + N (ej. 我 + 的 + 書, 很 + 好 + 的 + 朋友)
            if (isPOS(t0, 'Adv') && t1 && isStateVerb(t1) && t2 && t2.tradicional === '的' && t3 && isNominalToken(t3)) {
                syntagmas.push(makeCapsule('NOUN_PHRASE', tokens.slice(i, i + 4), '[Adv + Vs + 的 + N]'));
                i += 4;
                continue;
            }
            if ((isNominalToken(t0) || isStateVerb(t0)) && t1 && t1.tradicional === '的' && t2 && isNominalToken(t2)) {
                syntagmas.push(makeCapsule('NOUN_PHRASE', tokens.slice(i, i + 3), `[${t0.posSymbol} + 的 + N]`));
                i += 3;
                continue;
            }

            // 5d. Coordinación nominal con 和/跟: N + 和 + N (ej. 爸爸 + 和 + 媽媽, 茶 + 和 + 咖啡)
            if (isNominalToken(t0) && t1 && t1.tradicional === '和' && t2 && isNominalToken(t2)) {
                syntagmas.push(makeCapsule('NOUN_PHRASE', tokens.slice(i, i + 3), '[N + 和 + N]'));
                i += 3;
                continue;
            }

            // ---------------------------------------------------------
            // 6. Estado Graduado: Adv(很/不/非常/真/最/也/都/太/有一點) + [Adv] + Vs/Vst
            // ---------------------------------------------------------
            if (isPOS(t0, 'Adv') && t1) {
                if (isPOS(t1, 'Adv') && t2 && isStateVerb(t2)) {
                    let end = i + 3;
                    if (tokens[end] && tokens[end].tradicional === '了') end++;
                    syntagmas.push(makeCapsule('STATE_DEGREE', tokens.slice(i, end), '[Adv + Adv + Vs]'));
                    i = end;
                    continue;
                }
                if (isStateVerb(t1)) {
                    // Si es 在 progresivo (ej. 不 + 在 + 看書 o 沒 + 在 + 看書), dejar que el bloque 7 lo fusione con el verbo de acción
                    if (t1.tradicional === '在' && hasTag(t1, 'progressive') && t2 && isPOS(t2, 'V')) {
                        let end = i + 3;
                        if (tokens[end] && isPOS(tokens[end], 'Ptc') && hasTag(tokens[end], 'aspect')) end++;
                        syntagmas.push(makeCapsule('VERBAL_COMPLEX', tokens.slice(i, end), `[Adv + 在(Vs) + V]`));
                        i = end;
                        continue;
                    }
                    let end = i + 2;
                    if (tokens[end] && tokens[end].tradicional === '了') end++;
                    syntagmas.push(makeCapsule('STATE_DEGREE', tokens.slice(i, end), `[Adv(${t0.tradicional}) + ${t1.posSymbol}]`));
                    i = end;
                    continue;
                }
            }

            // 6b. Progresivo con 在 (Vs aspectual): 在 + V (ej. 在 + 看書, 在 + 游泳, 在 + 吃)
            if (t0.tradicional === '在' && hasTag(t0, 'progressive') && t1 && isPOS(t1, 'V')) {
                let end = i + 2;
                if (tokens[end] && isPOS(tokens[end], 'Ptc') && hasTag(tokens[end], 'aspect')) end++;
                syntagmas.push(makeCapsule('VERBAL_COMPLEX', tokens.slice(i, end), `[在(Vs) + ${t1.posSymbol}]`));
                i = end;
                continue;
            }

            // ---------------------------------------------------------
            // 7. Complejo Verbal (Modal / Negación / Adverbio + Verbo)
            // ---------------------------------------------------------
            if (isPOS(t0, 'Adv') && t1 && isAuxVerb(t1) && t2 && (isActionOrProcessVerb(t2) || isStateVerb(t2))) {
                let end = i + 3;
                if (tokens[end] && isPOS(tokens[end], 'Ptc') && hasTag(tokens[end], 'aspect')) end++;
                syntagmas.push(makeCapsule('VERBAL_COMPLEX', tokens.slice(i, end), `[Adv + Vaux(${t1.tradicional}) + V]`));
                i = end;
                continue;
            }

            if (isAuxVerb(t0) && t1) {
                if (isPOS(t1, 'Adv') && t2 && isActionOrProcessVerb(t2)) {
                    syntagmas.push(makeCapsule('VERBAL_COMPLEX', tokens.slice(i, i + 3), `[Vaux(${t0.tradicional}) + Adv + V]`));
                    i += 3;
                    continue;
                }
                if (isActionOrProcessVerb(t1) || isStateVerb(t1)) {
                    let end = i + 2;
                    if (tokens[end] && isPOS(tokens[end], 'Ptc') && hasTag(tokens[end], 'aspect')) end++;
                    syntagmas.push(makeCapsule('VERBAL_COMPLEX', tokens.slice(i, end), `[Vaux(${t0.tradicional}) + ${t1.posSymbol}]`));
                    i = end;
                    continue;
                }
            }

            if (isPOS(t0, 'Adv') && t1 && !hasTag(t0, 'questionAdv')) {
                if (isPOS(t1, 'Adv') && t2 && isActionOrProcessVerb(t2)) {
                    let end = i + 3;
                    if (tokens[end] && isPOS(tokens[end], 'Ptc') && hasTag(tokens[end], 'aspect')) end++;
                    syntagmas.push(makeCapsule('VERBAL_COMPLEX', tokens.slice(i, end), '[Adv + Adv + V]'));
                    i = end;
                    continue;
                }
                if (isActionOrProcessVerb(t1)) {
                    let end = i + 2;
                    if (tokens[end] && isPOS(tokens[end], 'Ptc') && hasTag(tokens[end], 'aspect')) end++;
                    syntagmas.push(makeCapsule('VERBAL_COMPLEX', tokens.slice(i, end), `[Adv(${t0.tradicional}) + ${t1.posSymbol}]`));
                    i = end;
                    continue;
                }
            }

            // ---------------------------------------------------------
            // 8. Estado Aspectual o Complemento de Grado:
            //    V + Ptc(了/過) (ej. 吃 + 了, 去 + 過)
            //    V + Ptc(得) + [Adv(很/真/太)] + Vs (ej. 說 + 得 + 很 + 好)
            // ---------------------------------------------------------
            if (isPOS(t0, 'V') && t1 && isPOS(t1, 'Ptc')) {
                if (t1.tradicional === '得' && t2) {
                    if (isPOS(t2, 'Adv') && t3 && isStateVerb(t3)) {
                        syntagmas.push(makeCapsule('ASPECTUAL_STATE', tokens.slice(i, i + 4), '[V + 得 + Adv + Vs]'));
                        i += 4;
                        continue;
                    }
                    if (isStateVerb(t2)) {
                        syntagmas.push(makeCapsule('ASPECTUAL_STATE', tokens.slice(i, i + 3), '[V + 得 + Vs]'));
                        i += 3;
                        continue;
                    }
                }
                if (hasTag(t1, 'aspect')) {
                    syntagmas.push(makeCapsule('ASPECTUAL_STATE', tokens.slice(i, i + 2), `[V + Ptc(${t1.tradicional})]`));
                    i += 2;
                    continue;
                }
            }

            // Si no forma cápsula con sus vecinos, se emite como Átomo individual
            syntagmas.push(makeAtom(t0));
            i++;
        }

        // Segunda pasada: asignar rol contextual (SUJETO vs OBJETO) a los Sintagmas Nominales y Sustantivos
        const firstVerbIdx = syntagmas.findIndex(s =>
            s.canonicalSlot === 'VERB_STATE' ||
            (s.tokens.length === 1 && s.tokens[0].categoria === 'V')
        );

        const SLOT_COLOR_MAP = {
            TOPIC_SUBJ: '#2E78B7',
            TIME: '#6366F1',
            COMPANY: '#0E7490',
            PLACE: '#3B6998',
            ADV_MODAL: '#0D9488',
            VERB_STATE: '#D4760A',
            OBJECT: '#8D5B4C',
            FINAL_PTC: '#7D54B5'
        };

        syntagmas.forEach((syn, idx) => {
            if (syn.canonicalSlot === 'NOUN_PHRASE') {
                if (firstVerbIdx === -1 || idx < firstVerbIdx) {
                    syn.canonicalSlot = 'TOPIC_SUBJ';
                    syn.slotOrder = 1;
                    syn.color = SLOT_COLOR_MAP.TOPIC_SUBJ;
                    if (syn.isCapsule) {
                        syn.bgSoft = 'rgba(46, 120, 183, 0.09)';
                        syn.borderColor = 'rgba(46, 120, 183, 0.42)';
                        syn.label = tSyn('capsules.SUBJECT_NP');
                    }
                } else {
                    syn.canonicalSlot = 'OBJECT';
                    syn.slotOrder = 7;
                    syn.color = SLOT_COLOR_MAP.OBJECT;
                    if (syn.isCapsule) {
                        syn.bgSoft = 'rgba(141, 91, 76, 0.09)';
                        syn.borderColor = 'rgba(141, 91, 76, 0.42)';
                        syn.label = tSyn('capsules.OBJECT_NP');
                    }
                }
            }

            const defaultSlotColor = SLOT_COLOR_MAP[syn.canonicalSlot] || syn.color || '#2E78B7';
            syn.color = defaultSlotColor;
            (syn.tokens || []).forEach(tok => {
                if (syn.canonicalSlot === 'VERB_STATE' && (isPOS(tok, 'Adv') || isAuxVerb(tok))) {
                    tok.roleSlot = 'ADV_MODAL';
                    tok.roleColor = SLOT_COLOR_MAP.ADV_MODAL;
                } else {
                    tok.roleSlot = syn.canonicalSlot;
                    tok.roleColor = defaultSlotColor;
                }
            });
        });

        return syntagmas;
    };

    /**
     * Infiere el Slot Canónico SVO de un token atómico individual.
     */
    const inferAtomicSlot = (tok) => {
        if (!tok) {
            return { slot: 'TOPIC_SUBJ', order: 1, color: '#2E78B7', label: tSyn('atomicSlots.topic') };
        }
        if (isTimeToken(tok)) {
            return { slot: 'TIME', order: 2, color: '#6366F1', label: tSyn('atomicSlots.when') };
        }
        if (isPOS(tok, 'Prep')) {
            if (tok.tradicional === '在' || tok.tradicional === '到') {
                return { slot: 'PLACE', order: 4, color: '#3B6998', label: tSyn('atomicSlots.where', { prep: tok.tradicional }) };
            }
            return { slot: 'COMPANY', order: 3, color: '#0E7490', label: tSyn('atomicSlots.preposition') };
        }
        if (isPOS(tok, 'Adv') || isAuxVerb(tok)) {
            return { slot: 'ADV_MODAL', order: 5, color: '#0D9488', label: tSyn('atomicSlots.modalAdv') };
        }
        if (isPOS(tok, 'V') || isStateVerb(tok)) {
            if (isStateVerb(tok)) {
                return { slot: 'VERB_STATE', order: 6, color: '#C9971A', label: tSyn('atomicSlots.state', { pos: tok.posSymbol }) };
            }
            return { slot: 'VERB_STATE', order: 6, color: '#D4760A', label: tSyn('atomicSlots.action', { pos: tok.posSymbol }) };
        }
        if (isPlaceToken(tok)) {
            return { slot: 'PLACE', order: 4, color: '#3B6998', label: tSyn('atomicSlots.place') };
        }
        if (isPOS(tok, 'Ptc') && hasTag(tok, 'finalModal')) {
            return { slot: 'FINAL_PTC', order: 8, color: '#7D54B5', label: tSyn('atomicSlots.finalParticle') };
        }
        if (isPOS(tok, 'Det') || isPOS(tok, 'Num') || isPOS(tok, 'M')) {
            return { slot: 'NOUN_PHRASE', order: 1, color: '#B45309', label: tok.posSymbol };
        }
        return { slot: 'NOUN_PHRASE', order: 1, color: '#2E78B7', label: tSyn('atomicSlots.nominal') };
    };

    /**
     * Jerarquía de unidades temporales para validar el principio Mayor -> Menor.
     */
    const getTimeHierarchyRank = (tok) => {
        if (!tok) return 0;
        const hz = tok.tradicional;
        if (['今年', '明年', '去年'].includes(hz) || /^[一二三四五六七八九十零〇兩千]+年$/.test(hz)) return 1;
        if (['這個月', '上個月', '下個月'].includes(hz) || /^[一二三四五六七八九十]+月$/.test(hz)) return 2;
        if (['今天', '明天', '昨天', '前天', '後天', '週末', '這個週末'].includes(hz) ||
            /^(禮拜|星期)[一二三四五六日天幾]$/.test(hz) ||
            /^(上|下|這)個?(禮拜|星期)/.test(hz) ||
            /^[一二三四五六七八九十]+(號|日)$/.test(hz)) return 3;
        if (['早上', '上午', '中午', '下午', '晚上', '半夜'].includes(hz)) return 4;
        if (hz === '幾點' || /^[一二兩三四五六七八九十]+點/.test(hz)) return 5;
        return 0;
    };

    /**
     * Valida el orden de Slots SVO Chino y reglas gramaticales de 詞類表 (Latencia 0 ms).
     * Devuelve diagnósticos heurísticos (Nivel 2) y acciones de auto-corrección magnética.
     * @param {Array<object>} syntagmas
     * @param {Array<object>} rawTokens
     * @param {string} [lang]
     * @returns {{ isValid: boolean, activeSlots: Array<string>, issues: Array<object> }}
     */
    const validateSlotOrder = (syntagmas, rawTokens, lang) => {
        const rawNorm = (rawTokens || []).map((t, idx) => normalizeToken(t, idx)).filter(Boolean);
        const tokens = resolveContextualHomographs(rawNorm);
        const issues = [];
        const activeSlotSet = new Set();
        syntagmas.forEach(s => {
            if (s.canonicalSlot) activeSlotSet.add(s.canonicalSlot);
            (s.tokens || []).forEach(t => { if (t.roleSlot) activeSlotSet.add(t.roleSlot); });
        });
        const activeSlots = Array.from(activeSlotSet);

        if (tokens.length === 0) {
            return { isValid: true, activeSlots: [], issues: [] };
        }

        // Verbos introductorios / de cortesía / de reporte que introducen cláusulas subordinadas
        const MATRIX_OR_COURTESY_VERBS = new Set(['請', '請問', '覺得', '說', '聽說', '知道', '問', '希望', '想', '要', '是', '有', '祝']);

        // Localizar el verbo de acción/estado principal (saltando verbos introductorios si hay otro verbo después)
        const allVerbSynIndices = [];
        syntagmas.forEach((s, idx) => {
            if (s.canonicalSlot === 'VERB_STATE' && !s.tokens.every(t => isAuxVerb(t))) {
                allVerbSynIndices.push(idx);
            }
        });

        let verbSynIdx = allVerbSynIndices.length > 0 ? allVerbSynIndices[0] : -1;
        if (allVerbSynIndices.length > 1) {
            const nonMatrixIdx = allVerbSynIndices.find(idx =>
                !syntagmas[idx].tokens.some(t => MATRIX_OR_COURTESY_VERBS.has(t.tradicional))
            );
            if (nonMatrixIdx !== undefined) {
                verbSynIdx = nonMatrixIdx;
            }
        }
        const mainVerbSyn = verbSynIdx !== -1 ? syntagmas[verbSynIdx] : null;

        // Verificar si la oración es una construcción de foco con 是 / 不是 (ej. 這支手機不是從日本來的)
        const hasCopulaFocus = tokens.some(t => t.tradicional === '是');

        // Localizar el primer bloque pre-verbal del predicado principal para imantar complementos antes de él
        const preVerbalAnchorSynIdx = syntagmas.findIndex((s, idx) =>
            idx >= (verbSynIdx > 0 && syntagmas[0].tokens.some(t => MATRIX_OR_COURTESY_VERBS.has(t.tradicional)) ? 1 : 0) &&
            ['COMPANY', 'PLACE', 'ADV_MODAL', 'VERB_STATE'].includes(s.canonicalSlot) &&
            !s.tokens.some(t => ['請', '請問', '覺得', '說', '聽說', '知道'].includes(t.tradicional))
        );
        const preVerbalTokenIdx = preVerbalAnchorSynIdx !== -1 ? syntagmas[preVerbalAnchorSynIdx].startIndex : 0;

        // -----------------------------------------------------------------
        // REGLA 1: Lugar (`在 + N`) colocado DESPUÉS del verbo principal
        // (Excepción: verbos locativos/direccionales como 坐, 住, 到, 來, 去 o comparaciones con 比)
        // -----------------------------------------------------------------
        syntagmas.forEach((syn, sIdx) => {
            if (syn.type === 'LOCATION' && verbSynIdx !== -1 && sIdx > verbSynIdx && !hasCopulaFocus) {
                const mainVerbHz = mainVerbSyn.tokens.map(t => t.tradicional).join('');
                const isPartOfBiComparison = tokens.slice(0, syn.startIndex).some(t => t.tradicional === '比');
                const allowsPostLocation = mainVerbSyn.tokens.some(t =>
                    hasTag(t, 'allowsPostPlace') || ['坐', '住', '放', '站', '寫', '生', '在', '到', '來', '去', '回'].includes(t.tradicional)
                ) || syn.tokens[0]?.tradicional === '到' || isPartOfBiComparison;
                if (!allowsPostLocation) {
                    issues.push({
                        code: 'PLACE_AFTER_VERB',
                        severity: 'error',
                        offendingTokenIndices: syn.tokens.map(t => t.index),
                        title: tSyn('rules.placeAfterVerb.title'),
                        message: tSyn('rules.placeAfterVerb.message', { place: syn.text, verb: mainVerbHz }),
                        fixLabel: tSyn('rules.placeAfterVerb.fixLabel', { place: syn.text, verb: mainVerbHz }),
                        applyFix: (currentList) => moveTokenSlice(currentList, syn.startIndex, syn.endIndex, preVerbalTokenIdx)
                    });
                }
            }
        });

        // -----------------------------------------------------------------
        // REGLA 2: Marco Temporal (`[CUÁNDO]`) colocado DESPUÉS del verbo
        // (Salvo si es duración después del verbo como 分鐘/天/年 o predicado nominal con 是/有)
        // -----------------------------------------------------------------
        syntagmas.forEach((syn, sIdx) => {
            if (syn.canonicalSlot === 'TIME' && verbSynIdx !== -1 && sIdx > verbSynIdx && !hasCopulaFocus) {
                const mainVerbHz = mainVerbSyn.tokens.map(t => t.tradicional).join('');
                const isCopulaOrNaming = mainVerbSyn.tokens.some(t => MATRIX_OR_COURTESY_VERBS.has(t.tradicional) || ['到', '差', '過'].includes(t.tradicional));
                const isDuration = syn.tokens.some(t => ['分鐘', '天', '年', '月', '小時', '鐘頭', '禮拜', '星期'].includes(t.tradicional)) &&
                    !syn.tokens.some(t => ['今天', '明天', '昨天', '現在', '早上', '下午', '晚上', '週末'].includes(t.tradicional));
                // Si después del tiempo hay otro verbo (cláusula subordinada), no es un error
                const hasVerbAfterTime = syntagmas.slice(sIdx + 1).some(later => later.canonicalSlot === 'VERB_STATE');
                if (!isCopulaOrNaming && !isDuration && !hasVerbAfterTime) {
                    issues.push({
                        code: 'TIME_AFTER_VERB',
                        severity: 'error',
                        offendingTokenIndices: syn.tokens.map(t => t.index),
                        title: tSyn('rules.timeAfterVerb.title'),
                        message: tSyn('rules.timeAfterVerb.message', { time: syn.text, verb: mainVerbHz }),
                        fixLabel: tSyn('rules.timeAfterVerb.fixLabel', { time: syn.text, verb: mainVerbHz }),
                        applyFix: (currentList) => moveTokenSlice(currentList, syn.startIndex, syn.endIndex, preVerbalTokenIdx)
                    });
                }
            }
        });

        // -----------------------------------------------------------------
        // REGLA 3: Compañía / Ámbito (`跟/給/對 + N`) colocado DESPUÉS del verbo
        // -----------------------------------------------------------------
        syntagmas.forEach((syn, sIdx) => {
            if (syn.canonicalSlot === 'COMPANY' && verbSynIdx !== -1 && sIdx > verbSynIdx && !hasCopulaFocus) {
                const mainVerbHz = mainVerbSyn.tokens.map(t => t.tradicional).join('');
                const hasVerbAfterCompany = syntagmas.slice(sIdx + 1).some(later => later.canonicalSlot === 'VERB_STATE');
                if (!hasVerbAfterCompany) {
                    issues.push({
                        code: 'COMPANY_AFTER_VERB',
                        severity: 'error',
                        offendingTokenIndices: syn.tokens.map(t => t.index),
                        title: tSyn('rules.companyAfterVerb.title'),
                        message: tSyn('rules.companyAfterVerb.message', { phrase: syn.text, verb: mainVerbHz }),
                        fixLabel: tSyn('rules.companyAfterVerb.fixLabel', { phrase: syn.text, verb: mainVerbHz }),
                        applyFix: (currentList) => moveTokenSlice(currentList, syn.startIndex, syn.endIndex, preVerbalTokenIdx)
                    });
                }
            }
        });

        // -----------------------------------------------------------------
        // REGLA 4: Error clásico `是 + Vs` (ej. 我是好 / 她是漂亮 / 咖啡是貴)
        // Excluye: `不是 + Vs` (L6), `不是 + 在` (L7) y `是...的`
        // -----------------------------------------------------------------
        for (let k = 0; k < tokens.length - 1; k++) {
            const prev = tokens[k - 1];
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            const afterNxt = tokens[k + 2];
            const hasFinalDe = tokens.slice(k + 2).some(t => t.tradicional === '的');
            const isNegatedCopula = prev && prev.tradicional === '不';
            if (cur.tradicional === '是' && !isNegatedCopula && isStateVerb(nxt) && nxt.tradicional !== '在' && !hasFinalDe && (!afterNxt || afterNxt.tradicional !== '的')) {
                const nxtMeaning = getTokenMeaning(nxt);
                issues.push({
                    code: 'COPULA_WITH_VS',
                    severity: 'error',
                    offendingTokenIndices: [k, k + 1],
                    title: tSyn('rules.copulaWithVs.title'),
                    message: tSyn('rules.copulaWithVs.message', { word: nxt.tradicional, pos: nxt.posSymbol, meaning: nxtMeaning }),
                    fixLabel: tSyn('rules.copulaWithVs.fixLabel'),
                    applyFix: (currentList) => {
                        const copy = [...currentList];
                        const henWord = findLibraryWordByHanzi('很') || CHAR_FALLBACK_METADATA['很'];
                        copy[k] = Object.assign({}, henWord, { id: henWord.id || 'id_mtjnbg7d_2ozn7', tradicional: '很' });
                        return copy;
                    }
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 5: Determinante (`Det`) o Numeral (`Num`) + Sustantivo (`N`) SIN Clasificador (`M`)
        // Ej: 這 + 人 -> 這 + 個 + 人; 三 + 書 -> 三 + 本 + 書; 這 + 兩 + 茶 -> 這 + 兩 + 杯 + 茶
        // -----------------------------------------------------------------
        const MEASURELESS_NOUNS = new Set(['天', '年', '月', '日', '號', '課', '樓', '歲', '次', '點', '分', '刻', '倍']);
        for (let k = 0; k < tokens.length - 1; k++) {
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            const isQuantifier = (isPOS(cur, 'Det') || isNumeral(cur)) &&
                !hasTag(cur, 'hasMeasure') &&
                !hasTag(cur, 'frequencyPhrase') &&
                !['多少', '一次', '這些', '那些'].includes(cur.tradicional);
            const isDirectNoun = isNominalToken(nxt) &&
                !isTimeToken(nxt) &&
                !MEASURELESS_NOUNS.has(nxt.tradicional) &&
                !(cur.tradicional === '哪' && ['國', '裡'].includes(nxt.tradicional));

            if (isQuantifier && isDirectNoun) {
                const suggestedClf = resolvePreferredClassifier(nxt);
                const posLabel = isPOS(cur, 'Num') ? tSyn('posLabels.num') : tSyn('posLabels.det');
                issues.push({
                    code: 'DET_WITHOUT_MEASURE',
                    severity: 'error',
                    offendingTokenIndices: [k, k + 1],
                    title: tSyn('rules.detWithoutMeasure.title'),
                    message: tSyn('rules.detWithoutMeasure.message', {
                        det: cur.tradicional,
                        pos: posLabel,
                        noun: nxt.tradicional,
                        clf: suggestedClf.tradicional
                    }),
                    fixLabel: tSyn('rules.detWithoutMeasure.fixLabel', {
                        clf: suggestedClf.tradicional,
                        pinyin: suggestedClf.pinyin
                    }),
                    applyFix: (currentList) => {
                        const copy = [...currentList];
                        copy.splice(k + 1, 0, suggestedClf);
                        return copy;
                    }
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 6: Adverbio (`Adv`: 不, 沒, 也, 都, 很, 常, 一起) colocado DESPUÉS del verbo
        // (No se dispara si el adverbio modifica a un segundo verbo/predicado que viene a la derecha)
        // -----------------------------------------------------------------
        for (let k = 1; k < tokens.length; k++) {
            const prev = tokens[k - 1];
            const cur = tokens[k];
            const modifiesFollowingPredicate = tokens.slice(k + 1).some(t => isPOS(t, 'V'));
            if (isPOS(cur, 'Adv') && isPOS(prev, 'V') && !modifiesFollowingPredicate) {
                issues.push({
                    code: 'ADV_AFTER_VERB',
                    severity: 'error',
                    offendingTokenIndices: [k - 1, k],
                    title: tSyn('rules.advAfterVerb.title'),
                    message: tSyn('rules.advAfterVerb.message', { adv: cur.tradicional, verb: prev.tradicional }),
                    fixLabel: tSyn('rules.advAfterVerb.fixLabel', { adv: cur.tradicional, verb: prev.tradicional }),
                    applyFix: (currentList) => moveTokenSlice(currentList, k, k, k - 1)
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 7: Verbo Separable (`V-sep` / `Vs-sep`: 唱歌, 上網, 游泳, 照相, 上課) seguido de objeto directo redundante
        // -----------------------------------------------------------------
        for (let k = 0; k < tokens.length - 1; k++) {
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            const hasAnotherVerbAfterNxt = tokens.slice(k + 2).some(t => isPOS(t, 'V'));
            if (isSeparableVerb(cur) && !cur.isSplitVerbHead && isPOS(nxt, 'N') && !isTimeToken(nxt) && !hasAnotherVerbAfterNxt) {
                const sepParts = cur.sepParts || [cur.tradicional[0], cur.tradicional.slice(1)];
                issues.push({
                    code: 'VSEP_WITH_EXTERNAL_OBJ',
                    severity: 'warning',
                    offendingTokenIndices: [k, k + 1],
                    title: tSyn('rules.vsepWithExternalObj.title', { pos: cur.posSymbol }),
                    message: tSyn('rules.vsepWithExternalObj.message', {
                        word: cur.tradicional,
                        part1: sepParts[0],
                        part2: sepParts[1]
                    }),
                    fixLabel: tSyn('rules.vsepWithExternalObj.fixLabel', {
                        word: cur.tradicional,
                        part1: sepParts[0],
                        part2: sepParts[1]
                    }),
                    applyFix: (currentList) => expandSeparableVerbAt(currentList, k)
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 8: Partícula Modal Final (`嗎`, `呢`, `吧`) colocada en medio de la oración
        // -----------------------------------------------------------------
        for (let k = 0; k < tokens.length - 1; k++) {
            const cur = tokens[k];
            if (isPOS(cur, 'Ptc') && ['嗎', '呢', '吧'].includes(cur.tradicional)) {
                issues.push({
                    code: 'FINAL_PTC_MISPLACED',
                    severity: 'error',
                    offendingTokenIndices: [k],
                    title: tSyn('rules.finalPtcMisplaced.title', { ptc: cur.tradicional }),
                    message: tSyn('rules.finalPtcMisplaced.message', { ptc: cur.tradicional }),
                    fixLabel: tSyn('rules.finalPtcMisplaced.fixLabel', { ptc: cur.tradicional }),
                    applyFix: (currentList) => moveTokenSlice(currentList, k, k, currentList.length)
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 9: Error `*不 + 有` -> `有` siempre se niega con `沒` (`沒有`)
        // -----------------------------------------------------------------
        for (let k = 0; k < tokens.length - 1; k++) {
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            if (cur.tradicional === '不' && (nxt.tradicional === '有' || nxt.tradicional.startsWith('有'))) {
                issues.push({
                    code: 'BU_WITH_YOU',
                    severity: 'error',
                    offendingTokenIndices: [k, k + 1],
                    title: tSyn('rules.buWithYou.title'),
                    message: tSyn('rules.buWithYou.message', { word: nxt.tradicional }),
                    fixLabel: tSyn('rules.buWithYou.fixLabel'),
                    applyFix: (currentList) => {
                        const copy = [...currentList];
                        const meiWord = findLibraryWordByHanzi('沒') || CHAR_FALLBACK_METADATA['沒'];
                        copy[k] = Object.assign({}, meiWord, { id: meiWord.id || 'id_l6_mei', tradicional: '沒' });
                        return copy;
                    }
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 10: Error `*二 + Clasificador (M)` -> Uso obligatorio de `兩 + M`
        // -----------------------------------------------------------------
        for (let k = 0; k < tokens.length - 1; k++) {
            const prev = tokens[k - 1];
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            const isCompoundNumber = prev && ['十', '百', '千', '萬', '第'].includes(prev.tradicional);
            const isOrdinalOrCalendarUnit = ['月', '號', '日', '樓', '課'].includes(nxt.tradicional);
            if (cur.tradicional === '二' && isPOS(nxt, 'M') && !isCompoundNumber && !isOrdinalOrCalendarUnit) {
                issues.push({
                    code: 'ER_BEFORE_MEASURE',
                    severity: 'error',
                    offendingTokenIndices: [k, k + 1],
                    title: tSyn('rules.erBeforeMeasure.title'),
                    message: tSyn('rules.erBeforeMeasure.message', { measure: nxt.tradicional }),
                    fixLabel: tSyn('rules.erBeforeMeasure.fixLabel'),
                    applyFix: (currentList) => {
                        const copy = [...currentList];
                        const liangWord = findLibraryWordByHanzi('兩') || CHAR_FALLBACK_METADATA['兩'];
                        copy[k] = Object.assign({}, liangWord, { id: liangWord.id || 'id_l4_liang', tradicional: '兩' });
                        return copy;
                    }
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 11: Alcance de `都` (`*都 + Sujeto`) y orden jerárquico de adverbios (`*都也`, `*不也`, `*沒也`)
        // -----------------------------------------------------------------
        if (tokens.length >= 2 && tokens[0].tradicional === '都' && (isPOS(tokens[1], 'N') || isPersonOrPronoun(tokens[1]))) {
            issues.push({
                code: 'DOU_BEFORE_SUBJECT',
                severity: 'error',
                offendingTokenIndices: [0, 1],
                title: tSyn('rules.douBeforeSubject.title'),
                message: tSyn('rules.douBeforeSubject.message', { subject: tokens[1].tradicional }),
                fixLabel: tSyn('rules.douBeforeSubject.fixLabel', { subject: tokens[1].tradicional }),
                applyFix: (currentList) => moveTokenSlice(currentList, 0, 0, 2)
            });
        }
        for (let k = 0; k < tokens.length - 1; k++) {
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            if ((cur.tradicional === '都' && nxt.tradicional === '也') ||
                (['不', '沒'].includes(cur.tradicional) && ['也', '都', '常'].includes(nxt.tradicional))) {
                issues.push({
                    code: 'ADVERB_ORDER_ERROR',
                    severity: 'error',
                    offendingTokenIndices: [k, k + 1],
                    title: tSyn('rules.adverbOrderError.title', { first: nxt.tradicional, second: cur.tradicional }),
                    message: tSyn('rules.adverbOrderError.message', { first: nxt.tradicional, second: cur.tradicional }),
                    fixLabel: tSyn('rules.adverbOrderError.fixLabel', { first: nxt.tradicional, second: cur.tradicional }),
                    applyFix: (currentList) => moveTokenSlice(currentList, k + 1, k + 1, k)
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 12: Duplicación interrogativa `*A-not-A + 嗎` (ej. *你是不是台灣人嗎？)
        // -----------------------------------------------------------------
        const lastTok = tokens[tokens.length - 1];
        if (lastTok && lastTok.tradicional === '嗎') {
            let aNotAIndices = null;
            for (let k = 0; k < tokens.length - 1; k++) {
                const hz = tokens[k].tradicional;
                if (['是不是', '要不要', '有沒有', '好不好', '對不對', '可不可以'].includes(hz)) {
                    aNotAIndices = [k, tokens.length - 1];
                    break;
                }
                if (k + 2 < tokens.length && ['不', '沒'].includes(tokens[k + 1].tradicional) && tokens[k].tradicional === tokens[k + 2].tradicional) {
                    aNotAIndices = [k, k + 1, k + 2, tokens.length - 1];
                    break;
                }
            }
            if (aNotAIndices) {
                issues.push({
                    code: 'A_NOT_A_WITH_MA',
                    severity: 'error',
                    offendingTokenIndices: aNotAIndices,
                    title: tSyn('rules.aNotAWithMa.title'),
                    message: tSyn('rules.aNotAWithMa.message'),
                    fixLabel: tSyn('rules.aNotAWithMa.fixLabel'),
                    applyFix: (currentList) => currentList.slice(0, -1)
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 13: Conjunción `和` uniendo verbos (`*我吃飯和喝茶`)
        // -----------------------------------------------------------------
        for (let k = 1; k < tokens.length - 1; k++) {
            const prev = tokens[k - 1];
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            const prevIsVerbal = isPOS(prev, 'V') || prev.isSplitVerbObject || (k >= 2 && isPOS(tokens[k - 2], 'V') && isPOS(prev, 'N'));
            const nxtIsVerbal = isPOS(nxt, 'V') || isAuxVerb(nxt);
            if (cur.tradicional === '和' && prevIsVerbal && nxtIsVerbal) {
                issues.push({
                    code: 'HE_LINKING_VERBS',
                    severity: 'error',
                    offendingTokenIndices: [k],
                    title: tSyn('rules.heLinkingVerbs.title'),
                    message: tSyn('rules.heLinkingVerbs.message'),
                    fixLabel: tSyn('rules.heLinkingVerbs.fixLabel'),
                    applyFix: (currentList) => {
                        const copy = [...currentList];
                        const yeWord = findLibraryWordByHanzi('也') || CHAR_FALLBACK_METADATA['也'];
                        copy[k] = Object.assign({}, yeWord, { id: yeWord.id || 'id_mtfia47l_k3g42', tradicional: '也' });
                        return copy;
                    }
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 14: Progresivo `*在 + Verbo de Estado (Vs)` (ej. *手機在貴 / *天氣在熱)
        // -----------------------------------------------------------------
        for (let k = 0; k < tokens.length - 1; k++) {
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            if (cur.tradicional === '在' && isStateVerb(nxt) && !['忙', '一起', '在'].includes(nxt.tradicional)) {
                issues.push({
                    code: 'PROGRESSIVE_ZAI_WITH_VS',
                    severity: 'error',
                    offendingTokenIndices: [k, k + 1],
                    title: tSyn('rules.progressiveZaiWithVs.title'),
                    message: tSyn('rules.progressiveZaiWithVs.message', { word: nxt.tradicional, pos: nxt.posSymbol }),
                    fixLabel: tSyn('rules.progressiveZaiWithVs.fixLabel'),
                    applyFix: (currentList) => {
                        const copy = [...currentList];
                        const henWord = findLibraryWordByHanzi('很') || CHAR_FALLBACK_METADATA['很'];
                        copy[k] = Object.assign({}, henWord, { id: henWord.id || 'id_mtjnbg7d_2ozn7', tradicional: '很' });
                        return copy;
                    }
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 15: Jerarquía Temporal Invertida `Menor → Mayor` (ej. *晚上明天 / *八點早上)
        // -----------------------------------------------------------------
        for (let k = 0; k < tokens.length - 1; k++) {
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            const r1 = getTimeHierarchyRank(cur);
            const r2 = getTimeHierarchyRank(nxt);
            if (r1 > 0 && r2 > 0 && r1 > r2) {
                issues.push({
                    code: 'REVERSED_TIME_HIERARCHY',
                    severity: 'error',
                    offendingTokenIndices: [k, k + 1],
                    title: tSyn('rules.reversedTimeHierarchy.title'),
                    message: tSyn('rules.reversedTimeHierarchy.message', { larger: nxt.tradicional, smaller: cur.tradicional }),
                    fixLabel: tSyn('rules.reversedTimeHierarchy.fixLabel', { larger: nxt.tradicional, smaller: cur.tradicional }),
                    applyFix: (currentList) => moveTokenSlice(currentList, k + 1, k + 1, k)
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 16: Comparación con `比` + Adverbio de grado absoluto (`*比 + B + 很/非常/真/太 + Vs`) (L8)
        // -----------------------------------------------------------------
        const biIdx = tokens.findIndex(t => t.tradicional === '比');
        if (biIdx !== -1) {
            for (let k = biIdx + 1; k < tokens.length - 1; k++) {
                const cur = tokens[k];
                const nxt = tokens[k + 1];
                if (['很', '非常', '真', '太'].includes(cur.tradicional) && isStateVerb(nxt)) {
                    issues.push({
                        code: 'BI_WITH_DEGREE_ADV',
                        severity: 'error',
                        offendingTokenIndices: [k, k + 1],
                        title: tSyn('rules.biWithDegreeAdv.title', { adv: cur.tradicional }),
                        message: tSyn('rules.biWithDegreeAdv.message', { adv: cur.tradicional, state: nxt.tradicional }),
                        fixLabel: tSyn('rules.biWithDegreeAdv.fixLabel', { adv: cur.tradicional }),
                        applyFix: (currentList) => currentList.filter((_, idx) => idx !== k)
                    });
                }
            }
        }

        // -----------------------------------------------------------------
        // REGLA 17: Negación mal colocada con `比較` (`*不比較 + Vs` -> `比較不 + Vs`) (L8)
        // -----------------------------------------------------------------
        for (let k = 0; k < tokens.length - 1; k++) {
            const cur = tokens[k];
            const nxt = tokens[k + 1];
            if (['不', '沒'].includes(cur.tradicional) && nxt.tradicional === '比較') {
                issues.push({
                    code: 'BU_BEFORE_BIJIAO',
                    severity: 'error',
                    offendingTokenIndices: [k, k + 1],
                    title: tSyn('rules.buBeforeBijiao.title', { neg: cur.tradicional }),
                    message: tSyn('rules.buBeforeBijiao.message', { neg: cur.tradicional }),
                    fixLabel: tSyn('rules.buBeforeBijiao.fixLabel', { neg: cur.tradicional }),
                    applyFix: (currentList) => moveTokenSlice(currentList, k + 1, k + 1, k)
                });
            }
        }

        // -----------------------------------------------------------------
        // REGLA 18: Construcción `把` incompleta (TOCFL Band A: S + 把 + O + V + Complemento)
        // -----------------------------------------------------------------
        const baIdx = tokens.findIndex(t => t.tradicional === '把' && isPOS(t, 'Prep'));
        if (baIdx !== -1) {
            const afterBa = tokens.slice(baIdx + 1);
            const hasObjAfterBa = afterBa.some(t => isPOS(t, 'N'));
            const hasVerbAfterBa = afterBa.some(t => isPOS(t, 'V'));
            if (!hasObjAfterBa || !hasVerbAfterBa) {
                issues.push({
                    code: 'BA_INCOMPLETE',
                    severity: 'warning',
                    offendingTokenIndices: [baIdx],
                    title: tSyn('rules.baIncomplete.title'),
                    message: tSyn('rules.baIncomplete.message')
                });
            }
        }

        const hasErrors = issues.some(iss => iss.severity === 'error');
        return {
            isValid: !hasErrors,
            activeSlots,
            issues
        };
    };

    /**
     * Proyecta los Slots Fantasma (Ghost Slots) recomendados para una ficha que el usuario está arrastrando o seleccionando.
     * Soporta el flujo completo Det + Num + M + N.
     * @param {object} draggedWord
     * @param {Array<object>} currentRawTokens
     * @param {string} [lang]
     * @returns {Array<{ targetTokenIndex: number, slotId: string, label: string, color: string, reason: string }>}
     */
    const computeGhostSlots = (draggedWord, currentRawTokens, lang) => {
        if (!draggedWord) return [];
        const tok = normalizeToken(draggedWord, -1);
        const rawNorm = (currentRawTokens || []).map((t, idx) => normalizeToken(t, idx)).filter(Boolean);
        const tokens = resolveContextualHomographs(rawNorm);
        const syntagmas = detectSyntagmas(tokens, lang);
        const ghosts = [];

        const firstVerbSyn = syntagmas.find(s => s.canonicalSlot === 'VERB_STATE');
        const firstVerbTokenIdx = firstVerbSyn ? firstVerbSyn.startIndex : tokens.length;
        const firstSubjSyn = syntagmas.find(s => s.canonicalSlot === 'TOPIC_SUBJ');
        const afterSubjTokenIdx = firstSubjSyn ? firstSubjSyn.endIndex + 1 : 0;

        // 1. Tiempo (CUÁNDO): después del sujeto o al inicio (antes del verbo)
        if (isTimeToken(tok)) {
            ghosts.push({
                targetTokenIndex: afterSubjTokenIdx,
                slotId: 'TIME',
                label: tSyn('ghosts.whenBeforeAction'),
                color: '#6366F1'
            });
            if (afterSubjTokenIdx > 0) {
                ghosts.push({
                    targetTokenIndex: 0,
                    slotId: 'TIME',
                    label: tSyn('ghosts.topicTimeStart'),
                    color: '#6366F1'
                });
            }
            return ghosts;
        }

        // 2. Preposición (在, 跟, 給, 從, 到): antes del verbo
        if (isPOS(tok, 'Prep')) {
            const idx = Math.min(afterSubjTokenIdx, firstVerbTokenIdx);
            ghosts.push({
                targetTokenIndex: idx,
                slotId: (tok.tradicional === '在' || tok.tradicional === '到') ? 'PLACE' : 'COMPANY',
                label: (tok.tradicional === '在' || tok.tradicional === '到')
                    ? tSyn('ghosts.wherePrep', { prep: tok.tradicional })
                    : tSyn('ghosts.scopePrep', { prep: tok.tradicional }),
                color: (tok.tradicional === '在' || tok.tradicional === '到') ? '#3B6998' : '#0E7490'
            });
            return ghosts;
        }

        // 3. Lugar (N[place]): si hay '在'/'到' sin objeto, justo después; si no, al final como destino
        if (isPlaceToken(tok)) {
            const zaiIdx = tokens.findIndex(t => t.tradicional === '在' || t.tradicional === '到');
            if (zaiIdx !== -1) {
                ghosts.push({
                    targetTokenIndex: zaiIdx + 1,
                    slotId: 'PLACE',
                    label: tSyn('ghosts.fuseLocation'),
                    color: '#3B6998'
                });
            }
            ghosts.push({
                targetTokenIndex: tokens.length,
                slotId: firstVerbSyn ? 'OBJECT' : 'PLACE',
                label: tSyn('ghosts.destinationPlace'),
                color: firstVerbSyn ? '#8D5B4C' : '#3B6998'
            });
            return ghosts;
        }

        // 4. Numeral (Num): justo después de un Determinante (Det) o antes de un Clasificador (M)
        if (isPOS(tok, 'Num')) {
            const detIdx = tokens.findIndex(t => isPOS(t, 'Det'));
            if (detIdx !== -1) {
                const isObj = firstVerbSyn && detIdx > firstVerbTokenIdx;
                ghosts.push({
                    targetTokenIndex: detIdx + 1,
                    slotId: isObj ? 'OBJECT' : 'TOPIC_SUBJ',
                    label: tSyn('ghosts.fuseNumeral'),
                    color: '#D97706'
                });
            }
            const mIdx = tokens.findIndex(t => isPOS(t, 'M'));
            if (mIdx !== -1 && (detIdx === -1 || mIdx !== detIdx + 1)) {
                ghosts.push({
                    targetTokenIndex: mIdx,
                    slotId: firstVerbSyn && mIdx > firstVerbTokenIdx ? 'OBJECT' : 'TOPIC_SUBJ',
                    label: tSyn('ghosts.quantityBeforeM'),
                    color: '#D97706'
                });
            }
            ghosts.push({
                targetTokenIndex: tokens.length,
                slotId: firstVerbSyn ? 'OBJECT' : 'TOPIC_SUBJ',
                label: tSyn('ghosts.numeral'),
                color: '#D97706'
            });
            return ghosts;
        }

        // 5. Clasificador (M): justo después de un Numeral (Num) o Determinante (Det)
        if (isPOS(tok, 'M')) {
            let quantIdx = -1;
            for (let k = tokens.length - 1; k >= 0; k--) {
                if (isNumeral(tokens[k]) || isPOS(tokens[k], 'Det')) {
                    quantIdx = k;
                    break;
                }
            }
            if (quantIdx !== -1) {
                const isObj = firstVerbSyn && quantIdx > firstVerbTokenIdx;
                ghosts.push({
                    targetTokenIndex: quantIdx + 1,
                    slotId: isObj ? 'OBJECT' : 'TOPIC_SUBJ',
                    label: tSyn('ghosts.fuseMeasure'),
                    color: isObj ? '#8D5B4C' : '#2E78B7'
                });
            } else {
                ghosts.push({
                    targetTokenIndex: tokens.length,
                    slotId: firstVerbSyn ? 'OBJECT' : 'TOPIC_SUBJ',
                    label: tSyn('ghosts.measure'),
                    color: firstVerbSyn ? '#8D5B4C' : '#2E78B7'
                });
            }
            return ghosts;
        }

        // 6. Adverbio o Verbo Auxiliar (Adv / Vaux): justo antes del Verbo o Estado
        if (isPOS(tok, 'Adv') || isAuxVerb(tok)) {
            ghosts.push({
                targetTokenIndex: firstVerbTokenIdx,
                slotId: 'ADV_MODAL',
                label: tSyn('ghosts.modifyActionState'),
                color: '#0D9488'
            });
            return ghosts;
        }

        // 7. Verbo o Verbo de Estado (V / Vs / Vst / V-sep): en el núcleo predicativo
        if (isPOS(tok, 'V')) {
            ghosts.push({
                targetTokenIndex: tokens.length,
                slotId: 'VERB_STATE',
                label: isStateVerb(tok)
                    ? tSyn('ghosts.statePos', { pos: tok.posSymbol })
                    : tSyn('ghosts.actionPos', { pos: tok.posSymbol }),
                color: '#D4760A'
            });
            return ghosts;
        }

        // 8. Partícula (Ptc): al final o después del verbo/nombre
        if (isPOS(tok, 'Ptc')) {
            ghosts.push({
                targetTokenIndex: tokens.length,
                slotId: 'FINAL_PTC',
                label: tSyn('ghosts.particle'),
                color: '#7D54B5'
            });
            return ghosts;
        }

        // 9. Sustantivo / Pronombre / Determinante (N / Det):
        // Si hay un Clasificador (M) sin sustantivo, ofrecer fusionar Det + Num + M + N
        let lastMeasureIdx = -1;
        for (let k = tokens.length - 1; k >= 0; k--) {
            if (isPOS(tokens[k], 'M') && (!tokens[k + 1] || !isPOS(tokens[k + 1], 'N'))) {
                lastMeasureIdx = k;
                break;
            }
        }
        if (isPOS(tok, 'N') && lastMeasureIdx !== -1) {
            const isObj = firstVerbSyn && lastMeasureIdx > firstVerbTokenIdx;
            ghosts.push({
                targetTokenIndex: lastMeasureIdx + 1,
                slotId: isObj ? 'OBJECT' : 'TOPIC_SUBJ',
                label: tSyn('ghosts.completeNp'),
                color: isObj ? '#8D5B4C' : '#2E78B7'
            });
        }

        if (!firstSubjSyn) {
            ghosts.push({
                targetTokenIndex: 0,
                slotId: 'TOPIC_SUBJ',
                label: tSyn('ghosts.whoSubject'),
                color: '#2E78B7'
            });
        }
        if (lastMeasureIdx === -1 || lastMeasureIdx + 1 !== tokens.length) {
            ghosts.push({
                targetTokenIndex: tokens.length,
                slotId: firstVerbSyn ? 'OBJECT' : 'TOPIC_SUBJ',
                label: firstVerbSyn
                    ? tSyn('ghosts.whatObject')
                    : tSyn('ghosts.subjectNoun'),
                color: firstVerbSyn ? '#8D5B4C' : '#2E78B7'
            });
        }
        return ghosts;
    };

    /**
     * Expande un verbo separable (`V-sep` / `Vs-sep`) en sus 2 átomos constituyentes (`唱` + `歌`)
     * con un `splitGroupId` único por operación para evitar colisiones entre múltiples verbos separables.
     */
    const expandSeparableVerbAt = (tokenList, index) => {
        const copy = [...tokenList];
        const target = normalizeToken(copy[index], index);
        if (!target) return copy;
        const parts = (Array.isArray(target.sepParts) && target.sepParts.length === 2)
            ? target.sepParts
            : [target.tradicional.slice(0, 1), target.tradicional.slice(1)];

        const pyParts = (target.pinyin || '').trim().split(/\s+/);
        const pyHead = pyParts[0] || target.pinyin || '';
        const pyObj = pyParts.slice(1).join(' ') || '';
        const splitGroupId = `split_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const baseMeaning = getTokenMeaning(target);
        const headMeaning = tSyn('sepVerb.head', { meaning: baseMeaning });
        const objMeaning = tSyn('sepVerb.obj', { meaning: baseMeaning });

        const headAtom = {
            id: `sep_head_${target.id}_${splitGroupId}`,
            tradicional: parts[0],
            pinyin: pyHead,
            meaning: headMeaning,
            espanol: headMeaning,
            english: headMeaning,
            categoria: 'V',
            posSymbol: 'V',
            verbSubtype: 'V',
            isSplitVerbHead: true,
            splitGroupId,
            parentSepWord: target.tradicional,
            semanticTags: ['action']
        };

        const objAtom = {
            id: `sep_obj_${target.id}_${splitGroupId}`,
            tradicional: parts[1],
            pinyin: pyObj,
            meaning: objMeaning,
            espanol: objMeaning,
            english: objMeaning,
            categoria: 'N',
            posSymbol: 'N',
            isSplitVerbObject: true,
            splitGroupId,
            parentSepWord: target.tradicional,
            semanticTags: ['object']
        };

        copy.splice(index, 1, headAtom, objAtom);
        return copy;
    };

    /**
     * Genera automáticamente la fórmula sintáctica legible a partir de las cápsulas actuales.
     */
    const generateStructureFormula = (syntagmas) => {
        if (!syntagmas || syntagmas.length === 0) return '';
        return syntagmas.map(syn => {
            if (syn.isCapsule) {
                return syn.formulaTag;
            }
            const t = syn.tokens[0];
            if (!t) return '';
            if (t.categoria === 'N' && hasTag(t, 'pronoun')) return 'N(Pron)';
            if (t.categoria === 'N' && hasTag(t, 'time')) return 'N(Tiempo)';
            if (t.categoria === 'N' && hasTag(t, 'place')) return 'N(Lugar)';
            if (t.categoria === 'V' && t.verbSubtype) return `${t.verbSubtype}(${t.tradicional})`;
            return `${t.posSymbol || t.categoria}(${t.tradicional})`;
        }).filter(Boolean).join(' + ');
    };

    // Helpers internos para manipular arreglos de tokens en acciones de auto-corrección
    function moveTokenSlice(list, startIdx, endIdx, targetInsertIdx) {
        const copy = [...list];
        const count = endIdx - startIdx + 1;
        const extracted = copy.splice(startIdx, count);
        const adjustedTarget = targetInsertIdx > startIdx ? Math.max(0, targetInsertIdx - count) : Math.max(0, targetInsertIdx);
        copy.splice(adjustedTarget, 0, ...extracted);
        return copy;
    }

    function findLibraryWordByHanzi(hanzi, preferredCategory = null) {
        if (typeof getAllWords !== 'function') return null;
        const all = getAllWords();
        if (preferredCategory) {
            const exact = all.find(w => w.tradicional === hanzi && w.categoria === preferredCategory);
            if (exact) return exact;
        }
        return all.find(w => w.tradicional === hanzi) || null;
    }

    function resolvePreferredClassifier(nounToken) {
        if (nounToken && nounToken.clasificador && typeof getWordById === 'function') {
            const clf = getWordById(nounToken.clasificador);
            if (clf) return clf;
        }
        return findLibraryWordByHanzi('個', 'M') || CHAR_FALLBACK_METADATA['個'];
    }

    return {
        normalizeToken,
        resolveContextualHomographs,
        detectSyntagmas,
        validateSlotOrder,
        computeGhostSlots,
        expandSeparableVerbAt,
        generateStructureFormula,
        CAPSULE_META
    };
})();

if (typeof window !== 'undefined') {
    window.SyntaxEngine = SyntaxEngine;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SyntaxEngine;
}
