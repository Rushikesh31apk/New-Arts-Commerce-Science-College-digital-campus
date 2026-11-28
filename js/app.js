import { initAthenWidget } from './athenWidget.js';
import { loadAllDatasets } from './dataStore.js';
import { escapeHtml } from './uiComponents.js';
import { renderHomeView } from './views/homeView.js';
import {
  renderAboutCollegeView,
  renderAboutInstitutionView,
  renderGalleryView,
  renderInfrastructureView,
  renderOrganogramView,
  renderPerspectivePlanView,
  renderRusaView,
  renderVisionMissionView,
} from './views/aboutViews.js';
import {
  bindStaffDirectoryEvents,
  renderAdministrationView,
  renderIqacView,
  renderStaffDirectoryView,
} from './views/adminIqacViews.js';
import {
  renderAcademicsView,
  renderDepartmentDetailView,
  renderDepartmentsHubView,
} from './views/academicsDeptViews.js';
import {
  renderExaminationView,
  renderExtensionView,
  renderFeesView,
  renderPlacementView,
  renderStudentsCornerView,
} from './views/examStudentViews.js';
import {
  bindAlumniFormEvents,
  bindSearchViewEvents,
  renderAlumniView,
  renderContactView,
  renderNotFoundView,
  renderNoticesView,
  renderPolicyView,
  renderSearchView,
  renderSitemapView,
} from './views/utilityViews.js';

const ROUTE_META = {
  home: { title: 'NACSCP Digital Campus — New Arts, Commerce and Science College, Parner', desc: 'Official digital campus of New Arts, Commerce and Science College, Parner (NAAC A++, 3.54 CGPA, SPPU Affiliated) with ATHEN AI Assistant.' },
  'about-institution': { title: 'About Institution (AJMVPS) | NACSCP', desc: 'Ahmednagar Jilha Maratha Vidya Prasarak Samaj (AJMVPS), parent trust founded in 1918.' },
  'about-college': { title: 'About College | NACSCP Parner', desc: 'Established 1977, affiliated to Savitribai Phule Pune University, UGC 2(f)/12(B), NAAC A++.' },
  'vision-mission': { title: 'Vision, Mission & Objectives | NACSCP', desc: 'Institutional vision, mission, and student-centric objectives.' },
  'perspective-plan': { title: 'Perspective Plan | NACSCP', desc: 'Five-year strategic development roadmap aligned with IQAC and NEP-2020.' },
  organogram: { title: 'Organogram | NACSCP', desc: 'Governance and institutional hierarchy of New Arts, Commerce and Science College, Parner.' },
  rusa: { title: 'RUSA | NACSCP Parner', desc: 'Rashtriya Uchchatar Shiksha Abhiyan quality and infrastructure initiatives.' },
  infrastructure: { title: 'Campus Infrastructure | NACSCP', desc: '11.4-acre campus buildings, science & computer labs, library, and hostels.' },
  gallery: { title: 'Campus Gallery | NACSCP', desc: 'Photographs of New Arts, Commerce and Science College, Parner.' },
  administration: { title: 'Administration & Leadership | NACSCP', desc: 'Principal Desk, Vice-Principal Desk, Statutory Cells, Committees, and Governance.' },
  staff: { title: 'Staff Directory | NACSCP', desc: 'Searchable directory of teaching and administrative staff.' },
  iqac: { title: 'IQAC & NAAC A++ | NACSCP', desc: 'NAAC Cycles 1-4, A++ (3.54 CGPA), AQAR, SSR, NIRF, NEP-2020, and Best Practices.' },
  academics: { title: 'Academics & Programmes | NACSCP', desc: 'UG, PG, Ph.D. research centres, certificate courses, and academic calendar.' },
  departments: { title: 'Departments (19) | NACSCP', desc: 'Arts, Science, Commerce, B.Voc., Library, and Physical Education departments.' },
  examination: { title: 'Examination Cell | NACSCP', desc: 'Examination schedules, evaluation policy, SPPU exams, and grievance support.' },
  students: { title: 'Students Corner & Admissions 2026-27 | NACSCP', desc: 'Online Vriddhi portal, ABC ID, scholarships, hostels, Deeksharambh, and Earn & Learn.' },
  fees: { title: '2026-27 Fee Charts | NACSCP', desc: 'Official UG and PG fee charts for academic year 2026-27.' },
  placement: { title: 'Placement Cell | NACSCP', desc: 'Career Guidance and Placement Cell services and historical placement notes.' },
  extension: { title: 'Extension Services (NSS / NCC) | NACSCP', desc: 'NSS, NCC, Women Empowerment, Board of Student Development, and Health Centre.' },
  notices: { title: 'Notices, Events & Downloads | NACSCP', desc: 'Official announcements, annual events, and college document repository.' },
  alumni: { title: 'Alumni Association | NACSCP', desc: 'Maji Vidhyarthi Sangh objectives and alumni registration.' },
  contact: { title: 'Contact Us, RTI & FAQ | NACSCP', desc: 'Official college contact info, RTI disclosures, tenders, and FAQs.' },
  search: { title: 'Search Digital Campus | NACSCP', desc: 'Search pages, departments, staff, courses, notices, and documents.' },
  sitemap: { title: 'Sitemap | NACSCP', desc: 'Complete navigation index for NACSCP Digital Campus.' },
  privacy: { title: 'Privacy Policy | NACSCP', desc: 'Privacy policy for NACSCP Digital Campus and ATHEN.' },
  accessibility: { title: 'Accessibility Statement | NACSCP', desc: 'Accessibility standards and keyboard support.' },
};

