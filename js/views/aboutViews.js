import {
  escapeHtml,
  renderDownloadButton,
  renderInformationCard,
  renderPageHero,
  renderSectionHeading,
} from '../uiComponents.js';

export function renderAboutInstitutionView(data) {
  const { college } = data;
  const parent = college.parentInstitution;
  return `
    ${renderPageHero({
      tag: 'About Us',
      title: parent.name,
      subtitle: 'Parent educational trust established in 1918 to uplift rural and socio-economically deprived learners.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'About Us' }, { label: 'About Institution' }],
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4 mb-4">
          <div class="col-lg-8">
            <div class="clean-card h-100">
              <span class="section-tag">${escapeHtml(college.motto)}</span>
              <h3 class="fw-bold mb-3">Foundation &amp; Legacy (${escapeHtml(parent.founded)})</h3>
              <p class="text-secondary">${escapeHtml(parent.overview)}</p>
              <p class="text-secondary"><strong>Inspiration:</strong> ${escapeHtml(parent.inspiration)}.</p>
              <p class="text-secondary mb-0"><strong>Legal Status:</strong> ${escapeHtml(parent.registration)}.</p>
            </div>
          </div>
          <div class="col-lg-4">
            ${renderInformationCard({
              icon: 'fa-bullseye',
              title: 'Core Trust Objective',
              body: `<p class="mb-2">"${escapeHtml(parent.objective)}"</p><p class="mb-0 text-muted">Motto meaning: ${escapeHtml(college.mottoTranslation)}</p>`,
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderAboutCollegeView(data) {
  const { college } = data;
  return `
    ${renderPageHero({
      tag: 'About Us',
      title: college.officialName,
      subtitle: `Established in ${college.established} · Affiliated to ${college.affiliation}`,
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'About Us' }, { label: 'About College' }],
      sourceUrl: 'https://newartscollegeparner.edu.in/',
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4 align-items-center mb-5">
          <div class="col-lg-6">
            ${renderSectionHeading('Institutional Profile', 'Serving Parner Since', String(college.established))}
            <p class="text-secondary">
              Founded in ${escapeHtml(college.established)} with Arts and Commerce faculties and expanded with the Science faculty in ${escapeHtml(college.scienceFacultyStarted)}, New Arts, Commerce and Science College, Parner is recognized under UGC Sections 2(f) and 12(B).
            </p>
            <p class="text-secondary">${escapeHtml(college.parnerHeritage)}</p>
            <div class="d-flex flex-wrap gap-2 mt-3">
              ${college.recognitions.map((r) => `<span class="prog-pill">${escapeHtml(r)}</span>`).join('')}
            </div>
          </div>
          <div class="col-lg-6">
            <img src="images/1.jpg" alt="New Arts College Parner Campus" class="img-fluid rounded-4 shadow">
          </div>
        </div>

        <div class="row g-4">
          <div class="col-md-4">
            ${renderInformationCard({
              icon: 'fa-award',
              title: `NAAC ${college.naac.currentGrade} (Cycle ${college.naac.currentCycle})`,
              body: `CGPA <strong>${escapeHtml(college.naac.currentCgpa)}</strong>, peer visit ${escapeHtml(college.naac.peerVisit)}, valid ${escapeHtml(college.naac.validity)}.`,
              footer: `<a href="#/iqac" class="small fw-bold text-orange text-decoration-none">View All 4 NAAC Cycles →</a>`,
            })}
          </div>
          <div class="col-md-4">
            ${renderInformationCard({
              icon: 'fa-book-reader',
              title: 'Central Library Resource Hub',
              body: `Website highlights ${escapeHtml(college.institutionalClaims.libraryBooks)} books, ${escapeHtml(college.institutionalClaims.libraryEBooks)} e-books, and ${escapeHtml(college.institutionalClaims.libraryEJournals)} e-journals alongside INFLIBNET/DELNET access.`,
              footer: `<a href="#/department/central-library" class="small fw-bold text-orange text-decoration-none">Library Department →</a>`,
            })}
          </div>
          <div class="col-md-4">
            ${renderInformationCard({
              icon: 'fa-tree',
              title: `${college.campusAreaAcres}-Acre Green Campus`,
              body: `Includes Administrative Block, Science &amp; Research Labs, Tagore Bhavan, Botanical &amp; Cactus Gardens, Boys' &amp; Girls' Hostels, and Gymnasium.`,
              footer: `<a href="#/infrastructure" class="small fw-bold text-orange text-decoration-none">Explore Infrastructure →</a>`,
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderVisionMissionView(data) {
  const { college } = data;
  return `
    ${renderPageHero({
      tag: 'About Us',
      title: 'Vision, Mission & Objectives',
      subtitle: 'Guiding principles driving New Arts, Commerce and Science College, Parner.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'About Us' }, { label: 'Vision & Mission' }],
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4 mb-5">
          <div class="col-md-6">
            ${renderInformationCard({
              icon: 'fa-eye',
              title: 'Our Vision',
              body: `<p class="fs-6 text-dark mb-0">"${escapeHtml(college.vision)}"</p>`,
            })}
          </div>
          <div class="col-md-6">
            ${renderInformationCard({
              icon: 'fa-bullseye',
              title: 'Our Mission',
              body: `<p class="fs-6 text-dark mb-0">"${escapeHtml(college.mission)}"</p>`,
            })}
          </div>
        </div>

        ${renderSectionHeading('Institutional Goals', 'Core', 'Objectives')}
        <div class="row g-3">
          ${college.objectives
            .map(
              (obj, idx) => `
            <div class="col-md-6 col-lg-4">
              <div class="clean-card h-100">
                <span class="badge bg-orange text-white mb-2">Objective ${idx + 1}</span>
                <h5 class="fw-bold mb-2">${escapeHtml(obj.title)}</h5>
                <p class="small text-secondary mb-0">${escapeHtml(obj.text)}</p>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderPerspectivePlanView(data) {
  const { college } = data;
  return `
    ${renderPageHero({
      tag: 'About Us',
      title: 'Perspective Plan',
      subtitle: 'Strategic institutional development roadmap aligned with IQAC and NEP-2020.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'About Us' }, { label: 'Perspective Plan' }],
      sourceUrl: 'https://newartscollegeparner.edu.in/aqar-and-ssr/',
    })}
    <section class="section">
      <div class="container">
        <div class="clean-card mb-4">
          <h4 class="fw-bold mb-2">Strategic Institutional Roadmap</h4>
          <p class="text-secondary mb-3">${escapeHtml(college.perspectivePlan.overview)}</p>
          ${renderDownloadButton('https://newartscollegeparner.edu.in/aqar-and-ssr/', 'View Official IQAC / Strategic Plan Documents')}
        </div>
        <div class="row g-4">
          ${college.perspectivePlan.focusAreas
            .map(
              (area) => `
            <div class="col-md-6">
              ${renderInformationCard({
                icon: 'fa-chart-line',
                title: area.title,
                body: `<ul class="mb-0 ps-3">${area.points.map((p) => `<li class="mb-1">${escapeHtml(p)}</li>`).join('')}</ul>`,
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

export function renderOrganogramView(data) {
  const { leadership } = data;
  return `
    ${renderPageHero({
      tag: 'About Us',
      title: 'Institutional Organogram',
      subtitle: 'Participatory governance structure of New Arts, Commerce and Science College, Parner.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'About Us' }, { label: 'Organogram' }],
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4 mb-4">
          ${leadership.organogramLevels
            .map(
              (lvl, idx) => `
            <div class="col-12">
              <div class="clean-card d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                <div>
                  <span class="badge bg-orange text-white mb-2">Tier ${idx + 1} · ${escapeHtml(lvl.level)}</span>
                  <h5 class="fw-bold mb-1">${escapeHtml(lvl.body)}</h5>
                  <p class="small text-secondary mb-0">${escapeHtml(lvl.role)}</p>
                </div>
                <div class="text-orange fs-3"><i class="fas fa-sitemap"></i></div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderRusaView(data) {
  const { college } = data;
  return `
    ${renderPageHero({
      tag: 'About Us',
      title: 'RUSA — Rashtriya Uchchatar Shiksha Abhiyan',
      subtitle: 'Centrally Sponsored Scheme supporting higher education infrastructure and quality.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'About Us' }, { label: 'RUSA' }],
      sourceUrl: college.rusa.sourceUrl,
    })}
    <section class="section">
      <div class="container">
        <div class="clean-card mb-4">
          <h4 class="fw-bold mb-3">${escapeHtml(college.rusa.fullName)}</h4>
          <p class="text-secondary mb-0">${escapeHtml(college.rusa.overview)}</p>
        </div>
        <div class="row g-3">
          ${college.rusa.objectives
            .map(
              (obj, i) => `
            <div class="col-md-6">
              ${renderInformationCard({
                icon: 'fa-check-circle',
                title: `RUSA Objective ${i + 1}`,
                body: escapeHtml(obj),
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

export function renderInfrastructureView(data) {
  const { college } = data;
  return `
    ${renderPageHero({
      tag: 'About Us',
      title: 'Campus Infrastructure & Facilities',
      subtitle: `${college.campusAreaAcres} acres of modern academic buildings, laboratories, library, hostels, and green spaces.`,
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'About Us' }, { label: 'Infrastructure' }],
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4 mb-5">
          ${college.infrastructure.buildings
            .map(
              (b) => `
            <div class="col-md-6">
              <div class="clean-card h-100">
                <img src="${escapeHtml(b.image)}" alt="${escapeHtml(b.name)}" class="gallery-card-img mb-3" loading="lazy">
                <h5 class="fw-bold mb-2">${escapeHtml(b.name)}</h5>
                <ul class="small text-secondary mb-0 ps-3">
                  ${b.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
                </ul>
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        ${renderSectionHeading('Student Amenities', 'Campus', 'Facilities')}
        <div class="row g-3">
          ${college.infrastructure.campusFacilities
            .map(
              (fac) => `
            <div class="col-md-6 col-lg-3">
              <div class="clean-card h-100 p-3 d-flex align-items-center gap-2">
                <i class="fas fa-check-circle text-orange"></i>
                <span class="small fw-semibold">${escapeHtml(fac)}</span>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderGalleryView(data) {
  const { college } = data;
  return `
    ${renderPageHero({
      tag: 'About Us',
      title: 'Campus Photo Gallery',
      subtitle: 'Glimpses of New Arts, Commerce and Science College, Parner.',
      breadcrumbs: [{ label: 'Home', href: '#/home' }, { label: 'About Us' }, { label: 'Gallery' }],
    })}
    <section class="section">
      <div class="container">
        <div class="row g-4">
          ${college.gallery
            .map(
              (item) => `
            <div class="col-sm-6 col-lg-4">
              <div class="clean-card h-100 p-3">
                <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" class="gallery-card-img mb-3" loading="lazy">
                <span class="badge bg-orange-subtle text-orange fw-bold mb-1">${escapeHtml(item.category)}</span>
                <h6 class="fw-bold mb-0">${escapeHtml(item.title)}</h6>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
