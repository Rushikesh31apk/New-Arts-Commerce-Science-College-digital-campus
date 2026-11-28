import { escapeHtml } from '../uiComponents.js';

export function renderHomeView(data) {
  const { college, leadership, notices } = data;
  const activeNotices = (notices.notices || []).filter((n) => !n.isHistorical).slice(0, 6);
  const { principal, vicePrincipal } = leadership;

  return `
    <!-- HERO SECTION (Preserved & Corrected from Redesigned Prototype) -->
    <section class="hero">
      <div class="hero-bg-image"></div>
      <div class="hero-shape hero-shape-1"></div>
      <div class="hero-shape hero-shape-2"></div>

      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 hero-content">
            <div class="hero-eyebrow">
              <i class="fas fa-award"></i> NAAC ${escapeHtml(college.naac.currentGrade)} Accredited — CGPA ${escapeHtml(college.naac.currentCgpa)} (Cycle ${escapeHtml(college.naac.currentCycle)})
            </div>

            <h1 class="hero-title">
              New Arts, Commerce<br>
              <span>&amp; Science College</span>
            </h1>
            <p class="hero-subtitle-college">
              Parner, Ahilyanagar — Est. ${escapeHtml(college.established)} | AJMVPS | SPPU Affiliated
            </p>
            <p class="hero-desc">
              Empowering rural youth with quality higher education. NAAC ${escapeHtml(college.naac.currentGrade)} (${escapeHtml(college.naac.currentCgpa)} CGPA, valid ${escapeHtml(college.naac.validity)}) · RUSA · DST-FIST · ISO 9001:2015 — committed to academic excellence and holistic development.
            </p>

            <div class="naac-badge">
              <i class="fas fa-star" style="color:#fbbf24;font-size:22px;"></i>
              <div>
                <div>NAAC ${escapeHtml(college.naac.currentGrade)} Grade</div>
                <div class="badge-sub">CGPA ${escapeHtml(college.naac.currentCgpa)} · Cycle ${escapeHtml(college.naac.currentCycle)} (Valid until April 2028)</div>
              </div>
            </div>

            <div class="hero-cta-row">
              <a href="#/students" class="cta-btn cta-btn-primary">
                <i class="fas fa-user-graduate"></i> Admissions 2026-27
              </a>
              <a href="#/about-college" class="cta-btn cta-btn-outline">
                <i class="fas fa-compass"></i> Explore College
              </a>
              <button type="button" class="cta-btn cta-btn-outline" onclick="window.openAthenAssistant && window.openAthenAssistant()">
                <i class="fas fa-comments"></i> Ask ATHEN AI
              </button>
            </div>

            <div class="hero-stats">
              <div class="hero-stat">
                <div class="hero-stat-val">${escapeHtml(college.established)}</div>
                <div class="hero-stat-label">Established</div>
              </div>
              <div class="hero-stat-div"></div>
              <div class="hero-stat">
                <div class="hero-stat-val">19</div>
                <div class="hero-stat-label">Departments</div>
              </div>
              <div class="hero-stat-div"></div>
              <div class="hero-stat">
                <div class="hero-stat-val">4</div>
                <div class="hero-stat-label">Ph.D. Centres</div>
              </div>
              <div class="hero-stat-div"></div>
              <div class="hero-stat">
                <div class="hero-stat-val">${escapeHtml(college.campusAreaAcres)} Ac</div>
                <div class="hero-stat-label">Green Campus</div>
              </div>
            </div>
          </div>

          <div class="col-lg-6 hero-right-panel hero-content">
            <a href="#/departments" class="school-card">
              <div class="school-card-title">
                <i class="fas fa-palette text-warning"></i> Faculty of Arts
              </div>
              <div class="degree-pills">
                <span class="degree-pill">B.A.</span>
                <span class="degree-pill">M.A.</span>
                <span class="degree-pill">Ph.D.</span>
              </div>
              <div class="degree-course">
                Marathi · Hindi · English · History · Geography · Economics · Political Science
              </div>
            </a>

            <a href="#/departments" class="school-card">
              <div class="school-card-title">
                <i class="fas fa-flask text-warning"></i> Faculty of Science
              </div>
              <div class="degree-pills">
                <span class="degree-pill">B.Sc.</span>
                <span class="degree-pill">B.Sc. (CS)</span>
                <span class="degree-pill">M.Sc.</span>
                <span class="degree-pill">M.Sc. (CS)</span>
                <span class="degree-pill">Ph.D.</span>
              </div>
              <div class="degree-course">
                Chemistry · Physics · Computer Science · Mathematics · Botany · Zoology
              </div>
            </a>

            <a href="#/departments" class="school-card">
              <div class="school-card-title">
                <i class="fas fa-chart-bar text-warning"></i> Commerce &amp; Vocational (B.Voc.)
              </div>
              <div class="degree-pills">
                <span class="degree-pill">B.Com.</span>
                <span class="degree-pill">M.Com.</span>
                <span class="degree-pill">B.B.A. (CA)</span>
                <span class="degree-pill">B.Voc.</span>
              </div>
              <div class="degree-course">
                Commerce · Computer Applications · Software Development · Renewable Energy (RETM)
              </div>
            </a>

            <div class="text-end mt-3 d-flex justify-content-end gap-2 flex-wrap">
              <a href="#/fees" class="cta-btn cta-btn-outline" style="font-size:13px;padding:10px 20px;">
                <i class="fas fa-rupee-sign"></i> 2026-27 Fee Charts
              </a>
              <a href="#/academics" class="cta-btn cta-btn-primary" style="font-size:13px;padding:10px 22px;">
                <i class="fas fa-list"></i> View All Programmes
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- QUICK STRIP -->
    <section class="quick-strip">
      <div class="container-fluid px-0">
        <div class="row g-0">
          <div class="col-6 col-md-4 col-lg-2">
            <a href="#/students" class="quick-link-item"><i class="fas fa-user-graduate"></i><span>Admissions 2026-27</span></a>
          </div>
          <div class="col-6 col-md-4 col-lg-2">
            <a href="#/fees" class="quick-link-item"><i class="fas fa-file-invoice-dollar"></i><span>UG &amp; PG Fees</span></a>
          </div>
          <div class="col-6 col-md-4 col-lg-2">
            <a href="#/departments" class="quick-link-item"><i class="fas fa-university"></i><span>19 Departments</span></a>
          </div>
          <div class="col-6 col-md-4 col-lg-2">
            <a href="#/examination" class="quick-link-item"><i class="fas fa-clipboard-check"></i><span>Examination Cell</span></a>
          </div>
          <div class="col-6 col-md-4 col-lg-2">
            <a href="#/iqac" class="quick-link-item"><i class="fas fa-award"></i><span>IQAC &amp; NAAC A++</span></a>
          </div>
          <div class="col-6 col-md-4 col-lg-2">
            <a href="#/contact" class="quick-link-item"><i class="fas fa-phone-alt"></i><span>Contact &amp; RTI</span></a>
          </div>
        </div>
      </div>
    </section>

    <!-- HIGHLIGHTS SECTION -->
    <section class="hl-section">
      <div class="container-xl">
        <div class="row g-5 align-items-center">
          <div class="col-lg-5">
            <div class="hl-title-row">
              <h2 class="hl-heading">Highlights</h2>
              <div class="hl-rule"></div>
            </div>
            <div class="hl-card-dark">
              <h4 class="fw-bold mb-3">Why Choose NACSCP?</h4>
              <p class="mb-0" style="font-size:14px;line-height:1.8;color:rgba(255,255,255,.9);">
                Accredited by NAAC with <strong>Grade A++ (CGPA 3.54, Cycle 4)</strong> valid until April 2028 and recognized under UGC Sections 2(f) &amp; 12(B), New Arts, Commerce and Science College, Parner delivers multidisciplinary higher education across Arts, Science, Commerce, and B.Voc. streams.
              </p>
            </div>
            <div class="hl-card-light">
              <p style="font-size:14px;line-height:1.8;color:#334155;">
                Across an <strong>11.4-acre green campus</strong> with Central Library resources, 4 SPPU-recognized Ph.D. research centres, DST-FIST &amp; RUSA support, active NSS/NCC units, hostels, and Career Guidance Cell, NACSCP empowers students from Parner and neighbouring rural regions.
              </p>
              <div class="hl-card-bar"></div>
            </div>
          </div>

          <div class="col-lg-7 d-flex justify-content-center align-items-center">
            <div class="hl-circle-wrap">
              <img src="images/sl11.png" alt="NACSCP Campus Highlights" class="hl-mascot-img" loading="lazy">
              <div class="hl-petal hl-p1"><i class="fas fa-flask hl-picon"></i><div class="hl-plabel">4 Ph.D.<br>Research Centres</div></div>
              <div class="hl-petal hl-p2"><i class="fas fa-landmark hl-picon"></i><div class="hl-plabel">Established<br>1977 in Parner</div></div>
              <div class="hl-petal hl-p3"><i class="fas fa-award hl-picon"></i><div class="hl-plabel">NAAC Grade A++<br>3.54 CGPA (Cycle 4)</div></div>
              <div class="hl-petal hl-p4"><i class="fas fa-book-reader hl-picon"></i><div class="hl-plabel">Central Library<br>&amp; Digital Hub</div></div>
              <div class="hl-petal hl-p5"><i class="fas fa-hands-helping hl-picon"></i><div class="hl-plabel">NSS, NCC &amp;<br>Student Welfare</div></div>
              <div class="hl-petal hl-p6"><i class="fas fa-tree hl-picon"></i><div class="hl-plabel">11.4 Acre<br>Green Campus</div></div>
              <div class="hl-petal hl-p7"><i class="fas fa-university hl-picon"></i><div class="hl-plabel">Affiliated to<br>SPPU Pune</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ABOUT PREVIEW -->
    <section class="section bg-white border-top">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6 order-lg-2 text-center">
            <img src="images/home.png" alt="New Arts, Commerce and Science College Parner Campus" class="img-fluid rounded-4 shadow" loading="lazy">
          </div>
          <div class="col-lg-6 order-lg-1">
            <span class="section-tag">About Our College</span>
            <h2 class="section-heading">Excellence in Education<br><span>Since ${escapeHtml(college.established)}</span></h2>
            <p class="section-lead mb-4">
              Run by ${escapeHtml(college.parentInstitution.name)}, the college started with Arts and Commerce in 1977 and expanded to Science in 1992, serving learners in Parner and Ahilyanagar district under ${escapeHtml(college.affiliation)}.
            </p>
            <div class="about-feature">
              <div class="about-feature-icon"><i class="fas fa-award"></i></div>
              <div>
                <h6 class="fw-bold mb-1">NAAC A++ (3.54 CGPA · Cycle 4)</h6>
                <p class="small text-secondary mb-0">Valid 11 April 2023 to 10 April 2028, alongside ISO 9001:2015 &amp; 14001:2015.</p>
              </div>
            </div>
            <div class="about-feature">
              <div class="about-feature-icon"><i class="fas fa-microscope"></i></div>
              <div>
                <h6 class="fw-bold mb-1">Research &amp; Skill Development</h6>
                <p class="small text-secondary mb-0">Recognized Ph.D. centres in Hindi, Geography, Chemistry &amp; Botany plus B.Voc. &amp; Certificate Courses.</p>
              </div>
            </div>
            <div class="d-flex flex-wrap gap-3 mt-4">
              <a href="#/about-college" class="cta-btn cta-btn-primary">Know More</a>
              <a href="#/infrastructure" class="cta-btn" style="background:#f1f5f9;color:var(--dark);">Explore Campus</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- LEADERSHIP DESK -->
    <section class="leader-section">
      <div class="container">
        <div class="text-center mb-5">
          <span class="section-tag">Leadership</span>
          <h2 class="section-heading">Message From Our <span>Leadership</span></h2>
          <p class="section-lead mx-auto" style="max-width:600px;">
            Guiding New Arts, Commerce and Science College, Parner with academic integrity and rural commitment.
          </p>
        </div>

        <div class="row g-4">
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
                  <p class="leader-designation mb-0"><i class="fas fa-user-tie me-1"></i> ${escapeHtml(principal.designation)}</p>
                </div>
              </div>
              <div class="leader-card-footer">
                <p class="small text-secondary mb-3">${escapeHtml(principal.message)}</p>
                <a href="#/administration" class="fw-bold text-orange text-decoration-none small">Administration &amp; Full Profile <i class="fas fa-arrow-right ms-1"></i></a>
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
                  <span class="leader-role-tag">Vice-Principal &amp; IQAC</span>
                  <h4 class="leader-name">${escapeHtml(vicePrincipal.name)}</h4>
                  <p class="leader-qual mb-1">${escapeHtml(vicePrincipal.qualification)}</p>
                  <p class="leader-designation mb-0"><i class="fas fa-flask me-1"></i> ${escapeHtml(vicePrincipal.designation)}</p>
                </div>
              </div>
              <div class="leader-card-footer">
                <p class="small text-secondary mb-2">${escapeHtml(vicePrincipal.message)}</p>
                <p class="small text-muted mb-2"><i class="fas fa-info-circle me-1"></i>Note: Official 2023 staff directory lists Dr. Dilip Raosaheb Thube; confirm current office holder with the college office.</p>
                <a href="#/administration" class="fw-bold text-orange text-decoration-none small">View Administration Details <i class="fas fa-arrow-right ms-1"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- NOTICES & KEY FEATURES -->
    <section class="section notice-bg">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-6">
            <span class="section-tag">Latest Updates</span>
            <h3 class="section-heading" style="font-size:30px;">Notices &amp; <span>Announcements</span></h3>
            <div class="clean-card mt-3">
              ${activeNotices
                .map(
                  (n) => `
                <div class="notice-item">
                  <div class="notice-date">${escapeHtml(n.academicYear)}</div>
                  <div>
                    <div class="fw-semibold small text-dark">
                      ${escapeHtml(n.title)}
                      ${n.isNew ? '<span class="notice-new ms-1">NEW</span>' : ''}
                    </div>
                    <div class="small text-muted mt-1">${escapeHtml(n.description)}</div>
                  </div>
                </div>
              `
                )
                .join('')}
              <div class="mt-3 text-center">
                <a href="#/notices" class="btn btn-primary-orange rounded-pill px-4 btn-sm fw-bold">View All Notices &amp; Downloads</a>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <span class="section-tag">Digital Campus</span>
            <h3 class="section-heading" style="font-size:30px;">Campus <span>Ecosystem</span></h3>
            <div class="row g-3 mt-1">
              <div class="col-sm-6">
                <div class="prog-card">
                  <div class="prog-card-icon" style="background:linear-gradient(135deg,#e85d04,#c44d00);"><i class="fas fa-award"></i></div>
                  <h6 class="fw-bold">NAAC A++ (Cycle 4)</h6>
                  <p class="small text-secondary mb-2">3.54 CGPA accreditation valid until 10 April 2028.</p>
                  <a href="#/iqac" class="small fw-bold text-orange text-decoration-none">IQAC &amp; Reports →</a>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="prog-card">
                  <div class="prog-card-icon" style="background:linear-gradient(135deg,#0d7377,#135867);"><i class="fas fa-robot"></i></div>
                  <h6 class="fw-bold">ATHEN AI Companion</h6>
                  <p class="small text-secondary mb-2">Instant answers on admissions, fees, courses, and staff.</p>
                  <button type="button" class="btn btn-link p-0 small fw-bold text-orange text-decoration-none" onclick="window.openAthenAssistant && window.openAthenAssistant()">Open ATHEN →</button>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="prog-card">
                  <div class="prog-card-icon" style="background:linear-gradient(135deg,#7c3aed,#5b21b6);"><i class="fas fa-graduation-cap"></i></div>
                  <h6 class="fw-bold">Scholarships &amp; Hostels</h6>
                  <p class="small text-secondary mb-2">EBC/FEG/Scholarship support, Earn &amp; Learn, Boys' &amp; Girls' Hostels.</p>
                  <a href="#/students" class="small fw-bold text-orange text-decoration-none">Students Corner →</a>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="prog-card">
                  <div class="prog-card-icon" style="background:linear-gradient(135deg,#059669,#10b981);"><i class="fas fa-search"></i></div>
                  <h6 class="fw-bold">Campus Directory &amp; Search</h6>
                  <p class="small text-secondary mb-2">Search across 19 departments, 131 directory staff &amp; documents.</p>
                  <a href="#/search" class="small fw-bold text-orange text-decoration-none">Search Website →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section text-center text-white">
      <div class="container">
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(26px,3.8vw,44px);font-weight:800;" class="mb-3">
          Begin Your Academic Journey at NACSCP Parner
        </h2>
        <p class="mx-auto mb-4" style="max-width:600px;opacity:.9;">
          Explore 2026-27 admissions, official fee charts, departments, and campus support services — or ask ATHEN anytime.
        </p>
        <div class="d-flex justify-content-center flex-wrap gap-3">
          <a href="https://nacparner.vriddhionline.com/" target="_blank" rel="noopener noreferrer" class="cta-btn bg-white text-orange">
            <i class="fas fa-user-graduate"></i> Online Admission Portal
          </a>
          <a href="#/contact" class="cta-btn cta-btn-outline">
            <i class="fas fa-phone"></i> Contact College Office
          </a>
        </div>
      </div>
    </section>
  `;
}
