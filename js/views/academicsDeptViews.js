import {
  escapeHtml,
  renderDepartmentCard,
  renderDocumentList,
  renderDownloadButton,
  renderInformationCard,
  renderPageHero,
  renderSectionHeading,
  renderStaffCard,
  renderVerificationBanner,
} from '../uiComponents.js';

export function renderAcademicsView(data) {
  const { courses, academicCalendar, documents } = data;
  const cal = academicCalendar.academicCalendar;
  const academicDocs = (documents.documents || []).filter((d) => d.category === 'Academics');

  return `
    ${renderPageHero({
      tag: 'Academics',
      title: 'Academic Programmes, Research & Calendar',
      subtitle: 'UG, PG, Ph.D. Research Centres, Certificate Courses, Academic Calendar, TLP & Innovation Council (IIC).',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Academics' }],
      sourceUrl: courses.sourceUrl,
    })}
    <section class="section">
      <div class="container">
        ${renderVerificationBanner(courses.discrepancyNote)}

        ${renderSectionHeading('Curriculum', 'UG, PG & Ph.D.', 'Programmes')}
        <div class="row g-4 mb-5">
          ${courses.programmes
            .map(
              (p) => `
            <div class="col-md-6 col-lg-4">
              ${renderInformationCard({
                icon: 'fa-graduation-cap',
                title: p.name,
                badge: p.verificationStatus === 'needs_verification' ? 'Verify Intake' : p.level,
                body: `
                  <div class="mb-2"><strong>Faculty:</strong> ${escapeHtml(p.faculty)}</div>
                  <div class="mb-2"><strong>Subjects:</strong> ${escapeHtml((p.specializations || []).join(', '))}</div>
                  <div class="mb-2"><strong>Duration:</strong> ${escapeHtml(p.duration)}</div>
                  <div class="mb-2"><strong>Eligibility:</strong> ${escapeHtml(p.eligibility)}</div>
                  <div><strong>Intake:</strong> ${escapeHtml(p.intake)}</div>
                `,
                footer: `<a href="${escapeHtml(p.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="small fw-bold text-orange text-decoration-none">Official Source →</a>`,
              })}
            </div>
          `
            )
            .join('')}
        </div>

        <div class="row g-4 mb-5">
          <div class="col-lg-6">
            ${renderInformationCard({
              icon: 'fa-calendar-alt',
              title: 'Academic Calendar & SPPU Terms',
              body: `<p>${escapeHtml(cal.overview)}</p><ul class="mb-0 ps-3">${cal.terms.map((t) => `<li class="mb-1"><strong>${escapeHtml(t.term)}:</strong> ${escapeHtml(t.activities)}</li>`).join('')}</ul>`,
            })}
          </div>
          <div class="col-lg-6">
            ${renderInformationCard({
              icon: 'fa-certificate',
              title: 'Certificate Courses, E-Content, TLP & IIC',
              body: `
                <p><strong>Computer Science Certificate Courses:</strong> ${courses.certificateCourses.map((c) => escapeHtml(c.title)).join(', ')}.</p>
                <p class="mb-0"><strong>Teaching-Learning &amp; Innovation:</strong> ICT-enabled classrooms, Virtual Classroom, Modern Language Lab, E-lectures/E-content, Programme Outcomes (GA/PO/CO), Institution's Innovation Council (IIC), and Ph.D. Research Centres in Hindi, Geography, Chemistry &amp; Botany.</p>
              `,
              footer: `<a href="#/departments" class="btn btn-sm btn-primary-orange rounded-pill px-3">Browse All 19 Departments</a>`,
            })}
          </div>
        </div>

        ${academicDocs.length ? renderSectionHeading('Downloads', 'Academic', 'References') + renderDocumentList(academicDocs) : ''}
      </div>
    </section>
  `;
}

