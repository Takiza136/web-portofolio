import type { Lang } from "../context/LanguageContext";

export interface BilingualText {
  en: string;
  id: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: BilingualText;
  year: string;
  role: BilingualText;
  summary: BilingualText;
  problem: BilingualText;
  solution: BilingualText;
  highlights: { en: string[]; id: string[] };
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  note?: BilingualText;
}

export interface TimelineItem {
  id: string;
  track: "work" | "education";
  organization: string;
  role: BilingualText;
  period: BilingualText;
  location: string;
  badge: BilingualText;
  summary: BilingualText;
  bullets: { en: string[]; id: string[] };
}

export function t(value: BilingualText, lang: Lang): string {
  return value[lang];
}

export const SITE_URL = "https://web-portofolio-indol.vercel.app";

export const PROFILE = {
  name: "Taqiyuddin Dzaky",
  handle: "Takiza",
  role: {
    en: "Software Developer & Information Systems Student",
    id: "Software Developer & Mahasiswa Sistem Informasi",
  },
  location: "Pekanbaru, Indonesia",
  availability: {
    en: "Open to software engineering roles & collaborations",
    id: "Terbuka untuk peluang software engineering & kolaborasi",
  },
  heroLead: {
    en: "I build",
    id: "Saya membangun",
  },
  heroHighlight: {
    en: "clean web apps",
    id: "aplikasi web",
  },
  heroTail: {
    en: ", AI developer tools, and applied ML systems.",
    id: ", developer tools AI, dan sistem machine learning.",
  },
  tagline: {
    en: "Final-year Information Systems student at Universitas Riau focused on fast, maintainable web software—from zero-dependency developer CLIs to full-stack apps and deep learning pipelines.",
    id: "Mahasiswa tingkat akhir Sistem Informasi di Universitas Riau yang fokus membangun perangkat lunak web cepat dan rapi—dari CLI developer tanpa dependency hingga aplikasi full-stack dan pipeline deep learning.",
  },
  email: "takizalongzuoya@gmail.com",
  github: "https://github.com/Takiza136",
  linkedin: "https://www.linkedin.com/in/muhammad-taqiyuddin-dzaky-71716b246/",
  avatar: "/profile.jpg",
};

export const SNAPSHOT_ITEMS: {
  label: BilingualText;
  value: BilingualText;
  href?: string;
}[] = [
  {
    label: { en: "Currently", id: "Fokus saat ini" },
    value: {
      en: "Undergraduate Thesis (CNN) & weekly open-source tools",
      id: "Skripsi S1 (CNN) & rilis open-source mingguan",
    },
  },
  {
    label: { en: "Latest release", id: "Rilis terbaru" },
    value: {
      en: "deslop-id v1.0 — Indonesian AI writing detector",
      id: "deslop-id v1.0 — Detektor gaya tulisan AI Indonesia",
    },
    href: "https://deslop-id.vercel.app",
  },
  {
    label: { en: "Experience", id: "Pengalaman" },
    value: {
      en: "Government Support Intern · PT Telkom Indonesia",
      id: "Government Support Intern · PT Telkom Indonesia",
    },
  },
  {
    label: { en: "Academic", id: "Akademik" },
    value: {
      en: "Universitas Riau · Pekanbaru · GPA 3.72",
      id: "Universitas Riau · Pekanbaru · IPK 3,72",
    },
  },
];

