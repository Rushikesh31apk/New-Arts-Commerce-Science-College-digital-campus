import {
  escapeHtml,
  renderDownloadButton,
  renderInformationCard,
  renderPageHero,
  renderSectionHeading,
  renderVerificationBanner,
} from '../uiComponents.js';

export function renderExaminationView(data) {
  const { academicCalendar } = data;
  const exam = academicCalendar.examination;

  return `
    ${renderPageHero({
      tag: 'Examination',
      title: 'Examination Cell & Evaluation',
      subtitle: 'Schedules, internal evaluation, Savitribai Phule Pune University exams, policy, previous papers & grievances.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Examination' }],
      sourceUrl: 'https://newartscollegeparner.edu.in/',
    })}
    <section class="section">
      <div class="container">
        <div class="clean-card mb-4">
          <h4 class="fw-bold mb-2">About Examination Cell</h4>
          <p class="text-secondary mb-0">${escapeHtml(exam.cellOverview)}</p>
        </div>

        <div class="row g-4 mb-5">
          ${exam.sections
            .map(
              (sec) => `
            <div class="col-md-6">
              ${renderInformationCard({
                icon: 'fa-clipboard-list',
                title: sec.title,
                badge: sec.status,
                body: escapeHtml(sec.description),
              })}
            </div>
          `
            )
            .join('')}
        </div>

        ${renderInformationCard({
          icon: 'fa-clipboard-check',
          title: 'Examination Policy & Guidelines',
          body: `<ul class="mb-0 ps-3">${exam.policyPoints.map((pt) => `<li class="mb-1">${escapeHtml(pt)}</li>`).join('')}</ul>`,
          footer: `<button type="button" class="btn btn-sm btn-primary-orange rounded-pill px-3" onclick="window.openAthenAssistant && window.openAthenAssistant('Tell me about the examination process')">Ask ATHEN about Exams</button>`,
        })}
      </div>
    </section>
  `;
}

