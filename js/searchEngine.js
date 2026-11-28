/**
 * Independent client-side Website Search Engine across pages, departments,
 * staff, courses, fees, notices, documents, and FAQs.
 */
import { loadAllDatasets } from './dataStore.js';

const STATIC_PAGES = [
  { title: 'Home — NACSCP Digital Campus', route: '#/home', category: 'Page', summary: 'Overview, NAAC A++ Cycle 4, leadership, programmes, and notices.' },
  { title: 'About Parent Institution (AJMVPS)', route: '#/about-institution', category: 'About Us', summary: 'Ahmednagar Jilha Maratha Vidya Prasarak Samaj founded in 1918.' },
  { title: 'About College', route: '#/about-college', category: 'About Us', summary: 'Established 1977, Science 1992, Parner heritage, SPPU affiliation, UGC 2(f)/12(B).' },
  { title: 'Vision, Mission & Objectives', route: '#/vision-mission', category: 'About Us', summary: 'Social development through quality education to rural youth.' },
  { title: 'Perspective Plan', route: '#/perspective-plan', category: 'About Us', summary: 'Strategic roadmap aligned with NEP-2020, research, and infrastructure.' },
  { title: 'Organogram', route: '#/organogram', category: 'About Us', summary: 'Institutional governance hierarchy from AJMVPS to departments.' },
  { title: 'RUSA', route: '#/rusa', category: 'About Us', summary: 'Rashtriya Uchchatar Shiksha Abhiyan infrastructure and quality funding.' },
  { title: 'Campus Infrastructure', route: '#/infrastructure', category: 'About Us', summary: 'Administrative block, science block, Tagore Bhavan, library, hostels, ICT.' },
  { title: 'Campus Gallery', route: '#/gallery', category: 'About Us', summary: 'Photographs of campus buildings, labs, gardens, and student life.' },
  { title: 'Administration & Leadership', route: '#/administration', category: 'Administration', summary: 'Principal Desk, Vice-Principal Desk, CDC, Statutory Cells, Committees, Finance.' },
  { title: 'Staff Directory (Teaching & Admin)', route: '#/staff', category: 'Administration', summary: 'Searchable directory of 131 published teaching and administrative staff.' },
  { title: 'IQAC & NAAC Accreditation', route: '#/iqac', category: 'IQAC', summary: 'NAAC Cycle 1–4 history, A++ 3.54 CGPA, AQAR, SSR, NIRF, NEP-2020, Best Practices.' },
  { title: 'Academics, Programmes & Research', route: '#/academics', category: 'Academics', summary: 'Academic Calendar, UG, PG, Ph.D. research centres, certificate courses, TLP, IIC.' },
  { title: 'Academic Departments', route: '#/departments', category: 'Departments', summary: 'All 19 departments across Arts, Science, Commerce, B.Voc, Library & Sports.' },
  { title: 'Examination Cell', route: '#/examination', category: 'Examination', summary: 'Exam schedules, internal evaluation, SPPU exams, previous papers, grievance.' },
  { title: 'Students Corner & Admissions 2026-27', route: '#/students', category: 'Students Corner', summary: 'Vriddhi online admission portal, ABC ID, scholarships, hostels, Deeksharambh, Earn & Learn.' },
  { title: 'Fee Structure 2026-27 (UG & PG)', route: '#/fees', category: 'Fees', summary: 'Official UG and PG fee charts for 2026-27 across all programmes.' },
  { title: 'Career Guidance & Placement Cell', route: '#/placement', category: 'Students Corner', summary: 'Career guidance, workshops, competitive exam support, and historical CS placement note.' },
  { title: 'Extension & Support Services', route: '#/extension', category: 'Extension', summary: 'NSS, NCC, Women Empowerment, Board of Student Development, Health Centre.' },
  { title: 'Notices, Events & Downloads', route: '#/notices', category: 'Notices', summary: 'Latest notices, annual campus events, and official document links.' },
  { title: 'Alumni Association', route: '#/alumni', category: 'Other', summary: 'Maji Vidhyarthi Sangh objectives and alumni registration form.' },
  { title: 'Contact Us, RTI, Tenders & FAQ', route: '#/contact', category: 'Contact', summary: 'Address, phone 02488-221537, email nascpar@rediffmail.com, RTI, tenders, FAQs.' },
];

export async function runSiteSearch(query) {
  const clean = String(query || '').trim().toLowerCase();
  if (!clean) return [];

  const tokens = clean.split(/\s+/).filter(Boolean);
  const data = await loadAllDatasets();
  const results = [];

  function matches(text) {
    const lower = String(text || '').toLowerCase();
    return tokens.every((t) => lower.includes(t));
  }

  for (const page of STATIC_PAGES) {
    if (matches(`${page.title} ${page.category} ${page.summary}`)) {
      results.push(page);
    }
  }

  for (const dept of data.departments.departments || []) {
    if (matches(`${dept.name} ${dept.faculty} ${dept.overview} ${(dept.programmes || []).join(' ')}`)) {
      results.push({
        title: dept.name,
        route: `#/department/${dept.slug}`,
        category: `Department (${dept.faculty})`,
        summary: dept.overview,
      });
    }
  }

  for (const prog of data.courses.programmes || []) {
    if (matches(`${prog.name} ${prog.level} ${prog.faculty} ${(prog.specializations || []).join(' ')}`)) {
      results.push({
        title: `${prog.name} (${prog.level})`,
        route: '#/academics',
        category: 'Course / Programme',
        summary: `${(prog.specializations || []).join(', ')} — ${prog.eligibility}`,
      });
    }
  }

  const allStaff = [
    ...(data.staff.teaching || []).map((s) => ({ ...s, group: 'Teaching Staff' })),
    ...(data.staff.administrative || []).map((s) => ({ ...s, group: 'Administrative Staff' })),
  ];
  for (const s of allStaff) {
    if (matches(`${s.name} ${s.designation || ''} ${s.department || ''} ${s.published_qualification || ''}`)) {
      results.push({
        title: s.name,
        route: '#/staff',
        category: s.group,
        summary: `${s.designation || 'Staff'}${s.department ? ` · ${s.department}` : ''}`,
      });
    }
  }

  for (const notice of data.notices.notices || []) {
    if (matches(`${notice.title} ${notice.category} ${notice.description}`)) {
      results.push({
        title: notice.title,
        route: '#/notices',
        category: `Notice (${notice.academicYear})`,
        summary: notice.description,
      });
    }
  }

  for (const doc of data.documents.documents || []) {
    if (matches(`${doc.title} ${doc.category} ${doc.academicYear}`)) {
      results.push({
        title: doc.title,
        route: '#/notices',
        category: `Document (${doc.fileType})`,
        summary: `${doc.category} · ${doc.verificationStatus}`,
        externalUrl: doc.url,
      });
    }
  }

  return results.slice(0, 60);
}