function parseRoute() {
  const rawHash = window.location.hash || '#/home';
  const cleaned = rawHash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = cleaned.split('?');
  const path = (pathPart || 'home').replace(/\/+$/, '');
  const params = new URLSearchParams(queryPart || '');
  return { path, params };
}

function updateSeo(routeKey, customTitle = null) {
  const meta = ROUTE_META[routeKey] || {
    title: customTitle || 'NACSCP Digital Campus',
    desc: 'Official digital campus of New Arts, Commerce and Science College, Parner.',
  };
  document.title = customTitle || meta.title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) {
    descEl.setAttribute('content', meta.desc);
  }
}

function populateTicker(noticesData) {
  const track = document.getElementById('tickerTrack');
  if (!track) return;
  const items = (noticesData.notices || []).filter((n) => !n.isHistorical);
  const tickerHtml = items
    .map((n) => `<a class="ticker-item" href="#/notices">${escapeHtml(n.title)} (${escapeHtml(n.academicYear)})</a>`)
    .join('');
  // Duplicate once for continuous marquee loop
  track.innerHTML = tickerHtml + tickerHtml;
}

function closeMobileMenu() {
  const navCollapse = document.getElementById('navbarNav');
  if (navCollapse && navCollapse.classList.contains('show') && window.bootstrap?.Collapse) {
    const instance = window.bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false });
    instance.hide();
  }
}

function updateActiveNav(path) {
  document.querySelectorAll('#navbarNav .nav-link').forEach((el) => {
    const href = el.getAttribute('href') || '';
    const isHome = path === 'home' && href === '#/home';
    el.classList.toggle('active', isHome);
  });
}

async function renderCurrentRoute(data) {
  const main = document.getElementById('main-content');
  if (!main) return;

  const { path, params } = parseRoute();
  let html = '';
  let routeKey = path;
  let customTitle = null;

  if (path === '' || path === 'home') {
    routeKey = 'home';
    html = renderHomeView(data);
  } else if (path === 'about-institution') {
    html = renderAboutInstitutionView(data);
  } else if (path === 'about-college') {
    html = renderAboutCollegeView(data);
  } else if (path === 'vision-mission') {
    html = renderVisionMissionView(data);
  } else if (path === 'perspective-plan') {
    html = renderPerspectivePlanView(data);
  } else if (path === 'organogram') {
    html = renderOrganogramView(data);
  } else if (path === 'rusa') {
    html = renderRusaView(data);
  } else if (path === 'infrastructure') {
    html = renderInfrastructureView(data);
  } else if (path === 'gallery') {
    html = renderGalleryView(data);
  } else if (path === 'administration') {
    html = renderAdministrationView(data);
  } else if (path === 'staff') {
    html = renderStaffDirectoryView(data);
  } else if (path === 'iqac') {
    html = renderIqacView(data);
  } else if (path === 'academics') {
    html = renderAcademicsView(data);
  } else if (path === 'departments') {
    html = renderDepartmentsHubView(data);
  } else if (path.startsWith('department/')) {
    const slug = path.slice('department/'.length);
    const deptHtml = renderDepartmentDetailView(data, slug);
    if (deptHtml) {
      html = deptHtml;
      const dept = (data.departments.departments || []).find((d) => d.slug === slug);
      customTitle = dept ? `${dept.name} | NACSCP Parner` : null;
    } else {
      html = renderNotFoundView(path);
    }
  } else if (path === 'examination') {
    html = renderExaminationView(data);
  } else if (path === 'students') {
    html = renderStudentsCornerView(data);
  } else if (path === 'fees') {
    html = renderFeesView(data);
  } else if (path === 'placement') {
    html = renderPlacementView(data);
  } else if (path === 'extension') {
    html = renderExtensionView(data);
  } else if (path === 'notices') {
    html = renderNoticesView(data);
  } else if (path === 'alumni') {
    html = renderAlumniView(data);
  } else if (path === 'contact') {
    html = renderContactView(data);
  } else if (path === 'search') {
    html = renderSearchView(params.get('q') || '');
  } else if (path === 'sitemap') {
    html = renderSitemapView(data);
  } else if (path === 'privacy') {
    html = renderPolicyView('privacy');
  } else if (path === 'accessibility') {
    html = renderPolicyView('accessibility');
  } else {
    html = renderNotFoundView(path);
    customTitle = 'Page Not Found | NACSCP';
  }

  main.innerHTML = html;
  updateSeo(routeKey, customTitle);
  updateActiveNav(path);
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Bind route-specific interactive handlers
  if (path === 'staff') bindStaffDirectoryEvents();
  if (path === 'alumni') bindAlumniFormEvents(data.contact.email);
  if (path === 'search') await bindSearchViewEvents(params.get('q') || '');
}

async function bootstrap() {
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('show', window.scrollY > 300);
    });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mount ATHEN globally on every page
  initAthenWidget();

  try {
    const data = await loadAllDatasets();
    populateTicker(data.notices);
    await renderCurrentRoute(data);
    window.addEventListener('hashchange', () => renderCurrentRoute(data));
  } catch (err) {
    console.error('Failed to initialize NACSCP Digital Campus:', err);
    const main = document.getElementById('main-content');
    if (main) {
      main.innerHTML = `<div class="container py-5"><div class="alert alert-danger">Unable to load college data. Please refresh the page.</div></div>`;
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
