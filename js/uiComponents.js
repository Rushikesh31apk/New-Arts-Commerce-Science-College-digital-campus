/**
 * Reusable UI component builders sharing the NACSCP Digital Campus design system.
 */

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderBreadcrumbs(items) {
  const list = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      if (isLast) {
        return `<li class="breadcrumb-item active" aria-current="page">${escapeHtml(item.label)}</li>`;
      }
      return `<li class="breadcrumb-item"><a href="${escapeHtml(item.href || '#/home')}">${escapeHtml(item.label)}</a></li>`;
    })
    .join('');

  return `
    <nav aria-label="breadcrumb" class="mb-3">
      <ol class="breadcrumb nacp-breadcrumb mb-0">${list}</ol>
    </nav>
  `;
}

export function renderPageHero({ tag, title, subtitle, breadcrumbs = [], sourceUrl = '' }) {
  return `
    <section class="page-hero">
      <div class="container">
        ${breadcrumbs.length ? renderBreadcrumbs(breadcrumbs) : ''}
        ${tag ? `<span class="page-hero-tag">${escapeHtml(tag)}</span>` : ''}
        <h1 class="page-hero-title">${escapeHtml(title)}</h1>
        ${subtitle ? `<p class="page-hero-sub">${escapeHtml(subtitle)}</p>` : ''}
        ${
          sourceUrl
            ? `<div class="mt-3"><a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-light rounded-pill px-3"><i class="fas fa-external-link-alt me-1"></i>Official College Reference</a></div>`
            : ''
        }
      </div>
    </section>
  `;
}

export function renderSectionHeading(tag, title, accent = '', lead = '') {
  return `
    <div class="mb-4">
      ${tag ? `<span class="section-tag">${escapeHtml(tag)}</span>` : ''}
      <h2 class="section-heading">${escapeHtml(title)}${accent ? ` <span>${escapeHtml(accent)}</span>` : ''}</h2>
      ${lead ? `<p class="section-lead">${escapeHtml(lead)}</p>` : ''}
    </div>
  `;
}

export function renderInformationCard({ icon = 'fa-info-circle', title, body, footer = '', badge = '' }) {
  return `
    <div class="clean-card h-100">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <div class="clean-card-icon"><i class="fas ${escapeHtml(icon)}"></i></div>
        ${badge ? `<span class="badge rounded-pill text-bg-warning text-dark">${escapeHtml(badge)}</span>` : ''}
      </div>
      <h5 class="fw-bold mb-2">${escapeHtml(title)}</h5>
      <div class="text-secondary small lh-lg">${body}</div>
      ${footer ? `<div class="mt-3 pt-2 border-top">${footer}</div>` : ''}
    </div>
  `;
}

export function renderStaffCard(member) {
  return `
    <div class="clean-card h-100 p-3">
      <div class="d-flex align-items-start gap-3">
        <div class="staff-avatar-circle"><i class="fas fa-user-tie"></i></div>
        <div class="min-w-0 flex-grow-1">
          <h6 class="fw-bold mb-1 text-dark">${escapeHtml(member.name)}</h6>
          <div class="small fw-semibold text-teal mb-1">${escapeHtml(member.designation || 'Faculty / Staff')}</div>
          ${member.department ? `<div class="small text-muted">Dept: ${escapeHtml(member.department)}</div>` : ''}
          ${member.published_qualification ? `<div class="small text-muted">Qual: ${escapeHtml(member.published_qualification)}</div>` : ''}
          ${member.published_joining_date ? `<div class="small text-muted">Published Joining: ${escapeHtml(member.published_joining_date)}</div>` : ''}
        </div>
      </div>
    </div>
  `;
}

export function renderDepartmentCard(dept) {
  return `
    <div class="clean-card h-100 d-flex flex-column">
      <div class="d-flex align-items-center gap-3 mb-3">
        <div class="clean-card-icon mb-0"><i class="fas ${escapeHtml(dept.icon || 'fa-university')}"></i></div>
        <div>
          <span class="badge bg-orange-subtle text-orange fw-bold mb-1">${escapeHtml(dept.faculty)}</span>
          <h5 class="fw-bold mb-0">${escapeHtml(dept.name)}</h5>
        </div>
      </div>
      <p class="small text-secondary flex-grow-1 mb-3">${escapeHtml(dept.overview)}</p>
      <div class="mb-3">
        ${(dept.programmes || []).slice(0, 3).map((p) => `<span class="prog-pill">${escapeHtml(p)}</span>`).join('')}
      </div>
      <a href="#/department/${escapeHtml(dept.slug)}" class="btn btn-sm btn-outline-orange rounded-pill align-self-start px-3 fw-bold">
        Explore Department <i class="fas fa-arrow-right ms-1"></i>
      </a>
    </div>
  `;
}

export function renderNoticeCard(notice) {
  return `
    <div class="clean-card mb-3">
      <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
        <div class="d-flex align-items-center gap-2 flex-wrap">
          <span class="badge bg-orange text-white">${escapeHtml(notice.category)}</span>
          <span class="badge bg-light text-dark border">${escapeHtml(notice.academicYear)}</span>
          ${notice.isNew && !notice.isHistorical ? '<span class="notice-new">NEW</span>' : ''}
          ${notice.isHistorical ? '<span class="badge bg-secondary">Archived / Historical</span>' : ''}
        </div>
        <span class="small text-muted"><i class="far fa-calendar-alt me-1"></i>${escapeHtml(notice.date)}</span>
      </div>
      <h5 class="fw-bold mb-2">${escapeHtml(notice.title)}</h5>
      <p class="small text-secondary mb-3">${escapeHtml(notice.description)}</p>
      <div class="d-flex flex-wrap gap-2">
        ${renderDownloadButton(notice.documentUrl, 'Open Official Document / Portal', 'btn-primary-orange btn-sm')}
        ${notice.sourceUrl ? `<a href="${escapeHtml(notice.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-secondary rounded-pill px-3">Source Page</a>` : ''}
      </div>
    </div>
  `;
}

export function renderDocumentList(docs) {
  return `
    <div class="table-responsive clean-table-wrap">
      <table class="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>Document / Portal</th>
            <th>Category</th>
            <th>Academic Year</th>
            <th>Status</th>
            <th class="text-end">Action</th>
          </tr>
        </thead>
        <tbody>
          ${docs
            .map(
              (doc) => `
            <tr>
              <td class="fw-semibold">${escapeHtml(doc.title)}</td>
              <td><span class="badge bg-light text-dark border">${escapeHtml(doc.category)}</span></td>
              <td class="small">${escapeHtml(doc.academicYear || 'Current')}</td>
              <td class="small">${escapeHtml(doc.verificationStatus || 'Official')}</td>
              <td class="text-end">${renderDownloadButton(doc.url, `Open ${doc.fileType || 'Link'}`, 'btn-sm btn-outline-orange')}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function renderDownloadButton(url, label = 'Download', extraClasses = 'btn-primary-orange') {
  if (!url) return '';
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="btn ${extraClasses} rounded-pill px-3 fw-semibold"><i class="fas fa-external-link-alt me-1"></i>${escapeHtml(label)}</a>`;
}

export function renderFAQAccordion(faqs, accordionId = 'nacpFaqAccordion') {
  return `
    <div class="accordion" id="${escapeHtml(accordionId)}">
      ${faqs
        .map(
          (faq, idx) => `
        <div class="accordion-item border-0 mb-3 shadow-sm rounded-3 overflow-hidden">
          <h3 class="accordion-header">
            <button class="accordion-button ${idx === 0 ? '' : 'collapsed'} fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#${escapeHtml(accordionId)}-${idx}">
              ${escapeHtml(faq.q)}
            </button>
          </h3>
          <div id="${escapeHtml(accordionId)}-${idx}" class="accordion-collapse collapse ${idx === 0 ? 'show' : ''}" data-bs-parent="#${escapeHtml(accordionId)}">
            <div class="accordion-body text-secondary small lh-lg">
              <p class="mb-2">${escapeHtml(faq.a)}</p>
              <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-2 border-top">
                <span class="badge bg-light text-dark border">${escapeHtml(faq.status || 'Official')}</span>
                ${faq.source ? `<span class="small text-muted">Source: ${escapeHtml(faq.source)}</span>` : ''}
              </div>
            </div>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderVerificationBanner(text) {
  return `
    <div class="alert alert-warning border-0 shadow-sm d-flex align-items-start gap-2 rounded-3 mb-4" role="note">
      <i class="fas fa-exclamation-triangle mt-1 text-warning"></i>
      <div class="small">${escapeHtml(text)}</div>
    </div>
  `;
}
