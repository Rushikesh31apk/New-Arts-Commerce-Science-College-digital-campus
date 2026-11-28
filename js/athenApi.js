import { ATHEN_CONFIG } from './athenConfig.js';

/**
 * Normalise raw backend responses into a consistent structure for the UI.
 */
export function normaliseAthenResponse(response, fallbackQuestion = '') {
  if (!response || typeof response !== 'object') {
    return {
      success: false,
      question: fallbackQuestion,
      answer: 'ATHEN is temporarily unavailable. Please try again in a moment.',
      sources: [],
      relatedQuestions: [],
    };
  }

  const rawSources = Array.isArray(response.sources) ? response.sources : [];
  const sources = rawSources
    .filter((item) => item && typeof item.url === 'string' && item.url.startsWith('http'))
    .map((item) => ({
      title: String(item.title || 'College Reference').trim(),
      url: String(item.url).trim(),
    }));

  const rawRelated = Array.isArray(response.related_questions)
    ? response.related_questions
    : Array.isArray(response.relatedQuestions)
      ? response.relatedQuestions
      : [];

  return {
    success: Boolean(response.success),
    question: String(response.question || fallbackQuestion),
    answer: String(
      response.answer || 'ATHEN is temporarily unavailable. Please try again in a moment.'
    ),
    sources,
    relatedQuestions: rawRelated.map((q) => String(q).trim()).filter(Boolean),
  };
}

/**
 * Check ATHEN backend health via secure same-origin proxy.
 * Handles Render cold-starts gracefully without throwing uncaught rejections.
 */
export async function checkAthenHealth() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ATHEN_CONFIG.timeouts.healthMs);

  try {
    const res = await fetch(ATHEN_CONFIG.endpoints.health, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);

    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success && data.proxy_key_configured !== false) {
      return {
        status: 'online',
        label: 'Online',
        database: data.database || 'connected',
        aiConfigured: Boolean(data.ai_configured),
      };
    }

    if (res.ok && data.success && data.proxy_key_configured === false) {
      return {
        status: 'unavailable',
        label: 'Unavailable (Token Missing)',
        database: data.database || 'connected',
        aiConfigured: Boolean(data.ai_configured),
      };
    }

    return {
      status: data.status === 'waking_up' ? 'connecting' : 'unavailable',
      label: data.status === 'waking_up' ? 'Connecting...' : 'Unavailable',
      database: data.database || 'unknown',
      aiConfigured: false,
    };
  } catch (err) {
    clearTimeout(timer);
    return {
      status: err?.name === 'AbortError' ? 'connecting' : 'unavailable',
      label: err?.name === 'AbortError' ? 'Waking Up Server...' : 'Unavailable',
      database: 'unknown',
      aiConfigured: false,
    };
  }
}

/**
 * Submit a student/visitor question to ATHEN through the server-side proxy.
 */
export async function askAthen(question, sessionId) {
  const cleanQuestion = String(question || '').trim();
  if (!cleanQuestion) {
    return {
      success: false,
      question: '',
      answer: 'Please enter a question before sending.',
      sources: [],
      relatedQuestions: [],
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ATHEN_CONFIG.timeouts.askMs);

  try {
    const res = await fetch(ATHEN_CONFIG.endpoints.ask, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: cleanQuestion,
        session_id: sessionId,
      }),
    });
    clearTimeout(timer);

    const raw = await res.json().catch(() => null);
    if (!res.ok || !raw) {
      return normaliseAthenResponse(raw, cleanQuestion);
    }
    return normaliseAthenResponse(raw, cleanQuestion);
  } catch {
    clearTimeout(timer);
    return {
      success: false,
      question: cleanQuestion,
      answer: 'ATHEN is temporarily unavailable. Please try again in a moment.',
      sources: [],
      relatedQuestions: [],
    };
  }
}
