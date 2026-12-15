// src/data/routesManifest.js
// Centralized route manifest for Vite React SSG and Sitemap generation

export const STATIC_ROUTES = [
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/about", priority: 0.9, changefreq: "monthly" },
  { path: "/projects", priority: 0.9, changefreq: "weekly" },
  { path: "/experience", priority: 0.9, changefreq: "monthly" },
  { path: "/achievements", priority: 0.9, changefreq: "monthly" },
  { path: "/certificates", priority: 0.8, changefreq: "monthly" },
  { path: "/contact", priority: 0.9, changefreq: "monthly" },
];

export const PROJECT_SLUGS = [
  "terastani",
  "databank",
  "richobahari",
  "kepk",
  "ruangtumbuh",
  "fitsmart",
  "semua-bisa",
  "delifood",
  "ai-ticket-manager",
  "attendance-app",
  "qr-scanner",
  "news-app",
  "quran-app",
  "pusakaku",
  "javaisland",
  "idncourse",
  "coffeee-shop",
  "mystyle",
];

export const TEACHING_SLUGS = [
  "sma-lazuardi-gcs-web-development-instructor",
  "hajrabyadl-web-development-instructor",
  "smpn-45-app-development-instructor",
  "smp-ins-depok-app-development-instructor",
  "semut-semut-the-natural-school-game-development-instructor",
  "al-anshar-app-design-instructor",
  "mts-yasmine-design-instructor",
  "al-anshar-game-development-instructor",
  "griyya-sunnah-game-development-instructor",
];

export const LEADERSHIP_SLUGS = [
  "singapore-malaysia-thailand-backpacker-3-country",
  "idn-student-council-event-division-leader",
  "barmus-voluntrip-volunteer-event-organizer",
  "pt-intisel-semarang-business-life-survival",
  "it-fest-2025-competition-event-coordinator",
  "idn-boarding-school-live-in-rural-immersion",
];

export const EXPERIENCE_SLUGS = [
  // Work
  "pt-ardyanda-digital-inovasi-full-stack-developer-internship",
  "cv-richo-bahari-frontend-developer-freelance",
  "pt-intisel-prodaktifakom-full-stack-engineer-freelance",
  "universitas-muhammadiyah-jakarta-full-stack-engineer-contract",
  // Teaching
  ...TEACHING_SLUGS,
  // Leadership & Community
  ...LEADERSHIP_SLUGS,
];

export const ACHIEVEMENT_SLUGS = [
  "2nd-place-national-web-design-competition-pnbitc",
  "1st-place-national-web-design-competition",
  "finalist-national-web-dev-competition",
  "best-poster-award-idul-adha-festival",
];

export const CERTIFICATE_SLUGS = [
  "one-million-prompters",
  "adbi-cybersecurity",
  "nasa-open-science-essentials",
  "ai-in-society-ethics-leadership-and-the-road-ahead",
  "2nd-place-national-web-design-competition-pnbitc",
  "english-proficiency-assessment",
  "idn-student-council-event-division-leader",
  "coding-camp-full-stack-developer",
  "frontend-web-developer",
  "cs50-introduction-to-computer-science",
  "cerdas-cermat-apbn",
  "1st-place-national-web-design-competition-icomfest",
  "belajar-membuat-aplikasi-web-dengan-react",
  "dasar-prompt-engineering",
  "cloud-practitioner-essentials",
  "belajar-membuat-aplikasi-back-end",
  "belajar-dasar-pemrograman-javascript",
  "belajar-dasar-pemrograman-web",
  "belajar-dasar-data-analyst",
  "belajar-dasar-git-dengan-github",
  "python-fundamentals",
  "memulai-pemrograman-dengan-python",
  "meniti-karier-sebagai-software-developer",
  "artificial-intelligence-basics",
  "google-developer-groups-participant",
  "memulai-pemrograman-dengan-c",
  "dasar-ui-ux-design",
  "pengenalan-ke-logika-pemrograman",
  "pemrograman-dasar-c",
  "graphic-design-fundamentals",
  "financial-literacy-fundamentals",
  "universitas-yarsi-muharram-poster-competition",
];

export const PUBLICATION_SLUGS = [
  "buku-membuat-game-tanpa-coding",
  "buku-membuat-website-dengan-framework",
];

export function getAllRoutes() {
  return [
    ...STATIC_ROUTES.map((r) => r.path),
    ...PROJECT_SLUGS.map((slug) => `/projects/${slug}`),
    ...PUBLICATION_SLUGS.map((slug) => `/publications/${slug}`),
    ...EXPERIENCE_SLUGS.map((slug) => `/experience/${slug}`),
    ...TEACHING_SLUGS.map((slug) => `/teaching/${slug}`),
    ...LEADERSHIP_SLUGS.map((slug) => `/leadership/${slug}`),
    ...ACHIEVEMENT_SLUGS.map((slug) => `/achievements/${slug}`),
    ...CERTIFICATE_SLUGS.map((slug) => `/certificates/${slug}`),
  ];
}
