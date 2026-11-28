# NACSCP Digital Campus + ATHEN AI Assistant

Modern, responsive, data-driven digital campus website for **Ahmednagar Jilha Maratha Vidya Prasarak Samaj's New Arts, Commerce and Science College, Parner**, integrated with **ATHEN** (*Academic Technology & Help Engine*).

- **Official College Website:** https://newartscollegeparner.edu.in/
- **ATHEN AI Backend (deployed separately):** https://nacparner-ai-backend.onrender.com/
- **Developer:** Rushikesh Narawade

---

## Project Structure

```text
nacscp-digital-campus/
├── index.html                  # Semantic HTML shell, top header, ticker, sticky navbar, footer
├── vercel.json                 # Vercel headers & clean URL config
├── sitemap.xml                 # SEO sitemap
├── robots.txt                  # Crawler directives
├── api/
│   ├── athen-health.js         # Vercel serverless proxy -> GET /api/health
│   └── athen-ask.js            # Vercel serverless proxy -> POST /api/ask (adds X-API-Key privately)
├── css/
│   └── design-system.css       # Preserved orange/teal/navy design system + ATHEN widget UI
├── js/
│   ├── app.js                  # Hash router (#/route), SEO updates, ticker, bootstrap
│   ├── dataStore.js            # Cached JSON data loader
│   ├── uiComponents.js         # Reusable UI cards, heroes, breadcrumbs, tables, accordions
│   ├── searchEngine.js         # Independent sitewide discovery search
│   ├── athenConfig.js          # ATHEN endpoints, timeouts, welcome & suggested prompts
│   ├── athenApi.js             # checkAthenHealth(), askAthen(), normaliseAthenResponse()
│   ├── athenWidget.js          # Global floating ATHEN chatbot
│   └── views/                  # Modular view renderers (Home, About, Admin/Staff, IQAC, Academics, 19 Depts, Exam, Students, Fees, Placement, Extension, Notices, Alumni, Contact, Search)
├── data/                       # Central JSON content (college, leadership, staff, departments, courses, fees, notices, events, academic-calendar, documents, faq, contact)
├── images/                     # Official college logos, leadership portraits & campus photos
└── scripts/
    └── verify_site.py          # Automated QA check for JSON, links, routes, images & secrets
```

---

## Local Development

1. Run a local static server from the project root:
   ```bash
   python -m http.server 8080
   ```
   Open `http://127.0.0.1:8080/` in your browser.
2. To test the `/api/athen-*` serverless proxy functions locally, run with Vercel CLI (`vercel dev`) after setting `ATHEN_API_BASE_URL` and `ATHEN_API_KEY` in `.env.local` (see `.env.example`).

## Verification & Quality Check

```bash
python scripts/verify_site.py
```

## Documentation Index

- [WEBSITE_AUDIT.md](WEBSITE_AUDIT.md) — Audit of the original prototype and resolved issues
- [COLLEGE_CONTENT_RESEARCH.md](COLLEGE_CONTENT_RESEARCH.md) — Research summary from `newartscollegeparner.edu.in`
- [PAGE_IMPLEMENTATION_TRACKER.md](PAGE_IMPLEMENTATION_TRACKER.md) — Complete page & department inventory
- [CONTENT_VERIFICATION.md](CONTENT_VERIFICATION.md) — Flagged conflicts and items requiring office confirmation
- [MAINTENANCE_GUIDE.md](MAINTENANCE_GUIDE.md) — How to update leadership, staff, notices, fees & departments via JSON
- [ATHEN_API_INTEGRATION.md](ATHEN_API_INTEGRATION.md) — Backend contract, proxy security & Render cold-start handling
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) — Step-by-step Vercel deployment & environment variable guide
