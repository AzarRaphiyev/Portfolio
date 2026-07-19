// Language-independent data (images, URLs, skill values, project meta).
// All translatable text lives in lib/translations.js.

export const profile = {
  name: "Azer Rafiyev",
  avatar: "https://i.postimg.cc/JzBWVhW4/my-avatar.png",
  email: "raphiyev@gmail.com",
  phone: "+994 (70) 735-73-79",
  phoneHref: "+994707357379",
  birthdayDatetime: "2003-06-17",
};

export const socials = [
  { name: "GitHub", icon: "logo-github", url: "https://github.com/AzarRaphiyev" },
  {
    name: "LinkedIn",
    icon: "logo-linkedin",
    url: "https://www.linkedin.com/in/azer-rafiyev-6b007a320/",
  },
  {
    name: "Facebook",
    icon: "logo-facebook",
    url: "https://www.facebook.com/raphiyev",
  },
  {
    name: "Instagram",
    icon: "logo-instagram",
    url: "https://www.instagram.com/therafiyev/",
  },
];

// Icons reused by the "What I'm doing" service cards (same order as translated services).
export const serviceIcons = [
  "https://i.postimg.cc/ZqgqrqzG/icon-dev.png",
  "https://i.postimg.cc/xjLdzYxZ/icon-app.png",
  "https://i.postimg.cc/4389jZkP/icon-design.png",
  "https://i.postimg.cc/0NL8zHpx/icon-photo.png",
];

// Icon shown next to each resume timeline block (same order as translated resume sections).
export const resumeSectionIcons = {
  experience: "briefcase-outline",
  education: "book-outline",
  certificates: "ribbon-outline",
};

export const frontendSkills = [
  { name: "HTML5", value: 90 },
  { name: "CSS3 (SCSS)", value: 90 },
  { name: "JavaScript (ES6+)", value: 85 },
  { name: "React.js", value: 85 },
  { name: "Next.js", value: 80 },
  { name: "Tailwind CSS", value: 85 },
  { name: "Bootstrap", value: 80 },
  { name: "jQuery", value: 65 },
];

export const backendSkills = [
  { name: "Node.js", value: 75 },
  { name: "Nest.js", value: 70 },
  { name: "Express.js", value: 75 },
  { name: "PostgreSQL", value: 70 },
  { name: "MongoDB", value: 70 },
  { name: "MS SQL / Supabase", value: 65 },
  { name: "Git & GitHub", value: 80 },
];

// Canonical filter keys (only the "All" label is translated for display).
export const filters = ["All", "Full-Stack", "React", "Vanilla Js", "Html/Css"];

export const projects = [
  { title: "Neysoft ERP", category: "Full-Stack", image: "/neysoft.svg", url: null },
  { title: "GreenProject", category: "Full-Stack", image: "/greenproject.svg", url: null },
  {
    title: "Ubisoft-clone",
    category: "React",
    image: "/Ubisoft.jpg",
    url: "https://ubisoft-demo.vercel.app/",
  },
  {
    title: "ParkCinema-clone",
    category: "React",
    image: "/ParkCinema.jpg",
    url: "https://park-cinema-demo.vercel.app/",
  },
  {
    title: "Libraff-clone",
    category: "Vanilla Js",
    image: "/Libraff.png",
    url: "https://libraff-tau.vercel.app/",
  },
  {
    title: "Sayt.az-clone",
    category: "Vanilla Js",
    image: "/SaytAz.png",
    url: "https://sayt-az-tau.vercel.app/",
  },
  {
    title: "PapaJohns",
    category: "Vanilla Js",
    image: "/PapaJohns.png",
    url: "https://papajohns-demo.vercel.app/",
  },
  {
    title: "Apple",
    category: "Html/Css",
    image: "/Apple.png",
    url: "https://apple-tau-gilt.vercel.app/",
  },
  {
    title: "Foody",
    category: "Html/Css",
    image: "/Foody.png",
    url: "https://foody-liard-eight.vercel.app/",
  },
  {
    title: "Shapely",
    category: "Html/Css",
    image: "/Shapely.png",
    url: "https://shalby-demo.vercel.app/",
  },
  {
    title: "Fitness",
    category: "Html/Css",
    image: "/Fitness.png",
    url: "https://fitness-nine-dun.vercel.app/",
  },
];
