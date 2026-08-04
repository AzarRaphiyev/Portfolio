// ── AZER OS · single source of truth ─────────────────────────────────────────
// Real data carried over from the previous portfolio (lib/data.js + translations).
// Edit values here — every section reads from this file.

export const profile = {
  name: "Azer Rafiyev",
  callsign: "AZER",
  role: "Frontend Developer",
  specialty: "React Specialist",
  version: "v2.6",
  email: "raphiyev@gmail.com",
  phone: "+994 (70) 735-73-79",
  location: "Baku, Azerbaijan",
  coordinates: "40.4093° N · 49.8671° E",
  birthday: "2003-06-17",
  focus: "React · Next.js · Full-Stack Web Systems",
  status: "ONLINE",
  availability: "AVAILABLE FOR WORK",
};

export const socials = {
  github: "https://github.com/AzarRaphiyev",
  linkedin: "https://www.linkedin.com/in/azer-rafiyev-6b007a320/",
  instagram: "https://www.instagram.com/therafiyev/",
  facebook: "https://www.facebook.com/raphiyev",
};

export function getAge(): number {
  const b = new Date(profile.birthday);
  const now = new Date();
  let age = now.getFullYear() - b.getFullYear();
  const m = now.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) age--;
  return age;
}

// ── SKILLS ───────────────────────────────────────────────────────────────────
// value = proficiency %, years/projects are estimates — tune freely.
export interface Skill {
  name: string;
  value: number;
  years: number;
  projects: number;
  icon: string; // react-icons/si export name resolved in Skills.tsx
}

export const skills: Skill[] = [
  { name: "React", value: 85, years: 3, projects: 12, icon: "react" },
  { name: "Next.js", value: 80, years: 2, projects: 6, icon: "next" },
  { name: "TypeScript", value: 78, years: 2, projects: 7, icon: "ts" },
  { name: "JavaScript", value: 85, years: 4, projects: 18, icon: "js" },
  { name: "Three.js", value: 55, years: 1, projects: 2, icon: "three" },
  { name: "Node.js", value: 75, years: 2, projects: 6, icon: "node" },
  { name: "Express", value: 75, years: 2, projects: 5, icon: "express" },
  { name: "MongoDB", value: 70, years: 2, projects: 4, icon: "mongo" },
  { name: "Tailwind", value: 85, years: 3, projects: 10, icon: "tailwind" },
  { name: "SCSS", value: 90, years: 4, projects: 14, icon: "scss" },
  { name: "PostgreSQL", value: 70, years: 2, projects: 3, icon: "postgres" },
  { name: "Git", value: 80, years: 4, projects: 20, icon: "git" },
];

// ── PROJECTS ─────────────────────────────────────────────────────────────────
// Older showcase projects — kept recognizable, real screenshots + live links.
export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  url: string | null;
  github: string;
  stack: string[];
  description: string;
  features: string[];
  architecture: string;
  featured?: boolean;
}

const GH = socials.github;