export function renderStudentsCornerView(data) {
  const { courses, college } = data;
  const adm = courses.admissions;

  return `
    ${renderPageHero({
      tag: 'Students Corner',
      title: 'Admissions 2026-27 & Student Support',
      subtitle: 'Vriddhi online portal, ABC ID, Scholarships, Hostels, Deeksharambh, Earn & Learn, Magazine Chetana & Competitive Exams.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Students Corner' }],
      sourceUrl: adm.pageUrl,
    })}
    <section class="section">
      <div class="container">
        <div class="clean-card mb-5" style="border-left:5px solid var(--orange);">
          <div class="row align-items-center g-3">
            <div class="col-lg-8">
              <span class="badge bg-orange text-white mb-2">Academic Year ${escapeHtml(adm.academicYear)}</span>
              <h3 class="fw-bold mb-2">Online Admissions (${escapeHtml(adm.academicYear)})</h3>
              <p class="text-secondary mb-2">${escapeHtml(adm.note)}</p>
              <p class="small text-muted mb-0">
                <strong>Portal Technical Support:</strong> ${escapeHtml(adm.technicalSupport.name)} (${adm.technicalSupport.phones.map(escapeHtml).join(' / ')})
              </p>
            </div>
            <div class="col-lg-4 d-flex flex-column gap-2">
              ${renderDownloadButton(adm.onlinePortalUrl, 'Open Vriddhi Admission Portal', 'btn-primary-orange')}
              ${renderDownloadButton(adm.pageUrl, 'Official Admissions Page', 'btn-outline-orange')}
              <a href="#/fees" class="btn btn-outline-secondary rounded-pill fw-semibold">View 2026-27 Fee Charts</a>
            </div>
          </div>
        </div>

        <div class="row g-4">
          <div class="col-md-6 col-lg-4">
            ${renderInformationCard({
              icon: 'fa-id-card',
              title: 'Academic Bank of Credits (ABC ID)',
              body: 'Students are encouraged to register their ABC ID on the national portal for NEP-2020 academic credit tracking.',
              footer: renderDownloadButton(college.studentCorner.abcPortalUrl, 'ABC Portal', 'btn-sm btn-outline-orange'),
            })}
          </div>
          <div class="col-md-6 col-lg-4">
            ${renderInformationCard({
              icon: 'fa-money-bill-wave',
              title: 'Scholarships & Fee Concessions',
              body: 'Government scholarship, EBC/FEG concession categories (reflected in 2026-27 fee charts), and the Earn & Learn Scheme.',
              footer: renderDownloadButton(college.studentCorner.scholarshipsUrl, 'Scholarships Page', 'btn-sm btn-outline-orange'),
            })}
          </div>
          <div class="col-md-6 col-lg-4">
            ${renderInformationCard({
              icon: 'fa-home',
              title: 'Hostels & Canteen',
              body: `${escapeHtml(college.studentCorner.hostels.girlsHostel)} and ${escapeHtml(college.studentCorner.hostels.boysHostel)}, plus hygienic campus canteen.`,
            })}
          </div>
          <div class="col-md-6 col-lg-4">
            ${renderInformationCard({
              icon: 'fa-star',
              title: college.studentCorner.inductionProgramme,
              body: 'Orientation programme for newly enrolled students covering campus facilities, mentoring, library, and academic norms.',
            })}
          </div>
          <div class="col-md-6 col-lg-4">
            ${renderInformationCard({
              icon: 'fa-newspaper',
              title: `Cultural, Student Council & Magazine "${college.studentCorner.magazineName}"`,
              body: 'Annual cultural festivals, Student Council participation, and student literary contributions in college magazine Chetana.',
            })}
          </div>
          <div class="col-md-6 col-lg-4">
            ${renderInformationCard({
              icon: 'fa-pencil-alt',
              title: 'Competitive Examination Centre & Feedback',
              body: 'Guidance for MPSC, UPSC, Banking, and public-service exams alongside student feedback and placement support.',
              footer: `<a href="#/placement" class="small fw-bold text-orange text-decoration-none">Placement Cell →</a>`,
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderFeesView(data) {
  const { fees } = data;
  return `
    ${renderPageHero({
      tag: 'Fees 2026-27',
      title: 'Official UG & PG Fee Charts (2026-27)',
      subtitle: 'Transcribed directly from the official college 2026-27 UG and PG PDF fee charts.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Students Corner', href: '#/students' }, { label: 'Fees 2026-27' }],
      sourceUrl: fees.ug_source,
    })}
    <section class="section">
      <div class="container">
        ${renderVerificationBanner('Important Fee Guidance: Each column (Scholarship Fee, EBC/FEG, University Fee Paying, College Fee, Paying Fee) represents a distinct chart column. Do not add columns together; confirm your exact payable total with the college accounts office.')}

        <div class="d-flex flex-wrap gap-2 mb-4">
          ${renderDownloadButton(fees.ug_source, 'Download Official UG Fee Chart PDF', 'btn-sm btn-primary-orange')}
          ${renderDownloadButton(fees.pg_source, 'Download Official PG Fee Chart PDF', 'btn-sm btn-outline-orange')}
        </div>

        ${renderSectionHeading('Undergraduate', 'UG Fee Chart', '2026-27 (INR)')}
        <div class="clean-table-wrap mb-5">
          <table class="table table-hover mb-0">
            <thead>
              <tr>
                <th>Class</th>
                <th>Scholarship</th>
                <th>EBC / FEG</th>
                <th>Paying Fee</th>
              </tr>
            </thead>
            <tbody>
              ${(fees.ug || [])
                .map(
                  (row) => `
                <tr>
                  <td class="fw-bold">${escapeHtml(row.class)}</td>
                  <td>₹${escapeHtml(row.scholarship?.toLocaleString('en-IN') ?? '—')}</td>
                  <td>${row.ebc != null ? `EBC: ₹${escapeHtml(row.ebc.toLocaleString('en-IN'))}` : row.feg != null ? `FEG: ₹${escapeHtml(row.feg.toLocaleString('en-IN'))}` : '—'}</td>
                  <td class="fw-semibold">₹${escapeHtml(row.paying?.toLocaleString('en-IN') ?? '—')}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>

        ${renderSectionHeading('Postgraduate', 'PG Fee Chart', '2026-27 (INR)')}
        <div class="clean-table-wrap">
          <table class="table table-hover mb-0">
            <thead>
              <tr>
                <th>Class</th>
                <th>Scholarship Fee</th>
                <th>FEG</th>
                <th>University Fee (Paying)</th>
                <th>College Fee</th>
              </tr>
            </thead>
            <tbody>
              ${(fees.pg || [])
                .map(
                  (row) => `
                <tr>
                  <td class="fw-bold">${escapeHtml(row.class)}</td>
                  <td>₹${escapeHtml(row.scholarship_fee?.toLocaleString('en-IN') ?? '—')}</td>
                  <td>${row.feg != null ? `₹${escapeHtml(row.feg.toLocaleString('en-IN'))}` : '—'}</td>
                  <td>₹${escapeHtml(row.university_fee_paying?.toLocaleString('en-IN') ?? '—')}</td>
                  <td>₹${escapeHtml(row.college_fee?.toLocaleString('en-IN') ?? '—')}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

export function renderPlacementView(data) {
  const { placement } = data.college;
  return `
    ${renderPageHero({
      tag: 'Students Corner',
      title: placement.cellName,
      subtitle: 'Career guidance, employability skills, and placement coordination.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Students Corner', href: '#/students' }, { label: 'Placement Cell' }],
      sourceUrl: placement.sourceUrl,
    })}
    <section class="section">
      <div class="container">
        ${renderVerificationBanner(placement.historicalNote)}
        <div class="clean-card mb-4">
          <h4 class="fw-bold mb-2">About ${escapeHtml(placement.cellName)}</h4>
          <p class="text-secondary mb-3">${escapeHtml(placement.overview)}</p>
          <ul class="small text-secondary mb-3 ps-3">
            ${placement.services.map((s) => `<li class="mb-1">${escapeHtml(s)}</li>`).join('')}
          </ul>
          ${renderDownloadButton(placement.sourceUrl, 'Visit Official Placement Cell Page')}
        </div>
      </div>
    </section>
  `;
}

export function renderExtensionView(data) {
  const { extensionServices } = data.college;
  return `
    ${renderPageHero({
      tag: 'Extension & Support',
      title: 'NSS, NCC, Women Empowerment & Student Welfare',
      subtitle: 'Community service, discipline, health awareness, and holistic social engagement.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Extension' }],
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4">
          ${extensionServices
            .map(
              (svc) => `
            <div class="col-md-6">
              ${renderInformationCard({
                icon: svc.icon,
                title: svc.name,
                body: `<p>${escapeHtml(svc.description)}</p><ul class="mb-0 ps-3">${svc.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`,
              })}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
