/**
 * Vercel Serverless Proxy: POST /api/athen-ask
 * Keeps ATHEN_API_KEY (X-API-Key) strictly server-side and forwards questions
 * to the deployed Render Flask backend.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      question: '',
      answer: 'Method not allowed.',
      sources: [],
      related_questions: [],
    });
  }

  const baseUrl = (process.env.ATHEN_API_BASE_URL || 'https://nacparner-ai-backend.onrender.com').replace(/\/+$/, '');
  const apiKey = (process.env.ATHEN_API_KEY || '').trim();

  if (!apiKey) {
    return res.status(503).json({
      success: false,
      question: '',
      answer: 'ATHEN is temporarily unavailable (server API token is not configured in Vercel environment variables).',
      sources: [],
      related_questions: [],
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }

  const question = typeof body?.question === 'string' ? body.question.trim() : '';
  const sessionId = typeof body?.session_id === 'string' ? body.session_id.trim() : undefined;

  if (!question) {
    return res.status(400).json({
      success: false,
      question: '',
      answer: 'Please enter a question for ATHEN.',
      sources: [],
      related_questions: [],
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);

  try {
    const payload = sessionId ? { question, session_id: sessionId } : { question };
    const upstream = await fetch(`${baseUrl}/api/ask`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': apiKey,
      },
      body: JSON.stringify(payload),
    });
    clearTimeout(timeout);

    const data = await upstream.json().catch(() => null);
    if (!data || typeof data !== 'object') {
      return res.status(502).json({
        success: false,
        question,
        answer: 'ATHEN is temporarily unavailable. Please try again in a moment.',
        sources: [],
        related_questions: [],
      });
    }

    return res.status(upstream.status).json({
      success: Boolean(data.success),
      question: data.question || question,
      answer: data.answer || 'ATHEN is temporarily unavailable. Please try again in a moment.',
      sources: Array.isArray(data.sources) ? data.sources : [],
      related_questions: Array.isArray(data.related_questions) ? data.related_questions : [],
    });
  } catch (err) {
    clearTimeout(timeout);
    return res.status(503).json({
      success: false,
      question,
      answer: 'ATHEN is waking up or temporarily unavailable. Please try again in a moment.',
      sources: [],
      related_questions: [],
    });
  }
}