export const projects: Project[] = [
  {
    id: "ubisoft",
    title: "Ubisoft Clone",
    category: "React",
    image: "/Ubisoft.jpg",
    url: "https://ubisoft-demo.vercel.app/",
    github: GH,
    stack: ["React", "SCSS", "Swiper", "React Router"],
    description:
      "A faithful React remake of the Ubisoft game-store experience — hero carousels, game grids and franchise pages rebuilt with component-driven architecture.",
    features: [
      "Cinematic hero slider with autoplay",
      "Game catalogue with dynamic routing",
      "Responsive grid layouts across breakpoints",
      "Reusable card & carousel components",
    ],
    architecture: "SPA · React component tree · client-side routing · SCSS modules",
    featured: true,
  },
  {
    id: "parkcinema",
    title: "Park Cinema",
    category: "React",
    image: "/ParkCinema.jpg",
    url: "https://park-cinema-demo.vercel.app/",
    github: GH,
    stack: ["React", "SCSS", "React Router"],
    description:
      "Cinema platform clone with movie listings, session times and venue pages — a real-world booking-style UI rebuilt in React.",
    features: [
      "Movie listing with poster grid",
      "Session / showtime browsing",
      "Multi-page navigation with router",
      "Mobile-first responsive layout",
    ],
    architecture: "SPA · React Router pages · shared layout components",
    featured: true,
  },
  {
    id: "libraff",
    title: "Libraff",
    category: "Vanilla JS",
    image: "/Libraff.png",
    url: "https://libraff-tau.vercel.app/",
    github: GH,
    stack: ["JavaScript", "HTML5", "SCSS"],
    description:
      "Bookstore e-commerce clone built with pure JavaScript — product catalogue, filtering and cart logic with zero frameworks.",
    features: [
      "Product catalogue rendering from data",
      "Category filtering & search",
      "Cart logic with DOM state",
      "Framework-free architecture",
    ],
    architecture: "Multi-page · vanilla ES6 modules · DOM-driven state",
    featured: true,
  },
  {
    id: "papajohns",
    title: "Papa John's",
    category: "Vanilla JS",
    image: "/PapaJohns.png",
    url: "https://papajohns-demo.vercel.app/",
    github: GH,
    stack: ["JavaScript", "HTML5", "SCSS"],
    description:
      "Pizza-ordering interface clone — menu browsing and basket flow implemented entirely in vanilla JavaScript.",
    features: [
      "Interactive menu with product cards",
      "Basket add / remove flow",
      "Promo & campaign sections",
      "Fully responsive ordering UI",
    ],
    architecture: "Multi-page · vanilla JS · localStorage basket",
    featured: true,
  },
  {
    id: "saytaz",
    title: "Sayt.az",
    category: "Vanilla JS",
    image: "/SaytAz.png",
    url: "https://sayt-az-tau.vercel.app/",
    github: GH,
    stack: ["JavaScript", "HTML5", "CSS3"],
    description:
      "Digital-agency website clone with service showcases and portfolio sections, built without frameworks.",
    features: [
      "Service & pricing sections",
      "Portfolio showcase grid",
      "Animated interactive sections",
      "Clean semantic markup",
    ],
    architecture: "Static multi-page · vanilla JS interactions",
  },
  {
    id: "neysoft",
    title: "Neysoft ERP",
    category: "Full-Stack",
    image: "/neysoft.svg",
    url: "https://neypos.com.az/login",
    github: GH,
    stack: ["React", "Node.js", "Express", "PostgreSQL"],
    description:
      "Production ERP system for sales and warehouse management — stock tracking, reporting module and an admin panel for daily operations.",
    features: [
      "Product sales & stock tracking",
      "Warehouse data management",
      "Financial reporting module",
      "Admin panel for daily operations",
    ],
    architecture: "Client-server · REST API · relational DB · role-based admin",
  },
  {
    id: "greenproject",
    title: "GreenProject",
    category: "Full-Stack",
    image: "/greenproject.svg",
    url: "https://www.greenproject.az/",
    github: GH,
    stack: ["React", "Next.js", "Tailwind"],
    description:
      "Corporate website for GreenProject — modern responsive presence with portfolio showcase and client contact flow.",
    features: [
      "Corporate landing & services",
      "Portfolio project showcase",
      "Contact section integration",
      "Design & structure optimization",
    ],
    architecture: "SSR-ready React app · component library · responsive system",
  },
  {
    id: "apple",
    title: "Apple",
    category: "HTML/CSS",
    image: "/Apple.png",
    url: "https://apple-tau-gilt.vercel.app/",
    github: GH,
    stack: ["HTML5", "CSS3"],
    description:
      "Pixel-focused Apple product landing recreated in pure HTML & CSS — typography, spacing and imagery discipline.",
    features: ["Product hero sections", "Precise typography scale", "Pure CSS layout", "Responsive imagery"],
    architecture: "Static page · semantic HTML · modern CSS layout",
  },
  {
    id: "foody",
    title: "Foody",
    category: "HTML/CSS",
    image: "/Foody.png",
    url: "https://foody-liard-eight.vercel.app/",
    github: GH,
    stack: ["HTML5", "CSS3"],
    description: "Restaurant landing page with menu highlights and ordering call-to-actions.",
    features: ["Menu highlight cards", "CTA-driven layout", "Flexbox/Grid composition", "Mobile responsive"],
    architecture: "Static page · semantic HTML · CSS grid system",
  },
  {
    id: "shapely",
    title: "Shapely",
    category: "HTML/CSS",
    image: "/Shapely.png",
    url: "https://shalby-demo.vercel.app/",
    github: GH,
    stack: ["HTML5", "CSS3"],
    description: "Business/agency one-page theme rebuild — hero, features, portfolio and contact blocks.",
    features: ["One-page section flow", "Feature & portfolio blocks", "Clean spacing system", "Responsive layout"],
    architecture: "Static one-page · section-based CSS architecture",
  },
  {
    id: "fitness",
    title: "Fitness",
    category: "HTML/CSS",
    image: "/Fitness.png",
    url: "https://fitness-nine-dun.vercel.app/",
    github: GH,
    stack: ["HTML5", "CSS3"],
    description: "Gym landing page with programs, trainers and membership sections.",
    features: ["Program showcase", "Trainer cards", "Membership CTA", "Responsive hero"],
    architecture: "Static page · BEM-style CSS · responsive sections",
  },
];

