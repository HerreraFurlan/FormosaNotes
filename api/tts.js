/**
 * =====================================================
 * Formosa Notes — api/tts.js
 * Vercel Serverless Function for Google Cloud Text-to-Speech
 * Supports Taiwanese Mandarin (zh-TW) & Standard Mandarin (zh-CN)
 * using WaveNet voices (4M bytes/month free tier).
 * =====================================================
 */

const VOICE_MAP = {
    'zh-TW': {
        female: { languageCode: 'cmn-TW', name: 'cmn-TW-Wavenet-A' },
        male: { languageCode: 'cmn-TW', name: 'cmn-TW-Wavenet-C' }
    },
    'zh-CN': {
        female: { languageCode: 'cmn-CN', name: 'cmn-CN-Wavenet-A' },
        male: { languageCode: 'cmn-CN', name: 'cmn-CN-Wavenet-B' }
    }
};

const MAX_TEXT_LENGTH = 300;

// Compound words where 和 keeps its hé (2nd tone) reading even in Taiwan
const HE2_COMPOUND_EXCEPTIONS = [
    '和平', '暖和', '溫和', '和氣', '柔和', '飽和', '中和', '總和',
    '和尚', '和服', '和諧', '共和', '緩和', '和解', '講和', '和藹',
    '隨和', '不和', '和弦', '和聲'
];

// Iconic Taiwanese Mandarin (zh-TW) pronunciation overrides via SSML <phoneme>
const TAIWAN_PHONEME_OVERRIDES = [
    { word: '垃圾', ph: 'le4 se4' },
    { word: '星期', ph: 'xing1 qi2' },
    { word: '法國', ph: 'fa4 guo2' },
    { word: '研究', ph: 'yan2 jiu4' },
    { word: '企業', ph: 'qi4 ye4' },
    { word: '品質', ph: 'pin3 zhi2' }
];

const escapeXml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/**
 * Builds Google Cloud TTS input payload.
 * For zh-TW, converts text to SSML applying Taiwanese pronunciation overrides
 * (e.g. conjunction 和 -> han4, 星期 -> xing1 qi2, 垃圾 -> le4 se4) while
 * preserving hé2 in standard compound words (和平, 溫和, etc.).
 */
const buildGoogleTtsInput = (cleanText, accent) => {
    if (accent !== 'zh-TW') {
        return { text: cleanText };
    }

    let needsSsml = cleanText.includes('和') || TAIWAN_PHONEME_OVERRIDES.some(r => cleanText.includes(r.word));
    if (!needsSsml) {
        return { text: cleanText };
    }

    let ssmlBody = escapeXml(cleanText);

    // 1. Protect compound words where 和 is pronounced hé (2nd tone)
    const placeholders = [];
    HE2_COMPOUND_EXCEPTIONS.forEach((compound, idx) => {
        if (ssmlBody.includes(compound)) {
            const token = `__HE2_KEEP_${idx}__`;
            placeholders.push({ token, value: compound });
            ssmlBody = ssmlBody.split(compound).join(token);
        }
    });

    // 2. Replace remaining 和 (conjunction "and / with") with Taiwanese han4
    if (ssmlBody.includes('和')) {
        ssmlBody = ssmlBody.split('和').join('<phoneme alphabet="pinyin" ph="han4">和</phoneme>');
    }

    // 3. Restore protected hé2 compounds
    placeholders.forEach(({ token, value }) => {
        ssmlBody = ssmlBody.split(token).join(value);
    });

    // 4. Apply other Taiwanese Mandarin lexical pronunciation overrides
    TAIWAN_PHONEME_OVERRIDES.forEach(({ word, ph }) => {
        if (ssmlBody.includes(word)) {
            ssmlBody = ssmlBody.split(word).join(`<phoneme alphabet="pinyin" ph="${ph}">${word}</phoneme>`);
        }
    });

    return { ssml: `<speak>${ssmlBody}</speak>` };
};

module.exports = async (req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed. Use POST.' });
    }

    const apiKey = process.env.GOOGLE_CLOUD_TTS_API_KEY;
    if (!apiKey) {
        return res.status(503).json({
            error: 'GOOGLE_CLOUD_TTS_API_KEY is not configured on the server.'
        });
    }

    try {
        const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
        const rawText = String(body.text || '').trim();

        if (!rawText) {
            return res.status(400).json({ error: 'Missing text parameter.' });
        }

        const cleanText = rawText.slice(0, MAX_TEXT_LENGTH);
        const accent = body.accent === 'zh-CN' ? 'zh-CN' : 'zh-TW';
        const gender = body.gender === 'male' ? 'male' : 'female';
        const parsedRate = parseFloat(body.rate);
        const speakingRate = Number.isFinite(parsedRate)
            ? Math.min(1.5, Math.max(0.5, parsedRate))
            : 1.0;

        const voice = VOICE_MAP[accent][gender] || VOICE_MAP['zh-TW'].female;
        const ttsInput = buildGoogleTtsInput(cleanText, accent);

        const endpoint = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`;
        const googleRes = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                input: ttsInput,
                voice,
                audioConfig: {
                    audioEncoding: 'MP3',
                    speakingRate
                }
            })
        });

        const data = await googleRes.json();

        if (!googleRes.ok || !data.audioContent) {
            const errMsg = data?.error?.message || 'Google Cloud TTS synthesis failed.';
            return res.status(googleRes.status || 502).json({ error: errMsg });
        }

        const audioBuffer = Buffer.from(data.audioContent, 'base64');
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Content-Length', String(audioBuffer.length));
        res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
        return res.status(200).send(audioBuffer);
    } catch (err) {
        console.error('TTS API error:', err);
        return res.status(500).json({ error: 'Internal server error during TTS synthesis.' });
    }
};