export function renderDepartmentsHubView(data) {
  const depts = data.departments.departments || [];
  const faculties = ['Arts', 'Science', 'Commerce', 'Vocational Education', 'Support & Academic Resources', 'Support & Student Development'];

  return `
    ${renderPageHero({
      tag: 'Departments',
      title: 'Academic & Support Departments (19)',
      subtitle: 'Arts, Science, Commerce, Vocational Education (B.Voc.), Central Library, and Physical Education.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'Departments' }],
    })}
    <section class="section">
      <div class="container">
        ${faculties
          .map((fac) => {
            const list = depts.filter((d) => d.faculty === fac);
            if (!list.length) return '';
            return `
              <div class="mb-5">
                ${renderSectionHeading('Faculty / Division', fac, '')}
                <div class="row g-4">
                  ${list.map((d) => `<div class="col-md-6 col-lg-4">${renderDepartmentCard(d)}</div>`).join('')}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </section>
  `;
}

export function renderDepartmentDetailView(data, slug) {
  const dept = (data.departments.departments || []).find((d) => d.slug === slug);
  if (!dept) return null;

  const keys = (dept.staffDepartmentKeys || []).map((k) => k.toLowerCase());
  const facultyMembers = (data.staff.teaching || []).filter((s) =>
    keys.includes(String(s.department || '').toLowerCase())
  );

  return `
    ${renderPageHero({
      tag: `Department · ${dept.faculty}`,
      title: dept.name,
      subtitle: `Established: ${dept.established} · ${dept.overview}`,
      breadcrumbs: [
        { label: 'Home', href: '#/home' },
        { label: 'Departments', href: '#/departments' },
        { label: dept.name },
      ],
      sourceUrl: dept.sourceUrl,
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4 mb-5">
          <div class="col-md-6">
            ${renderInformationCard({ icon: 'fa-eye', title: 'Department Vision', body: escapeHtml(dept.vision) })}
          </div>
          <div class="col-md-6">
            ${renderInformationCard({ icon: 'fa-bullseye', title: 'Department Mission', body: escapeHtml(dept.mission) })}
          </div>
        </div>

        <div class="row g-4 mb-5">
          <div class="col-lg-6">
            ${renderInformationCard({
              icon: 'fa-graduation-cap',
              title: 'Courses & Programmes',
              body: `<ul class="mb-0 ps-3">${(dept.programmes || []).map((p) => `<li class="mb-1">${escapeHtml(p)}</li>`).join('')}</ul>`,
            })}
          </div>
          <div class="col-lg-6">
            ${renderInformationCard({
              icon: 'fa-microscope',
              title: 'Research, Activities & Achievements',
              body: `
                <p class="mb-2"><strong>Research:</strong> ${escapeHtml(dept.research)}</p>
                <p class="mb-1"><strong>Activities:</strong> ${(dept.activities || []).map(escapeHtml).join('; ')}.</p>
                <p class="mb-0"><strong>Achievements:</strong> ${(dept.achievements || []).map(escapeHtml).join('; ')}.</p>
              `,
            })}
          </div>
        </div>

        <div class="row g-4 mb-5">
          <div class="col-lg-6">
            ${renderInformationCard({
              icon: 'fa-building',
              title: 'Departmental Infrastructure',
              body: `<ul class="mb-0 ps-3">${(dept.infrastructure || []).map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`,
            })}
          </div>
          <div class="col-lg-6">
            ${renderInformationCard({
              icon: 'fa-calendar-check',
              title: 'Events & Downloads',
              body: `<ul class="mb-3 ps-3">${(dept.events || []).map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul>
                <div class="d-flex flex-wrap gap-2">${(dept.downloads || []).map((dl) => renderDownloadButton(dl.url, dl.title, 'btn-sm btn-outline-orange')).join('')}</div>`,
            })}
          </div>
        </div>

        ${renderSectionHeading('Department Faculty', 'Published Staff', 'Directory')}
        ${renderVerificationBanner('Faculty entries below come from the official college staff directory (2023 footer). Please confirm current faculty availability with the department or college office.')}
        ${
          facultyMembers.length
            ? `<div class="row g-3">${facultyMembers.map((m) => `<div class="col-md-6 col-lg-4">${renderStaffCard(m)}</div>`).join('')}</div>`
            : `<div class="clean-card"><p class="text-secondary mb-0">Departmental faculty assignments for this unit are coordinated through the central college directory. Please contact the college office for the current faculty roster.</p></div>`
        }
      </div>
    </section>
  `;
}