// ── EXPERIENCE / TIMELINE ────────────────────────────────────────────────────
export interface TimelineNode {
  id: string;
  type: "WORK" | "EDUCATION";
  title: string;
  org: string;
  period: string;
  points: string[];
}

export const timeline: TimelineNode[] = [
  {
    id: "neysoft-x",
    type: "WORK",
    title: "Full-Stack Developer",
    org: "Neysoft · Freelance",
    period: "FREELANCE",
    points: [
      "Built an ERP system optimizing product sales and warehouse management.",
      "Implemented stock tracking and warehouse data management.",
      "Integrated a reporting module for sales and financial metrics.",
      "Developed a user-friendly admin panel; optimized performance & security.",
    ],
  },
  {
    id: "greenproject-x",
    type: "WORK",
    title: "Frontend Developer",
    org: "GreenProject · Freelance",
    period: "FREELANCE",
    points: [
      "Developed a modern, responsive corporate website.",
      "Built a user-friendly interface to showcase portfolio projects.",
      "Integrated the client contact flow.",
      "Optimized design and structure for a flawless cross-device experience.",
    ],
  },
  {
    id: "master",
    type: "EDUCATION",
    title: "M.Sc. Cyber Security",
    org: "Azerbaijan University",
    period: "2024 — 2026",
    points: [
      "Network security, ethical hacking, cryptography and data protection.",
    ],
  },
  {
    id: "bachelor",
    type: "EDUCATION",
    title: "B.Sc. Computer Engineering",
    org: "Azerbaijan Technical University",
    period: "2020 — 2024",
    points: [
      "Programming, data structures, algorithms, databases, operating systems and software engineering.",
    ],
  },
];

// ── CERTIFICATES ─────────────────────────────────────────────────────────────
export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  period: string;
  text: string;
}

export const certificates: Certificate[] = [
  {
    id: "div",
    title: "Full-Stack Programming",
    issuer: "DIV ACADEMY",
    period: "2024 — 2026",
    text: "Hands-on full-stack training: modern front-end (HTML, CSS, SCSS, JavaScript, React, Next.js, Tailwind) and back-end development with Node.js and databases.",
  },
  {
    id: "code",
    title: "Software Development",
    issuer: "CODE ACADEMY",
    period: "2022 — 2023",
    text: "Project-based program building real web applications — clean-code practices, database integration and back-end logic.",
  },
];

export const languages = [
  { name: "Azerbaijani", level: "NATIVE", value: 100 },
  { name: "Turkish", level: "B2", value: 80 },
  { name: "English", level: "A2", value: 40 },
  { name: "Russian", level: "A2", value: 40 },
];

export const sections = [
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "certificates", label: "CERTIFICATES" },
  { id: "contact", label: "CONTACT" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
