/**
 * =====================================================
 * AppChino (Formosa Notes) — api/live-token.js
 * Vercel Serverless Function: mints a short-lived, single-use
 * Gemini Live API Ephemeral Token (v1alpha/auth_tokens) so the
 * browser can open a direct WebSocket without exposing GEMINI_API_KEY.
 * =====================================================
 */

const LIVE_CANDIDATE_MODELS = [
    'gemini-2.5-flash-native-audio-latest',
    'gemini-3.1-flash-live-preview',
    'gemini-4-live'
];

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Content-Type, x-gemini-key'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método no permitido. Utilice POST.' });
    }

    const apiKey = process.env.GEMINI_API_KEY || req.headers['x-gemini-key'];
    if (!apiKey) {
        return res.status(500).json({
            error: 'Clave de Gemini no configurada en el servidor.'
        });
    }

    try {
        const now = Date.now();
        // Token válido 1 minuto para abrir sesión y máximo 5 minutos de conexión total (protección anti-fuga de tokens)
        const newSessionExpireTime = new Date(now + 60 * 1000).toISOString();
        const expireTime = new Date(now + 5 * 60 * 1000).toISOString();

        const response = await fetch('https://generativelanguage.googleapis.com/v1alpha/auth_tokens', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
            },
            body: JSON.stringify({
                uses: 1,
                expireTime,
                newSessionExpireTime
            })
        });

        const data = await response.json();

        if (!response.ok || !data?.name) {
            const errMsg = data?.error?.message || `Error ${response.status} al emitir token efímero.`;
            return res.status(response.status || 500).json({ error: errMsg });
        }

        return res.status(200).json({
            token: data.name,
            expireTime: data.expireTime || expireTime,
            models: LIVE_CANDIDATE_MODELS
        });
    } catch (err) {
        console.error('Error en /api/live-token:', err);
        return res.status(500).json({ error: 'No se pudo generar el token de sesión en vivo.' });
    }
};
