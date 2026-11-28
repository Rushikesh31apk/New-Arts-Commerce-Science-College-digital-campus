# Maintenance Guide — NACSCP Digital Campus

All college content is stored separately from UI code in `data/*.json`. You can update staff, leadership, fees, notices, departments, courses, and documents **without modifying HTML or layout code**.

---

## 1. Updating Leadership (Principal / Vice-Principal)
Edit `data/leadership.json`:
- Update `principal` or `vicePrincipal` fields (`name`, `qualification`, `designation`, `message`, `photo`, `sourceUrl`, `verificationNote`).
- Replace portrait images inside `images/` if needed.

## 2. Adding or Updating Staff Members
Edit `data/staff.json`:
- Add an entry under `"teaching"` or `"administrative"` with:
  `name`, `designation`, `department`, `published_joining_date`, `published_qualification`, `source`, `verification_status`.
- Department pages automatically filter faculty from `data/staff.json` by matching `department`!

## 3. Publishing a New Notice or Removing an Expired Notice
Edit `data/notices.json`:
- Add an object to `"notices"` with `id`, `title`, `date`, `academicYear`, `category`, `description`, `documentUrl`, `isNew` (`true`/`false`), `isHistorical` (`false`), and `sourceUrl`.
- Notices with `isNew: true` and `isHistorical: false` automatically populate the homepage announcement ticker and latest notices card.

## 4. Updating 2026-27 Fees
Edit `data/fees.json`:
- Update amounts in `"ug"` or `"pg"`, or update `"ug_source"` / `"pg_source"` URLs when a new PDF chart is published.

## 5. Adding a New Department
Edit `data/departments.json`:
- Add a new department object under `"departments"` with a unique `slug` (e.g., `"biotechnology"`), `faculty` (`"Science"`), `name`, `tagline`, `established`, `overview`, `vision`, `mission`, `programmes`, `activities`, `research`, `achievements`, `infrastructure`, `downloads`, and `sourceUrl`.
- The site automatically generates a route `#/department/<slug>`, adds it to the Departments hub, and makes it searchable!

## 6. Updating Contact Details, RTI, Tenders, or Documents
- Edit `data/contact.json` for phone, fax, email, address, or admission portal links.
- Edit `data/documents.json` to add new PDFs, timetables, AQAR/SSR reports, or syllabi.

## 7. Changing the ATHEN Backend URL or Token
- **Backend URL / Timeout:** Set `ATHEN_API_BASE_URL` in Vercel Environment Variables (and optional fallback in `js/athenConfig.js` if not using proxy mode).
- **Secret API Token:** Set `ATHEN_API_KEY` privately in **Vercel Project Settings → Environment Variables** (used by `api/athen-ask.js`). Never put `ATHEN_API_KEY` inside browser JavaScript files.