export const SKILLS: string[] = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Laravel",
  "Python",
  "Android Studio",
  "n8n",
  "PostgreSQL",
  "Oracle SQL",
  "Node.js",
  "Git",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "deslop-id",
    index: "01",
    title: "deslop-id",
    category: {
      en: "Developer Tool & Agent Skill",
      id: "Developer Tool & Agent Skill",
    },
    year: "2026",
    role: {
      en: "Creator · Full-Stack & Tooling",
      id: "Pembuat · Full-Stack & Tooling",
    },
    summary: {
      en: "Indonesian AI-writing detector and cleaner shipped as a zero-dependency Node.js CLI, reusable Agent Skill (SKILL.md), and client-side web playground.",
      id: "Detektor dan pembersih gaya tulisan AI ('AI slop') khusus Bahasa Indonesia dalam bentuk CLI Node.js 0-dependency, Agent Skill (SKILL.md), dan web playground lokal.",
    },
    problem: {
      en: "Existing AI-writing humanizer skills target English clichés ('delve', 'tapestry') and miss distinctly Indonesian LLM patterns found in university theses, articles, and everyday drafts.",
      id: "Skill pembersih tulisan AI yang populer hanya menyasar klise bahasa Inggris ('delve', 'tapestry') dan tidak menangkap pola khas output LLM Bahasa Indonesia di skripsi maupun artikel.",
    },
    solution: {
      en: "Built a single-source-of-truth rule engine (54 patterns across 6 categories) shared identically by a zero-dependency Node CLI, a SKILL.md agent workflow, and a zero-API browser playground.",
      id: "Membangun satu mesin aturan terpusat (54 pola dalam 6 kategori) yang dipakai bersama secara identik oleh CLI Node.js tanpa dependency, alur SKILL.md, dan web playground tanpa API key.",
    },
    highlights: {
      en: [
        "54 curated Indonesian AI-slop rules across 3 writing modes (Academic, Article, Casual)",
        "Inline LanguageTool-style popover with 1-click Quick Replace, phrase removal, and Ctrl+Z undo",
        "Auto-save draft to localStorage, Markdown file upload/export, and 11 automated unit tests",
      ],
      id: [
        "54 pola AI slop Bahasa Indonesia terkurasi untuk 3 mode penulisan (Akademik, Artikel, Santai)",
        "Popover interaktif ala LanguageTool dengan Quick Replace 1-klik, hapus frasa, dan Undo (Ctrl+Z)",
        "Auto-save draft di localStorage, unggah/unduh berkas Markdown, dan 11 unit test otomatis",
      ],
    },
    tags: ["TypeScript", "React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://deslop-id.vercel.app",
    repoUrl: "https://github.com/Takiza136/deslop-id",
  },
  {
    id: "skripsi-paddy",
    index: "02",
    title: "Paddy Leaf Disease Classifier",
    category: {
      en: "Undergraduate Thesis · Applied ML",
      id: "Skripsi S1 · Applied Machine Learning",
    },
    year: "2026",
    role: {
      en: "ML Pipeline & Web Frontend",
      id: "Pipeline ML & Frontend Web",
    },
    summary: {
      en: "Convolutional Neural Network system for identifying rice leaf diseases from field photos, paired with a responsive web interface for fast inference testing.",
      id: "Sistem Convolutional Neural Network untuk mengklasifikasikan penyakit daun padi dari foto lapangan, dilengkapi antarmuka web responsif untuk pengujian inferensi cepat.",
    },
    problem: {
      en: "Late visual identification of rice leaf diseases leads to preventable crop loss, while heavy desktop ML notebooks are impractical for quick field demonstrations.",
      id: "Keterlambatan identifikasi visual penyakit daun padi memicu risiko penurunan hasil panen, sedangkan notebook ML lokal sulit diuji langsung di lapangan.",
    },
    solution: {
      en: "Trained a multi-class CNN classifier in Python and exposed prediction results through a clean web frontend deployed on Vercel so leaf images can be tested from any browser.",
      id: "Melatih model klasifikasi CNN multi-kelas dengan Python dan menghubungkannya ke antarmuka web ringan di Vercel agar citra daun dapat diuji langsung dari browser.",
    },
    highlights: {
      en: [
        "End-to-end preprocessing, training, and evaluation workflow for multi-class paddy leaf datasets",
        "Browser-based image upload with structured disease label and confidence score output",
        "Decoupled ML backend and Vercel-hosted frontend for lightweight demonstration",
      ],
      id: [
        "Alur prapemrosesan, pelatihan, dan evaluasi model CNN multi-kelas untuk citra daun padi",
        "Unggah gambar langsung di browser dengan tampilan label penyakit dan skor keyakinan",
        "Arsitektur terpisah antara backend ML dan frontend Vercel untuk demo yang ringan",
      ],
    },
    tags: ["Python", "CNN", "Web Frontend", "Vercel"],
    liveUrl: "https://skripsipaddy-frontend.vercel.app",
    repoUrl: "https://github.com/Takiza136/Skripsi_paddy",
  },
  {
    id: "web-desa",
    index: "03",
    title: "Village Information Portal",
    category: {
      en: "Full-Stack Web Application",
      id: "Aplikasi Web Full-Stack",
    },
    year: "2026",
    role: {
      en: "Full-Stack Developer",
      id: "Full-Stack Developer",
    },
    summary: {
      en: "Public information portal and administrative dashboard designed for village-level digital announcements, profiles, and community service workflows.",
      id: "Portal informasi publik dan dasbor administrasi untuk layanan digital tingkat desa, pengumuman warga, dan pengelolaan data profil desa.",
    },
    problem: {
      en: "Village offices frequently rely on scattered static documents and manual notice boards, making public announcements and profile data difficult for residents to access.",
      id: "Informasi dan pengumuman di tingkat desa sering tersebar secara manual sehingga warga kesulitan mengakses profil maupun layanan publik secara cepat.",
    },
    solution: {
      en: "Built a structured Laravel Blade application with clear public-facing pages and organized content sections tailored for fast loading on mobile connections.",
      id: "Membangun aplikasi Laravel Blade terstruktur dengan halaman publik yang rapi dan ringan diakses melalui perangkat seluler warga.",
    },
    highlights: {
      en: [
        "Server-rendered Laravel Blade views styled for readability across desktop and mobile",
        "Organized public profile, service announcements, and administrative information layout",
        "Deployed publicly on Vercel for easy stakeholder preview and review",
      ],
      id: [
        "Tampilan Laravel Blade yang ringan dan nyaman dibaca di desktop maupun ponsel",
        "Struktur halaman profil desa, pengumuman layanan, dan informasi publik yang terorganisasi",
        "Dipublikasikan langsung di Vercel untuk memudahkan pratinjau oleh pengguna",
      ],
    },
    tags: ["Laravel", "Blade", "PHP", "Tailwind CSS"],
    liveUrl: "https://web-desa-omega.vercel.app",
    repoUrl: "https://github.com/Takiza136/Web-Desa",
  },
  {
    id: "android-workflow-lab",
    index: "04",
    title: "Android & Workflow Automation Lab",
    category: {
      en: "Coursework & Backend Explorations",
      id: "Eksplorasi Akademik & Backend",
    },
    year: "2025",
    role: {
      en: "Mobile & Automation Builder",
      id: "Pengembang Mobile & Otomatisasi",
    },
    summary: {
      en: "Collection of academic builds and technical experiments covering native Android apps in Android Studio, multi-step API automation with n8n, and Laravel backend patterns.",
      id: "Kumpulan proyek kuliah dan eksplorasi teknis mencakup aplikasi Android native di Android Studio, otomatisasi API multi-tahap dengan n8n, dan pola backend Laravel.",
    },
    problem: {
      en: "Mastering production software requires hands-on practice across mobile clients, asynchronous webhook workflows, and relational database design beyond standard web pages.",
      id: "Penguasaan rekayasa perangkat lunak menuntut praktik langsung lintas platform—mulai dari aplikasi mobile, alur webhook otomatis, hingga desain basis data relasional.",
    },
    solution: {
      en: "Built targeted local prototypes in Android Studio (Java/Kotlin), self-hosted n8n API pipelines, and relational SQL schemas to test real-world integration patterns.",
      id: "Membangun prototipe lokal di Android Studio (Java/Kotlin), alur API di n8n, dan skema SQL relasional untuk menguji pola integrasi nyata.",
    },
    highlights: {
      en: [
        "Native Android UI & lifecycle coursework projects built with Android Studio & JDK",
        "Multi-stage webhook and third-party API automation prototypes using n8n",
        "Relational database modeling and query optimization with Oracle SQL & PostgreSQL",
      ],
      id: [
        "Proyek kuliah aplikasi Android native menggunakan Android Studio & JDK",
        "Prototipe otomatisasi webhook dan integrasi API pihak ketiga menggunakan n8n",
        "Pemodelan basis data relasional dan optimasi query menggunakan Oracle SQL & PostgreSQL",
      ],
    },
    tags: ["Android Studio", "Kotlin", "n8n", "Laravel"],
    note: {
      en: "Coursework & local builds",
      id: "Proyek kuliah & build lokal",
    },
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "telkom-internship",
    track: "work",
    organization: "PT Telkom Indonesia",
    role: {
      en: "Government Support Intern",
      id: "Government Support Intern",
    },
    period: {
      en: "Aug 2024 — Present",
      id: "Agu 2024 — Sekarang",
    },
    location: "Pekanbaru, Indonesia",
    badge: { en: "Internship", id: "Magang" },
    summary: {
      en: "Supporting technical operations and digital administration for government-sector services in Riau.",
      id: "Mendukung operasional teknis dan administrasi digital untuk layanan sektor pemerintah di Riau.",
    },
    bullets: {
      en: [
        "Assisted daily digital administration and documentation workflows for government-sector accounts.",
        "Helped verify operational records and coordinate infrastructure support tickets with internal teams.",
        "Maintained structured spreadsheets and reporting trackers to keep deliverables accurate and on schedule.",
      ],
      id: [
        "Membantu operasional administrasi digital dan dokumentasi harian untuk akun sektor pemerintah.",
        "Membantu verifikasi data operasional serta koordinasi dukungan teknis bersama tim internal.",
        "Mengelola pelaporan dan pelacakan data terstruktur agar progres kerja tetap akurat dan tepat waktu.",
      ],
    },
  },
  {
    id: "unri-si",
    track: "education",
    organization: "Universitas Riau",
    role: {
      en: "Bachelor's Degree in Information Systems",
      id: "S1 Sistem Informasi",
    },
    period: {
      en: "2022 — Present (Final-Year Thesis)",
      id: "2022 — Sekarang (Skripsi Akhir)",
    },
    location: "Pekanbaru, Indonesia",
    badge: { en: "GPA 3.72", id: "IPK 3,72" },
    summary: {
      en: "Completed all core coursework with a 3.72 GPA; currently finalizing undergraduate thesis on CNN-based paddy leaf disease classification.",
      id: "Menyelesaikan seluruh mata kuliah inti dengan IPK 3,72; saat ini menyelesaikan skripsi tentang klasifikasi penyakit daun padi berbasis CNN.",
    },
    bullets: {
      en: [
        "Core focus: Software Engineering, Web Development, Database Systems (Oracle SQL/PostgreSQL), and Machine Learning.",
        "Thesis research: Deep learning image classification pipeline paired with a browser-accessible web frontend.",
      ],
      id: [
        "Fokus utama: Rekayasa Perangkat Lunak, Pengembangan Web, Sistem Basis Data (Oracle SQL/PostgreSQL), dan Machine Learning.",
        "Riset skripsi: Pipeline klasifikasi citra deep learning yang terhubung ke antarmuka web ringan.",
      ],
    },
  },
];

