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

        const endpoint = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`;
        const googleRes = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                input: { text: cleanText },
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
