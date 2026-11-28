# ATHEN AI Integration Documentation

**Assistant Name:** ATHEN (*Academic Technology & Help Engine*)  
**Tagline:** *Your Intelligent Campus Companion.*  
**Deployed Backend:** `https://nacparner-ai-backend.onrender.com/`

---

## 1. Live Backend Inspection Summary

Probing `https://nacparner-ai-backend.onrender.com/` verified the real contract:
- `GET /api/health` → `200 OK`:
  ```json
  { "ai_configured": true, "database": "connected", "status": "healthy", "success": true }
  ```
- `POST /api/ask` without `X-API-Key` → `401 Unauthorized`:
  ```json
  { "answer": "Unauthorized: missing or invalid API token.", "question": "", "related_questions": [], "sources": [], "success": false }
  ```

---

## 2. Secure Proxy Architecture (No Exposed Secrets)

Because `/api/ask` requires a private `X-API-Key` token (`API_AUTH_TOKEN`), **that token must never be placed in browser JavaScript**.

Instead, the website uses two same-origin Vercel Serverless Functions:
1. `api/athen-health.js` (`GET /api/athen-health`) → calls `GET ${ATHEN_API_BASE_URL}/api/health` and checks whether `ATHEN_API_KEY` is configured on Vercel.
2. `api/athen-ask.js` (`POST /api/athen-ask`) → injects `X-API-Key: process.env.ATHEN_API_KEY` server-side and forwards `{ question, session_id }` to `POST ${ATHEN_API_BASE_URL}/api/ask`.

---

## 3. Frontend Service (`js/athenApi.js`)

All ATHEN network calls live in one module (`js/athenApi.js`):
- `checkAthenHealth()` — returns `{ status: 'online' | 'connecting' | 'unavailable', label, database, aiConfigured }`
- `askAthen(question, sessionId)` — validates non-empty input, sends POST to `/api/athen-ask` with a 48s timeout (for Render free-tier cold starts), and normalises the response.
- `normaliseAthenResponse(response, fallbackQuestion)` — guarantees `{ success, question, answer, sources, relatedQuestions }`.

---

## 4. Cold Starts & Error Handling

- On first open, ATHEN calls `checkAthenHealth()` once and displays **Online**, **Connecting...**, or **Unavailable**.
- If the Render free-tier backend is asleep or unreachable, ATHEN displays:
  *"ATHEN is temporarily unavailable. Please try again in a moment."* along with a **Retry** button.
- Conversation history is kept in `sessionStorage` (`nacscp_athen_session_id` and `nacscp_athen_messages`) across page navigation and cleared on **Clear conversation**.