export const ABOUT = {
  heading: {
    en: "Focused on software that is clear, fast, and genuinely useful.",
    id: "Fokus membangun perangkat lunak yang jelas, cepat, dan benar-benar berguna.",
  },
  paragraphs: {
    en: [
      "I am Taqiyuddin Dzaky, a final-year Information Systems student at Universitas Riau. Most of my recent work sits at the intersection of modern web engineering, lightweight AI developer tools, and applied machine learning for my undergraduate thesis.",
      "I value straightforward architecture over unnecessary complexity—shipping focused tools like deslop-id, full-stack Laravel and Next.js applications, and practical workflow automations.",
    ],
    id: [
      "Saya Taqiyuddin Dzaky, mahasiswa tingkat akhir Sistem Informasi di Universitas Riau. Sebagian besar karya terbaru saya berada di irisan pengembangan web modern, developer tools berbasis AI, dan machine learning terapan untuk skripsi.",
      "Saya mengutamakan arsitektur yang lugas tanpa kerumitan berlebihan—membangun alat yang langsung terpakai seperti deslop-id, aplikasi full-stack Laravel dan Next.js, serta otomatisasi alur kerja.",
    ],
  },
  coreStack: [
    "TypeScript",
    "Next.js",
    "React",
    "Laravel",
    "Python",
    "PostgreSQL",
    "Node.js",
    "n8n",
  ],
  stats: [
    {
      label: { en: "Focus", id: "Fokus" },
      value: { en: "Full-Stack & AI Tools", id: "Full-Stack & AI Tools" },
    },
    {
      label: { en: "Location", id: "Lokasi" },
      value: { en: "Pekanbaru, ID", id: "Pekanbaru, ID" },
    },
    {
      label: { en: "Status", id: "Status" },
      value: { en: "Final-Year Thesis", id: "Tahap Skripsi" },
    },
    {
      label: { en: "GPA", id: "IPK" },
      value: { en: "3.72", id: "3.72" },
    },
  ],
};

