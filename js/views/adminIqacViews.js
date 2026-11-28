import {
  escapeHtml,
  renderDocumentList,
  renderInformationCard,
  renderPageHero,
  renderSectionHeading,
  renderStaffCard,
  renderVerificationBanner,
} from '../uiComponents.js';

export function renderAdministrationView(data) {
  const { leadership, documents } = data;
  const { principal, vicePrincipal, statutoryCells, committees, codeOfConduct, financeAndAccounts } = leadership;
  const adminDocs = (documents.documents || []).filter((d) => d.category === 'Administration');

  return `
    ${renderPageHero({
      tag: 'Administration',
      title: 'Governance, Leadership & Statutory Bodies',
      subtitle: 'Principal Desk, Vice-Principal Desk, CDC, Statutory Cells, Committees, Code of Conduct & Finance.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Administration' }],
      sourceUrl: principal.sourceUrl,
    })}
    <section class="section">
      <div class="container">
        ${renderVerificationBanner(vicePrincipal.verificationNote)}

        <div class="row g-4 mb-5">
          <div class="col-lg-6">
            <div class="leader-card">
              <div class="leader-card-body">
                <div class="leader-photo-wrap">
                  <div class="leader-photo-ring"></div>
                  <img src="${escapeHtml(principal.photo)}" alt="${escapeHtml(principal.name)}" loading="lazy">
                </div>
                <div>
                  <span class="leader-role-tag">Principal's Desk</span>
                  <h4 class="leader-name">${escapeHtml(principal.name)}</h4>
                  <p class="leader-qual mb-1">${escapeHtml(principal.qualification)}</p>
                  <p class="leader-designation mb-0">${escapeHtml(principal.designation)} · Dept. of ${escapeHtml(principal.department)}</p>
                </div>
              </div>
              <div class="leader-card-footer">
                <p class="small text-secondary mb-0">${escapeHtml(principal.message)}</p>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="leader-card">
              <div class="leader-card-body">
                <div class="leader-photo-wrap">
                  <div class="leader-photo-ring"></div>
                  <img src="${escapeHtml(vicePrincipal.photo)}" alt="${escapeHtml(vicePrincipal.name)}" loading="lazy">
                </div>
                <div>
                  <span class="leader-role-tag">Vice-Principal Desk</span>
                  <h4 class="leader-name">${escapeHtml(vicePrincipal.name)}</h4>
                  <p class="leader-qual mb-1">${escapeHtml(vicePrincipal.qualification)}</p>
                  <p class="leader-designation mb-0">${escapeHtml(vicePrincipal.designation)}</p>
                </div>
              </div>
              <div class="leader-card-footer">
                <p class="small text-secondary mb-0">${escapeHtml(vicePrincipal.message)}</p>
              </div>
            </div>
          </div>
        </div>

        ${renderSectionHeading('Compliance & Governance', 'Statutory', 'Cells')}
        <div class="row g-3 mb-5">
          ${statutoryCells
            .map(
              (cell) => `
            <div class="col-md-6 col-lg-4">
              ${renderInformationCard({
                icon: 'fa-shield-alt',
                title: cell.name,
                body: escapeHtml(cell.purpose),
              })}
            </div>
          `
            )
            .join('')}
        </div>

        <div class="row g-4 mb-5">
          <div class="col-lg-6">
            ${renderInformationCard({
              icon: 'fa-users-cog',
              title: 'College Development Committee & Committees',
              body: `<ul class="mb-0 ps-3">${committees.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>`,
              footer: `<a href="#/staff" class="btn btn-sm btn-primary-orange rounded-pill px-3">Browse Staff Directory</a>`,
            })}
          </div>
          <div class="col-lg-6">
            <div class="row g-4">
              <div class="col-12">
                ${renderInformationCard({
                  icon: 'fa-balance-scale',
                  title: 'Code of Conduct',
                  body: escapeHtml(codeOfConduct),
                })}
              </div>
              <div class="col-12">
                ${renderInformationCard({
                  icon: 'fa-coins',
                  title: 'Finance & Accounts',
                  body: escapeHtml(financeAndAccounts),
                })}
              </div>
            </div>
          </div>
        </div>

        ${adminDocs.length ? renderSectionHeading('Official Directories', 'Staff', 'References') + renderDocumentList(adminDocs) : ''}
      </div>
    </section>
  `;
}

export function renderStaffDirectoryView(data) {
  const { staff } = data;
  const teaching = staff.teaching || [];
  const admin = staff.administrative || [];

  return `
    ${renderPageHero({
      tag: 'Administration',
      title: 'Teaching & Administrative Staff Directory',
      subtitle: `Published official directory (${teaching.length} teaching and ${admin.length} administrative entries).`,
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Administration', href: '#/administration' }, { label: 'Staff Directory' }],
      sourceUrl: staff.teaching_source,
    })}
    <section class="section">
      <div class="container">
        ${renderVerificationBanner(staff.note || 'Official staff pages carry a 2023 copyright footer. Confirm current employment and designations with the college office.')}

        <div class="clean-card mb-4">
          <div class="row g-3 align-items-end">
            <div class="col-md-5">
              <label for="staffSearchInput" class="form-label small fw-bold">Search by Name, Role, or Department</label>
              <input type="search" id="staffSearchInput" class="form-control" placeholder="e.g., Computer Science, Botany, Clerk...">
            </div>
            <div class="col-md-4">
              <label for="staffTypeFilter" class="form-label small fw-bold">Staff Category</label>
              <select id="staffTypeFilter" class="form-select">
                <option value="all">All Staff (${teaching.length + admin.length})</option>
                <option value="teaching">Teaching Staff (${teaching.length})</option>
                <option value="administrative">Administrative Staff (${admin.length})</option>
              </select>
            </div>
            <div class="col-md-3">
              <div class="small text-muted" id="staffCountLabel">Showing ${teaching.length + admin.length} entries</div>
            </div>
          </div>
        </div>

        <div class="row g-3" id="staffGrid">
          ${[...teaching.map((m) => ({ ...m, _type: 'teaching' })), ...admin.map((m) => ({ ...m, _type: 'administrative' }))]
            .map(
              (m) => `
            <div class="col-md-6 col-lg-4 staff-item" data-staff-type="${escapeHtml(m._type)}" data-staff-text="${escapeHtml(`${m.name} ${m.designation || ''} ${m.department || ''} ${m.published_qualification || ''}`.toLowerCase())}">
              ${renderStaffCard(m)}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function bindStaffDirectoryEvents() {
  const input = document.getElementById('staffSearchInput');
  const select = document.getElementById('staffTypeFilter');
  const countLabel = document.getElementById('staffCountLabel');
  if (!input || !select) return;

  function applyFilter() {
    const q = input.value.trim().toLowerCase();
    const type = select.value;
    let visible = 0;
    document.querySelectorAll('.staff-item').forEach((el) => {
      const matchType = type === 'all' || el.dataset.staffType === type;
      const matchText = !q || (el.dataset.staffText || '').includes(q);
      const show = matchType && matchText;
      el.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (countLabel) countLabel.textContent = `Showing ${visible} entries`;
  }

  input.addEventListener('input', applyFilter);
  select.addEventListener('change', applyFilter);
}

export function renderIqacView(data) {
  const { college, documents } = data;
  const iqacDocs = (documents.documents || []).filter((d) => d.category === 'IQAC / NAAC');

  return `
    ${renderPageHero({
      tag: 'IQAC & NAAC',
      title: 'Internal Quality Assurance Cell (IQAC) & NAAC',
      subtitle: `Established ${college.iqac.established} · Accredited with NAAC ${college.naac.currentGrade} (${college.naac.currentCgpa} CGPA, Cycle ${college.naac.currentCycle})`,
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'IQAC & NAAC' }],
      sourceUrl: college.naac.sourceUrl,
    })}
    <section class="section">
      <div class="container">
        <div class="clean-card mb-5">
          <h4 class="fw-bold mb-2">About IQAC</h4>
          <p class="text-secondary mb-0">${escapeHtml(college.iqac.overview)}</p>
        </div>

        ${renderSectionHeading('Accreditation History', 'NAAC Cycles', '1 to 4')}
        <div class="clean-table-wrap mb-5">
          <table class="table table-hover mb-0">
            <thead>
              <tr>
                <th>Cycle</th>
                <th>NAAC Grade</th>
                <th>CGPA / Score</th>
                <th>Peer Team Visit</th>
                <th>Validity Period</th>
              </tr>
            </thead>
            <tbody>
              ${college.naac.cycles
                .map(
                  (c) => `
                <tr>
                  <td class="fw-bold">Cycle ${escapeHtml(c.cycle)}</td>
                  <td><span class="badge ${c.cycle === 4 ? 'bg-orange text-white' : 'bg-light text-dark border'}">${escapeHtml(c.grade)}</span></td>
                  <td class="fw-semibold">${escapeHtml(c.score)}</td>
                  <td>${escapeHtml(c.visit)}</td>
                  <td>${escapeHtml(c.validity)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="row g-4 mb-5">
          <div class="col-md-6">
            ${renderInformationCard({
              icon: 'fa-tasks',
              title: 'IQAC Frameworks (AQAR, SSR, IIQA, DVV, AAA, NIRF, NEP-2020)',
              body: `<ul class="mb-0 ps-3">${college.iqac.initiatives.map((i) => `<li class="mb-1">${escapeHtml(i)}</li>`).join('')}</ul>`,
            })}
          </div>
          <div class="col-md-6">
            ${renderInformationCard({
              icon: 'fa-lightbulb',
              title: 'Best Practices & Institutional Distinctiveness',
              body: `<ul class="mb-2 ps-3">${college.iqac.bestPractices.map((b) => `<li class="mb-1">${escapeHtml(b)}</li>`).join('')}</ul><p class="mb-0 pt-2 border-top"><strong>Distinctiveness:</strong> ${escapeHtml(college.iqac.distinctiveness)}</p>`,
            })}
          </div>
        </div>

        ${renderSectionHeading('Quality Documents', 'AQAR, SSR &', 'Accreditation Links')}
        ${renderDocumentList(iqacDocs)}
      </div>
    </section>
  `;
}
