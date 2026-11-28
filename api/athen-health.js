/**
 * Vercel Serverless Proxy: GET /api/athen-health
 * Checks the deployed Flask backend health without exposing private keys.
 */
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, status: 'method_not_allowed' });
  }

  const baseUrl = (process.env.ATHEN_API_BASE_URL || 'https://nacparner-ai-backend.onrender.com').replace(/\/+$/, '');
  const hasApiKey = Boolean((process.env.ATHEN_API_KEY || '').trim());

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 35000);

  try {
    const upstream = await fetch(`${baseUrl}/api/health`, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timeout);

    const data = await upstream.json().catch(() => ({}));
    return res.status(upstream.ok ? 200 : 503).json({
      success: Boolean(upstream.ok && data.success),
      status: data.status || (upstream.ok ? 'healthy' : 'unavailable'),
      database: data.database || 'unknown',
      ai_configured: Boolean(data.ai_configured),
      proxy_key_configured: hasApiKey,
    });
  } catch (err) {
    clearTimeout(timeout);
    const isAbort = err && err.name === 'AbortError';
    return res.status(503).json({
      success: false,
      status: isAbort ? 'waking_up' : 'unavailable',
      database: 'unknown',
      ai_configured: false,
      proxy_key_configured: hasApiKey,
    });
  }
}