export const UI_COPY = {
  nav: {
    work: { en: "Projects", id: "Proyek" },
    experience: { en: "Experience", id: "Pengalaman" },
    about: { en: "About", id: "Tentang" },
    contact: { en: "Contact", id: "Kontak" },
  },
  hero: {
    primaryCta: { en: "View selected work", id: "Lihat proyek pilihan" },
    snapshot: { en: "Snapshot", id: "Ringkasan" },
  },
  skills: {
    hint: {
      en: "Tools & technologies — drag and toss the blocks",
      id: "Alat & teknologi — geser dan lempar bloknya",
    },
    reset: { en: "Reset", id: "Reset" },
  },
  projects: {
    eyebrow: { en: "Selected Work", id: "Karya Pilihan" },
    title: { en: "Projects", id: "Proyek" },
    tabAll: { en: "All", id: "Semua" },
    tabLive: { en: "Live Demos", id: "Demo Live" },
    tabExplorations: { en: "Explorations", id: "Eksplorasi" },
    caseStudy: { en: "Read case study", id: "Lihat detail" },
    liveDemo: { en: "Live demo", id: "Demo live" },
    sourceCode: { en: "Source", id: "Kode" },
    modalProblem: { en: "Problem", id: "Masalah" },
    modalSolution: { en: "What I built", id: "Solusi yang dibangun" },
    modalHighlights: { en: "Key highlights", id: "Poin utama" },
    modalClose: { en: "Close", id: "Tutup" },
  },
  experience: {
    eyebrow: { en: "Background", id: "Latar Belakang" },
    title: { en: "Experience & Education", id: "Pengalaman & Pendidikan" },
    tabAll: { en: "All", id: "Semua" },
    tabWork: { en: "Work", id: "Kerja" },
    tabEducation: { en: "Education", id: "Pendidikan" },
  },
  about: {
    eyebrow: { en: "About", id: "Tentang" },
    coreStack: { en: "Core Stack", id: "Stack Utama" },
  },
  contact: {
    eyebrow: { en: "Contact", id: "Kontak" },
    heading: {
      en: "Let's build something useful together.",
      id: "Mari bangun sesuatu yang benar-benar berguna.",
    },
    body: {
      en: "Open to software engineering roles, internships, and technical collaborations. Send an email directly or copy it in one click.",
      id: "Terbuka untuk posisi software engineering, magang, maupun kolaborasi teknis. Kirim email langsung atau salin alamat email dalam satu klik.",
    },
    copyEmail: { en: "Copy email", id: "Salin email" },
    copiedEmail: { en: "Email copied", id: "Email tersalin" },
  },
  backToTop: { en: "Back to top", id: "Kembali ke atas" },
};
