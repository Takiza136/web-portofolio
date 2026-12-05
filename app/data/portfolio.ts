export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  note?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  description: string;
}

export const PROFILE = {
  name: "Taqiyuddin Dzaky",
  handle: "Takiza",
  role: "IT Student & Software Developer",
  location: "Pekanbaru, Indonesia",
  availability: "Open to software engineering & internship opportunities",
  tagline:
    "Final-year IT student building clean web applications, practical developer tools, and applied machine learning systems.",
  email: "takizalongzuoya@gmail.com",
  github: "https://github.com/Takiza136",
  linkedin: "https://www.linkedin.com/in/muhammad-taqiyuddin-dzaky-71716b246/",
  avatar: "/profile.jpg",
};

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
    title: "deslop-id",
    category: "Developer Tool & Agent Skill",
    year: "2026",
    description:
      "Indonesian AI-writing detector and cleaner shipped as a zero-dependency Node.js CLI, Agent Skill (SKILL.md), and interactive web playground with 54 curated rules and 1-click fixes.",
    tags: ["TypeScript", "React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://deslop-id.vercel.app",
    repoUrl: "https://github.com/Takiza136/deslop-id",
  },
  {
    id: "skripsi-paddy",
    title: "Paddy Leaf Disease Classifier",
    category: "Undergraduate Thesis · Applied ML",
    year: "2026",
    description:
      "Convolutional Neural Network pipeline for classifying rice leaf diseases from field photos, paired with a web interface for rapid image inference and confidence reporting.",
    tags: ["Python", "CNN", "Web Frontend", "Vercel"],
    liveUrl: "https://skripsipaddy-frontend.vercel.app",
    repoUrl: "https://github.com/Takiza136/Skripsi_paddy",
  },
  {
    id: "web-desa",
    title: "Village Information Portal",
    category: "Full-Stack Web Application",
    year: "2026",
    description:
      "Public information portal and administrative dashboard designed for village-level digital services, announcements, and community data management.",
    tags: ["Laravel", "Blade", "PHP", "Tailwind CSS"],
    liveUrl: "https://web-desa-omega.vercel.app",
    repoUrl: "https://github.com/Takiza136/Web-Desa",
  },
  {
    id: "android-workflow-lab",
    title: "Android & Workflow Automation Lab",
    category: "Coursework & Backend Explorations",
    year: "2025",
    description:
      "Collection of academic builds and technical experiments covering native Android apps in Android Studio, multi-step API automation with n8n webhooks, and Laravel backend architecture.",
    tags: ["Android Studio", "Kotlin", "n8n", "Laravel"],
    note: "Coursework & local builds",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "telkom-internship",
    company: "PT Telkom Indonesia",
    role: "Government Support Intern",
    period: "Aug 2024 — Present",
    location: "Pekanbaru, Indonesia",
    type: "Internship",
    description:
      "Supported technical operations and digital administration for government-sector services, helping keep infrastructure workflows and reporting accurate and on schedule.",
  },
];

export const ABOUT = {
  heading: "Focused on software that is clear, fast, and genuinely useful.",
  paragraphs: [
    "I am Taqiyuddin Dzaky, a final-year Information Technology student based in Pekanbaru, Indonesia. Most of my recent work sits at the intersection of modern web development, developer tooling, and applied machine learning for my undergraduate thesis.",
    "I prefer straightforward architecture over unnecessary complexity—shipping focused tools like deslop-id, full-stack Laravel and Next.js web apps, and practical automation workflows.",
  ],
  coreStack: ["TypeScript", "Next.js", "React", "Laravel", "Python", "PostgreSQL", "Node.js", "n8n"],
  stats: [
    { label: "Focus", value: "Full-Stack & AI Tools" },
    { label: "Location", value: "Pekanbaru, ID" },
    { label: "Status", value: "Final-Year Thesis" },
    { label: "GPA", value: "3.72" },
  ],
};
