import { ATHEN_CONFIG } from './athenConfig.js';
import { askAthen, checkAthenHealth } from './athenApi.js';
import { escapeHtml } from './uiComponents.js';

const STORAGE_KEYS = {
  sessionId: 'nacscp_athen_session_id',
  messages: 'nacscp_athen_messages',
};

/**
 * Polished institutional crest / AI shield emblem for ATHEN (no cartoon robot).
 */
/**
 * Safely render ATHEN's light markdown: **bold** and _italic_.
 * Text is HTML-escaped FIRST, so nothing from the model can inject markup.
 */
function formatAthenText(text) {
  return escapeHtml(text)
    .replace(/^\s*\*\s+/gm, '• ')                                    // "* item" -> bullet
    .replace(/\*\*([^\n]+?)\*\*/g, '<strong>$1</strong>')            // **bold**
    .replace(/\*([^*\n]+?)\*/g, '<strong>$1</strong>')               // *bold*
    .replace(/\*/g, '')                                              // remove stray *
    .replace(/(^|[\s(])_([^_\n]+?)_(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>'); // _italic_
}

function athenEmblemSvg(size = 28) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="16" stroke="#fb923c" stroke-width="2" fill="rgba(255,255,255,0.08)"/>
      <path d="M18 7L27 12V20C27 25 23 28.5 18 30C13 28.5 9 25 9 20V12L18 7Z" stroke="#ffffff" stroke-width="1.8" fill="rgba(232,93,4,0.28)"/>
      <path d="M14 22L18 12.5L22 22M15.4 19.2H20.6" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

function getOrCreateSessionId() {
  let sid = sessionStorage.getItem(STORAGE_KEYS.sessionId);
  if (!sid) {
    sid = `nacscp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(STORAGE_KEYS.sessionId, sid);
  }
  return sid;
}

function loadSavedMessages() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.messages);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveMessages(messages) {
  try {
    sessionStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages.slice(-30)));
  } catch {
    // ignore quota errors
  }
}

export function initAthenWidget() {
  if (document.getElementById('athen-widget-root')) return;

  const root = document.createElement('div');
  root.id = 'athen-widget-root';
  root.innerHTML = `
    <div class="athen-launcher-wrap">
      <span class="athen-tooltip" id="athenTooltip">Ask ATHEN</span>
      <button type="button" class="athen-launcher" id="athenLauncherBtn" aria-label="Open ATHEN AI Assistant" aria-expanded="false" aria-controls="athenPanel">
        ${athenEmblemSvg(32)}
      </button>
    </div>

    <section class="athen-panel" id="athenPanel" role="dialog" aria-label="ATHEN AI Assistant" aria-hidden="true">
      <header class="athen-header">
        <div class="d-flex align-items-center gap-2 min-w-0">
          ${athenEmblemSvg(30)}
          <div class="min-w-0">
            <div class="fw-bold lh-sm" style="font-size:15px;">${escapeHtml(ATHEN_CONFIG.assistantName)}</div>
            <div class="opacity-75 text-truncate" style="font-size:11px;">${escapeHtml(ATHEN_CONFIG.assistantFullForm)}</div>
          </div>
        </div>
        <div class="d-flex align-items-center gap-1">
          <span class="athen-status-pill" id="athenStatusPill" title="Backend connection status">
            <span class="athen-status-dot connecting" id="athenStatusDot"></span>
            <span id="athenStatusLabel">Checking...</span>
          </span>
          <button type="button" class="btn btn-sm text-white p-1" id="athenClearBtn" title="Clear conversation" aria-label="Clear conversation">
            <i class="fas fa-trash-alt"></i>
          </button>
          <button type="button" class="btn btn-sm text-white p-1" id="athenMinBtn" title="Minimize" aria-label="Minimize ATHEN">
            <i class="fas fa-minus"></i>
          </button>
          <button type="button" class="btn btn-sm text-white p-1" id="athenCloseBtn" title="Close" aria-label="Close ATHEN">
            <i class="fas fa-times"></i>
          </button>
        </div>
      </header>

      <div class="athen-messages" id="athenMessages" aria-live="polite"></div>

      <div class="athen-input-bar">
        <form id="athenForm" class="d-flex align-items-end gap-2">
          <label for="athenInput" class="visually-hidden">Ask ATHEN a question</label>
          <textarea id="athenInput" class="form-control form-control-sm" rows="1" maxlength="1000" placeholder="Ask about courses, fees, staff, admissions..." style="resize:none;"></textarea>
          <button type="submit" class="btn btn-sm btn-primary-orange px-3 py-2 rounded-pill fw-bold" id="athenSendBtn" aria-label="Send message">
            <i class="fas fa-paper-plane"></i>
          </button>
        </form>
        <div class="d-flex justify-content-between align-items-center mt-1 px-1" style="font-size:10.5px;color:#64748b;">
          <span>${escapeHtml(ATHEN_CONFIG.tagline)}</span>
          <span>Enter to send · Shift+Enter newline</span>
        </div>
      </div>
    </section>
  `;
  document.body.appendChild(root);

  const launcherBtn = document.getElementById('athenLauncherBtn');
  const panel = document.getElementById('athenPanel');
  const closeBtn = document.getElementById('athenCloseBtn');
  const minBtn = document.getElementById('athenMinBtn');
  const clearBtn = document.getElementById('athenClearBtn');
  const statusDot = document.getElementById('athenStatusDot');
  const statusLabel = document.getElementById('athenStatusLabel');
  const messagesEl = document.getElementById('athenMessages');
  const form = document.getElementById('athenForm');
  const input = document.getElementById('athenInput');
  const sendBtn = document.getElementById('athenSendBtn');

  let messages = loadSavedMessages();
  let isOpen = false;
  let isSending = false;
  let healthChecked = false;
  let lastFailedQuestion = '';

  function setStatus(state, label) {
    statusDot.className = `athen-status-dot ${state}`;
    statusLabel.textContent = label;
  }

  async function refreshHealth() {
    setStatus('connecting', 'Connecting...');
    const health = await checkAthenHealth();
    setStatus(health.status, health.label);
    healthChecked = true;
  }

  function renderMessages() {
    const parts = [];

    // Welcome + suggested prompts
    parts.push(`
      <div class="athen-bubble assistant">
        <div class="fw-bold text-teal mb-1" style="font-size:12px;">ATHEN · Academic Technology &amp; Help Engine</div>
        <div>${escapeHtml(ATHEN_CONFIG.welcomeMessage)}</div>
      </div>
    `);

    if (messages.length === 0) {
      parts.push(`
        <div class="d-flex flex-wrap gap-2">
          ${ATHEN_CONFIG.suggestedQuestions
            .map((q) => `<button type="button" class="athen-chip" data-athen-q="${escapeHtml(q)}">${escapeHtml(q)}</button>`)
            .join('')}
        </div>
      `);
    }

    for (const msg of messages) {
      if (msg.role === 'user') {
        parts.push(`<div class="athen-bubble user">${escapeHtml(msg.text)}</div>`);
      } else if (msg.role === 'error') {
        parts.push(`
          <div class="athen-bubble error">
            <div>${escapeHtml(msg.text)}</div>
            ${
              msg.retryQuestion
                ? `<button type="button" class="btn btn-sm btn-outline-danger rounded-pill mt-2" data-athen-retry="${escapeHtml(msg.retryQuestion)}"><i class="fas fa-redo me-1"></i>Retry</button>`
                : ''
            }
          </div>
        `);
      } else {
        const sourcesHtml =
          msg.sources && msg.sources.length
            ? `<div class="d-flex flex-wrap gap-1 mt-2 pt-2 border-top">${msg.sources
                .map(
                  (s) =>
                    `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="athen-source-link"><i class="fas fa-link"></i>${escapeHtml(s.title)}</a>`
                )
                .join('')}</div>`
            : '';

        const relatedHtml =
          msg.relatedQuestions && msg.relatedQuestions.length
            ? `<div class="d-flex flex-wrap gap-1 mt-2">${msg.relatedQuestions
                .map((rq) => `<button type="button" class="athen-chip" data-athen-q="${escapeHtml(rq)}">${escapeHtml(rq)}</button>`)
                .join('')}</div>`
            : '';

        parts.push(`
          <div class="athen-bubble assistant">
            <div style="white-space:pre-line;">${formatAthenText(msg.text)}</div>
            ${sourcesHtml}
            ${relatedHtml}
          </div>
        `);
      }
    }

    if (isSending) {
      parts.push(`
        <div class="athen-bubble assistant">
          <div class="d-flex align-items-center gap-2">
            <div class="athen-typing"><span></span><span></span><span></span></div>
            <span class="small text-muted">ATHEN is checking college records...</span>
          </div>
        </div>
      `);
    }

    messagesEl.innerHTML = parts.join('');
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function sendQuestion(rawText) {
    const question = String(rawText || '').trim();
    if (!question || isSending) return;

    isSending = true;
    input.value = '';
    input.disabled = true;
    sendBtn.disabled = true;
    messages.push({ role: 'user', text: question });
    saveMessages(messages);
    renderMessages();

    const sessionId = getOrCreateSessionId();
    const res = await askAthen(question, sessionId);

    isSending = false;
    input.disabled = false;
    sendBtn.disabled = false;

    if (res.success) {
      setStatus('online', 'Online');
      lastFailedQuestion = '';
      messages.push({
        role: 'assistant',
        text: res.answer,
        sources: res.sources,
        relatedQuestions: res.relatedQuestions,
      });
    } else {
      lastFailedQuestion = question;
      setStatus('unavailable', 'Unavailable');
      messages.push({
        role: 'error',
        text: res.answer || 'ATHEN is temporarily unavailable. Please try again in a moment.',
        retryQuestion: lastFailedQuestion,
      });
    }

    saveMessages(messages);
    renderMessages();
    input.focus();
  }

  function openPanel() {
    isOpen = true;
    panel.classList.add('open');
    panel.classList.remove('minimized');
    panel.setAttribute('aria-hidden', 'false');
    launcherBtn.setAttribute('aria-expanded', 'true');
    renderMessages();
    if (!healthChecked) {
      refreshHealth();
    }
    setTimeout(() => input.focus(), 60);
  }

  function closePanel() {
    isOpen = false;
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    launcherBtn.setAttribute('aria-expanded', 'false');
  }

  launcherBtn.addEventListener('click', () => {
    if (isOpen) {
      closePanel();
    } else {
      openPanel();
    }
  });

  closeBtn.addEventListener('click', closePanel);

  minBtn.addEventListener('click', () => {
    panel.classList.toggle('minimized');
  });

  clearBtn.addEventListener('click', () => {
    messages = [];
    sessionStorage.removeItem(STORAGE_KEYS.messages);
    renderMessages();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendQuestion(input.value);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendQuestion(input.value);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closePanel();
    }
  });

  messagesEl.addEventListener('click', (e) => {
    const qBtn = e.target.closest('[data-athen-q]');
    if (qBtn) {
      sendQuestion(qBtn.getAttribute('data-athen-q'));
      return;
    }
    const retryBtn = e.target.closest('[data-athen-retry]');
    if (retryBtn) {
      sendQuestion(retryBtn.getAttribute('data-athen-retry'));
    }
  });

  // Expose helper so page CTAs ("Ask ATHEN") can open the panel directly
  window.openAthenAssistant = function (prefillQuestion = '') {
    openPanel();
    if (prefillQuestion) {
      sendQuestion(prefillQuestion);
    }
  };
}
