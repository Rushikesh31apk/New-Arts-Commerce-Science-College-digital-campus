# Website Audit — NACSCP Digital Campus

**Audited Source:** `h:\Downloads\New-Art-Commerce-and-Science-College-Website-main` (and `https://nacscp.vercel.app/`)  
**Official Reference:** `https://newartscollegeparner.edu.in/`  
**Audit Date:** 28 November 2026

---

## 1. Existing Architecture & Assets Discovered

- **Stack:** Vanilla HTML5, CSS3, Bootstrap 5.3.2, Font Awesome 6.4.2, Google Fonts (`Playfair Display` & `DM Sans`), Vanilla JavaScript (`js/components.js`, `js/main.js`), and JSON starter data (`data/staff.json`, `data/fees.json`, `data/faq.json`).
- **Two Divergent Patterns in Source Repo:**
  1. `index.html` (2,089 lines) is a standalone homepage with a refined **Orange (`#e85d04`) + Teal (`#0d7377`) + Deep Teal Top Header (`#0a3440`–`#135867`) + Dark Navy Nav (`#1a1a2e`)** design system (`Playfair Display` + `DM Sans`), **Highlights radial petal diagram**, **Leadership Desk cards**, **Programmes grid**, **Notices**, and **Footer**. However, every dropdown and CTA link is `href="#"` (non-functional).
  2. `includes/*.html`, `pages/*.html`, `css/main.css`, and `js/components.js` implement an older Bootstrap gradient prototype using an incompatible loader (`topbar.html`, `navbar.html`, `pages/*.html`) that `index.html` does not even load.
- **Unused / Leftover Files in Source Repo:** `y.py` (N-Queens Python homework script), `s.c` (empty 0-byte file).

---

## 2. Critical Bugs, Broken Assets & Content Issues Identified

| Area | Issue Found in Existing Prototype | Resolution in Upgraded Site |
|---|---|---|
| **Broken Images** | `includes/topbar.html` & `pages/gallery.html` reference `images/logo.jpg` (missing); `pages/organogram.html` references `images/organogram.jpg` (missing); `index.html` hero uses external Unsplash stock URL. | Replace missing image paths with verified local assets (`images/homelogo.png`, `images/Logos.png`, `images/Savitribai_Phule_Pune_University_Logo.png`, `images/1.jpg`, `images/admin.jpg`, `images/lab.jpg`) and add SVG/structured organogram diagram. |
| **Broken Navigation** | All dropdown items and footer links in `index.html` point to `href="#"`; `pages/` has only 18 partial HTML fragments with no URL/hash persistence on page refresh. | Build full hash-routed multi-view SPA (`#/route`) preserving `index.html`'s design system, enabling deep links, refresh persistence, browser back/forward, and 404 handling. |
| **Fake / Unverified Statistics** | `pages/placement.html` lists unverified stats (`50+ companies`, `500+ placed`, `6.5 LPA`, `TCS/Infosys/Wipro/Cognizant`, `2024-25: 485 placed`). | Remove fabricated figures; present verified Career Guidance & Placement Cell info plus CS Department's **historical** 2017–22 placement note with verification notice. |
| **NAAC Cycle Error** | `index.html` and `pages/about-college.html` repeatedly label A++ (3.54 CGPA) as **Cycle 3**. | Correct to **Cycle 4** (visit 27–28 April 2023, valid 11 April 2023 – 10 April 2028); Cycle 3 was Grade A (3.07 CGPA). |
| **Outdated Dates & Placeholders** | `index.html` shows `Admissions 2025-26`, `Phone: +91-2488-XXXXXX`, `nacscp@gmail.com`, `www.nacscp.edu.in`, and `pages/administration.html` has `- Dr. [Principal Name]`. Footer links developer credit to `example.com`. | Update to official details (`02488-221537`, Fax `02488-221535`, `nascpar@rediffmail.com`, `https://newartscollegeparner.edu.in/`, Admissions 2026-27 portal `https://nacparner.vriddhionline.com/`). |
| **Programme Discrepancies** | `index.html` hero lists `Sociology`, `Microbiology`, and `M.Sc (CA)`, which do not appear on `newartscollegeparner.edu.in/academics/programmes/`. Meanwhile, `PG-Fee-Chart-2026-27` includes `M.A. Economics` and `MCA`. | Align programmes strictly with official Academic Programmes page and explicitly flag `M.A. Economics` / `MCA` fee-chart discrepancy for verification. |
| **Vice-Principal Conflict** | `index.html` lists `Prof. (Dr.) T. S. Thopate`; `data/staff.json` lists `Dr. Dilip Raosaheb Thube` as Vice-Principal. | Display official Leadership Desk info alongside a transparent verification note referencing both official sources. |
| **No Search / No ATHEN AI** | Existing site has no sitewide search and no AI assistant integration. | Implement independent client-side discovery search (`SearchComponent`) AND global floating **ATHEN** AI assistant wired via secure Vercel serverless proxy to `https://nacparner-ai-backend.onrender.com/`. |
