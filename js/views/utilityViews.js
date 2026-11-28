import { runSiteSearch } from '../searchEngine.js';
import {
  escapeHtml,
  renderDocumentList,
  renderDownloadButton,
  renderFAQAccordion,
  renderInformationCard,
  renderNoticeCard,
  renderPageHero,
  renderSectionHeading,
} from '../uiComponents.js';

export function renderNoticesView(data) {
  const { notices, events, documents } = data;
  return `
    ${renderPageHero({
      tag: 'Updates & Downloads',
      title: 'Notices, Campus Events & Official Documents',
      subtitle: 'Active academic announcements, annual institutional programmes, and verified PDFs.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Notices & Downloads' }],
    })}
    <section class="section">
      <div class="container">
        <div class="row g-5">
          <div class="col-lg-7">
            ${renderSectionHeading('Announcements', 'College', 'Notices')}
            ${(notices.notices || []).map(renderNoticeCard).join('')}
          </div>
          <div class="col-lg-5">
            ${renderSectionHeading('Campus Life', 'Annual', 'Events')}
            ${(events.events || [])
              .map(
                (ev) => `
              <div class="clean-card mb-3 p-3">
                <span class="badge bg-orange-subtle text-orange fw-bold mb-1">${escapeHtml(ev.department)}</span>
                <h6 class="fw-bold mb-1">${escapeHtml(ev.title)}</h6>
                <div class="small text-muted mb-2">${escapeHtml(ev.date)} · ${escapeHtml(ev.venue)}</div>
                <p class="small text-secondary mb-0">${escapeHtml(ev.description)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="mt-5">
          ${renderSectionHeading('Repository', 'Official Documents &', 'Portals')}
          ${renderDocumentList(documents.documents || [])}
        </div>
      </div>
    </section>
  `;
}

export function renderAlumniView(data) {
  const { contact } = data;
  return `
    ${renderPageHero({
      tag: 'Alumni',
      title: 'Maji Vidhyarthi Sangh (Alumni Association)',
      subtitle: 'Connecting former students with New Arts, Commerce and Science College, Parner.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Alumni' }],
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-5">
            ${renderInformationCard({
              icon: 'fa-user-friends',
              title: 'Alumni Association Objectives',
              body: `
                <ul class="mb-0 ps-3">
                  <li class="mb-2">Foster lifelong engagement between alumni and the college.</li>
                  <li class="mb-2">Support student career guidance, employment awareness, and mentoring.</li>
                  <li class="mb-2">Encourage academic, cultural, and environmental initiatives.</li>
                  <li>Support needy students and institutional development.</li>
                </ul>
              `,
            })}
          </div>
          <div class="col-lg-7">
            <div class="clean-card">
              <h4 class="fw-bold mb-2">Alumni Registration Form</h4>
              <p class="small text-secondary mb-3">Submit your details to open your email client addressed to the official college email (${escapeHtml(contact.email)}).</p>
              <form id="alumniRegistrationForm">
                <div class="row g-3">
                  <div class="col-md-6">
                    <label for="alumniName" class="form-label small fw-bold">Full Name *</label>
                    <input type="text" class="form-control" id="alumniName" name="fullName" required>
                  </div>
                  <div class="col-md-6">
                    <label for="alumniPhone" class="form-label small fw-bold">Mobile Number *</label>
                    <input type="tel" class="form-control" id="alumniPhone" name="mobile" pattern="[0-9]{10}" required>
                  </div>
                  <div class="col-md-6">
                    <label for="alumniEmail" class="form-label small fw-bold">Email</label>
                    <input type="email" class="form-control" id="alumniEmail" name="email">
                  </div>
                  <div class="col-md-6">
                    <label for="alumniDegree" class="form-label small fw-bold">Degree Obtained *</label>
                    <select class="form-select" id="alumniDegree" name="degree" required>
                      <option value="">Select Degree</option>
                      <option value="B.A.">B.A.</option>
                      <option value="B.Com.">B.Com.</option>
                      <option value="B.Sc.">B.Sc.</option>
                      <option value="B.Sc. Computer Science">B.Sc. Computer Science</option>
                      <option value="B.B.A. (CA)">B.B.A. (CA)</option>
                      <option value="B.Voc.">B.Voc.</option>
                      <option value="M.A.">M.A.</option>
                      <option value="M.Com.">M.Com.</option>
                      <option value="M.Sc.">M.Sc.</option>
                      <option value="Ph.D.">Ph.D.</option>
                    </select>
                  </div>
                  <div class="col-md-6">
                    <label for="alumniYear" class="form-label small fw-bold">Passing Year</label>
                    <input type="text" class="form-control" id="alumniYear" name="passingYear" placeholder="e.g. 2022">
                  </div>
                  <div class="col-md-6">
                    <label for="alumniOrg" class="form-label small fw-bold">Current Organization / Role</label>
                    <input type="text" class="form-control" id="alumniOrg" name="organization">
                  </div>
                </div>
                <button type="submit" class="btn btn-primary-orange rounded-pill px-4 mt-4 fw-bold">Submit Registration</button>
                <div id="alumniFormStatus" class="small text-success mt-2" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function bindAlumniFormEvents(contactEmail) {
  const form = document.getElementById('alumniRegistrationForm');
  const status = document.getElementById('alumniFormStatus');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const lines = ['Alumni Registration — NACSCP Parner', ''];
    for (const [k, v] of fd.entries()) {
      lines.push(`${k}: ${v}`);
    }
    const mailto = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent('Alumni Registration - NACSCP Parner')}&body=${encodeURIComponent(lines.join('\n'))}`;
    if (status) {
      status.textContent = `Prepared registration email for ${contactEmail}.`;
    }
    window.location.href = mailto;
  });
}

export function renderContactView(data) {
  const { contact, faq } = data;
  return `
    ${renderPageHero({
      tag: 'Contact & Statutory',
      title: 'Contact Us, RTI, Tenders & FAQ',
      subtitle: 'Official campus contact channels, Right to Information (RTI), tenders, and frequently asked questions.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Contact & FAQ' }],
      sourceUrl: contact.officialWebsite,
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4 mb-5">
          <div class="col-md-6 col-lg-4">
            ${renderInformationCard({
              icon: 'fa-map-marker-alt',
              title: 'College Address & Office Contact',
              body: `
                <p class="mb-2"><strong>Address:</strong> ${escapeHtml(contact.address)}</p>
                <p class="mb-2"><strong>Phone:</strong> <a href="tel:02488221537">${escapeHtml(contact.phone)}</a></p>
                <p class="mb-2"><strong>Fax:</strong> ${escapeHtml(contact.fax)}</p>
                <p class="mb-2"><strong>Email:</strong> <a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a></p>
                <p class="mb-0"><strong>Admissions Portal Support:</strong> ${escapeHtml(contact.admissionsTechnicalContact.name)} (${contact.admissionsTechnicalContact.phones.map(escapeHtml).join(', ')})</p>
              `,
            })}
          </div>
          <div class="col-md-6 col-lg-4">
            ${renderInformationCard({
              icon: 'fa-file-contract',
              title: 'Right to Information (RTI)',
              body: `<p>${escapeHtml(contact.rti.description)}</p><p class="mb-0 text-muted">${escapeHtml(contact.rti.note)}</p>`,
              footer: renderDownloadButton(contact.rti.sourceUrl, 'Official RTI Page', 'btn-sm btn-outline-orange'),
            })}
          </div>
          <div class="col-md-12 col-lg-4">
            ${renderInformationCard({
              icon: 'fa-gavel',
              title: 'Tenders & Official Portal',
              body: `<p>${escapeHtml(contact.tenders.description)}</p><p class="mb-0 text-muted">Visit the official website for active procurement tenders and statutory notices.</p>`,
              footer: renderDownloadButton(contact.tenders.sourceUrl, 'Official Website', 'btn-sm btn-outline-orange'),
            })}
          </div>
        </div>

        ${renderSectionHeading('Help Desk', 'Frequently Asked', 'Questions')}
        ${renderFAQAccordion(faq.faqs || [])}
      </div>
    </section>
  `;
}

export function renderSearchView(initialQuery = '') {
  return `
    ${renderPageHero({
      tag: 'Website Discovery',
      title: 'Search NACSCP Digital Campus',
      subtitle: 'Search across college pages, 19 departments, staff directory, courses, notices, and official documents.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Search' }],
    })}
    <section class="section">
      <div class="container">
        <div class="clean-card mb-4">
          <form id="siteSearchForm" class="row g-2 align-items-center">
            <div class="col-md-9">
              <label for="siteSearchInput" class="visually-hidden">Search website</label>
              <input type="search" id="siteSearchInput" class="form-control form-control-lg" value="${escapeHtml(initialQuery)}" placeholder="Search e.g. Computer Science, NAAC, Scholarship, Fees, Thopate...">
            </div>
            <div class="col-md-3 d-grid">
              <button type="submit" class="btn btn-lg btn-primary-orange fw-bold rounded-pill">
                <i class="fas fa-search me-1"></i> Search
              </button>
            </div>
          </form>
          <div class="mt-2 small text-muted">
            Tip: Looking for conversational Q&amp;A? <button type="button" class="btn btn-link p-0 small fw-bold text-orange" onclick="window.openAthenAssistant && window.openAthenAssistant()">Ask ATHEN AI Assistant</button>.
          </div>
        </div>

        <div id="siteSearchResults" aria-live="polite"></div>
      </div>
    </section>
  `;
}

export async function bindSearchViewEvents(initialQuery = '') {
  const form = document.getElementById('siteSearchForm');
  const input = document.getElementById('siteSearchInput');
  const container = document.getElementById('siteSearchResults');
  if (!form || !input || !container) return;

  async function execute(q) {
    const trimmed = q.trim();
    if (!trimmed) {
      container.innerHTML = `<div class="clean-card text-center text-muted">Enter a keyword above to search college pages, departments, staff, courses, notices, and documents.</div>`;
      return;
    }
    const results = await runSiteSearch(trimmed);
    if (!results.length) {
      container.innerHTML = `<div class="clean-card text-center"><p class="mb-2">No direct website matches found for "<strong>${escapeHtml(trimmed)}</strong>".</p><button type="button" class="btn btn-sm btn-primary-orange rounded-pill px-3" onclick="window.openAthenAssistant && window.openAthenAssistant('${escapeHtml(trimmed).replace(/'/g, '')}')">Ask ATHEN AI instead</button></div>`;
      return;
    }
    container.innerHTML = `
      <p class="small text-muted mb-3">Found <strong>${results.length}</strong> result(s) for "${escapeHtml(trimmed)}"</p>
      <div class="row g-3">
        ${results
          .map(
            (r) => `
          <div class="col-md-6">
            <div class="clean-card h-100 p-3">
              <span class="badge bg-orange-subtle text-orange fw-bold mb-1">${escapeHtml(r.category)}</span>
              <h6 class="fw-bold mb-1">${escapeHtml(r.title)}</h6>
              <p class="small text-secondary mb-2">${escapeHtml(r.summary)}</p>
              ${
                r.externalUrl
                  ? renderDownloadButton(r.externalUrl, 'Open Document', 'btn-sm btn-outline-orange')
                  : `<a href="${escapeHtml(r.route)}" class="small fw-bold text-orange text-decoration-none">Open Page →</a>`
              }
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    execute(input.value);
  });

  if (initialQuery) {
    await execute(initialQuery);
  } else {
    await execute('');
  }
}

export function renderSitemapView(data) {
  const depts = data.departments.departments || [];
  return `
    ${renderPageHero({
      tag: 'Navigation',
      title: 'Website Sitemap',
      subtitle: 'Complete index of pages and departments in NACSCP Digital Campus.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Sitemap' }],
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4">
          <div class="col-md-6">
            <div class="clean-card h-100">
              <h5 class="fw-bold mb-3">Main Sections</h5>
              <ul class="small lh-lg mb-0">
                <li><a href="#/home">Home</a></li>
                <li><a href="#/about-institution">About Institution (AJMVPS)</a></li>
                <li><a href="#/about-college">About College</a></li>
                <li><a href="#/vision-mission">Vision, Mission &amp; Objectives</a></li>
                <li><a href="#/perspective-plan">Perspective Plan</a></li>
                <li><a href="#/organogram">Organogram</a></li>
                <li><a href="#/rusa">RUSA</a></li>
                <li><a href="#/infrastructure">Infrastructure</a></li>
                <li><a href="#/gallery">Gallery</a></li>
                <li><a href="#/administration">Administration &amp; Leadership</a></li>
                <li><a href="#/staff">Staff Directory</a></li>
                <li><a href="#/iqac">IQAC &amp; NAAC</a></li>
                <li><a href="#/academics">Academics &amp; Research</a></li>
                <li><a href="#/examination">Examination Cell</a></li>
                <li><a href="#/students">Students Corner &amp; Admissions 2026-27</a></li>
                <li><a href="#/fees">2026-27 Fee Charts</a></li>
                <li><a href="#/placement">Placement Cell</a></li>
                <li><a href="#/extension">Extension &amp; Support</a></li>
                <li><a href="#/notices">Notices, Events &amp; Documents</a></li>
                <li><a href="#/alumni">Alumni Association</a></li>
                <li><a href="#/contact">Contact Us, RTI, Tenders &amp; FAQ</a></li>
                <li><a href="#/search">Site Search</a></li>
              </ul>
            </div>
          </div>
          <div class="col-md-6">
            <div class="clean-card h-100">
              <h5 class="fw-bold mb-3">All 19 Departments</h5>
              <ul class="small lh-lg mb-0">
                ${depts.map((d) => `<li><a href="#/department/${escapeHtml(d.slug)}">${escapeHtml(d.name)} (${escapeHtml(d.faculty)})</a></li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderPolicyView(type) {
  const isPrivacy = type === 'privacy';
  return `
    ${renderPageHero({
      tag: 'Compliance',
      title: isPrivacy ? 'Privacy Policy' : 'Accessibility Statement',
      subtitle: isPrivacy
        ? 'How NACSCP Digital Campus and ATHEN handle visitor interactions.'
        : 'Our commitment to an accessible digital campus experience.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: isPrivacy ? 'Privacy Policy' : 'Accessibility Statement' }],
    })}
    <section class="section">
      <div class="container">
        <div class="clean-card">
          ${
            isPrivacy
              ? `<p class="text-secondary">This website serves public institutional information for New Arts, Commerce and Science College, Parner. Questions submitted to ATHEN are processed via the college's AI assistant backend solely to answer college-related queries; do not share sensitive personal passwords or financial details in chat.</p>`
              : `<p class="text-secondary">NACSCP Digital Campus is built with semantic HTML landmarks, keyboard navigation (Skip-to-Content, Escape to close ATHEN, Enter/Shift+Enter chat controls), visible focus rings, responsive layouts, and readable colour contrast.</p>`
          }
        </div>
      </div>
    </section>
  `;
}

export function renderNotFoundView(route) {
  return `
    ${renderPageHero({
      tag: '404',
      title: 'Page Not Found',
      subtitle: `The requested section "${route}" could not be found.`,
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Not Found' }],
    })}
    <section class="section">
      <div class="container text-center">
        <div class="clean-card mx-auto" style="max-width:560px;">
          <h4 class="fw-bold mb-2">Section Unavailable</h4>
          <p class="text-secondary small mb-4">Use the navigation menu, search the digital campus, or return to the homepage.</p>
          <div class="d-flex justify-content-center gap-2 flex-wrap">
            <a href="#/home" class="btn btn-primary-orange rounded-pill px-4">Return Home</a>
            <a href="#/search" class="btn btn-outline-orange rounded-pill px-4">Search Website</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
