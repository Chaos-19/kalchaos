export type Link = { label: string; href: string };

export type CastMember = {
  no: string;
  name: string;
  as: string;
  desc: string;
  links: Link[];
  status: string;
  wip?: boolean;
};

export type Credit = {
  yr: string;
  role: string;
  desc: string;
  co: string;
  now?: boolean;
};

export type SkillGroup = { title: string; items: string[] };

export const cast: CastMember[] = [
  {
    no: "SUPPORTING · 001",
    name: "CarryMate",
    as: "AS: THE MARKETPLACE",
    desc: "Luggage-carry marketplace: travelers earn by carrying packages for senders. Server-side booking validation, RLS policies, notification triggers.",
    links: [{ label: "GITHUB", href: "https://github.com/Chaos-19/carrymate" }],
    status: "PUBLIC",
  },
  {
    no: "SUPPORTING · 002",
    name: "NgPad + Tutorial API",
    as: "AS: THE EDUCATOR",
    desc: "Android learning app for programming education, with a Django REST backend for tutorials, quizzes and interview questions.",
    links: [
      { label: "APP", href: "https://github.com/Chaos-19/NgPad_Android_clone" },
      { label: "API", href: "https://github.com/Chaos-19/tutorial_api" },
    ],
    status: "PUBLIC",
  },
  {
    no: "SUPPORTING · 003",
    name: "Face Finder Bot",
    as: "AS: THE DETECTIVE",
    desc: "Telegram bot that indexes images shared in a group and finds matching faces. Async pipeline, quality filtering, normalized embeddings.",
    links: [
      { label: "TRY IT", href: "https://t.me/search_reverse_bot" },
      { label: "GITHUB", href: "https://github.com/Chaos-19/image_search" },
    ],
    status: "BOT",
  },
  {
    no: "SUPPORTING · 004",
    name: "Labor Market Intelligence",
    as: "AS: THE ORACLE",
    desc: "Aggregates job postings from Telegram boards and forecasts demand trends. Running with a test group.",
    links: [],
    status: "IN PROGRESS",
    wip: true,
  },
  {
    no: "SUPPORTING · 005",
    name: "DailyNuggets",
    as: "AS: THE DAILY",
    desc: "Android app delivering bite-sized daily content with Kotlin and a clean Material UI.",
    links: [{ label: "GITHUB", href: "https://github.com/Chaos-19/DailyNugget_App" }],
    status: "PUBLIC",
  },
  {
    no: "SUPPORTING · 006",
    name: "ytv_downloader",
    as: "AS: THE COURIER",
    desc: "Telegram bot that downloads YouTube playlists as MP3/MP4 and sends them zipped. 19 stars, 8 forks, real users.",
    links: [{ label: "GITHUB", href: "https://github.com/Chaos-19/ytv_downloader" }],
    status: "PUBLIC",
  },
];

export const credits: Credit[] = [
  {
    yr: "2025 → PRESENT",
    role: "Software Implementation Assistant",
    desc: "Enterprise software rollout for government-affiliated organizations: issue identification, reporting, coordination during deployment.",
    co: "CUSTER PLC",
    now: true,
  },
  {
    yr: "2025 · CONTRACT",
    role: "Full Stack Software Engineer",
    desc: "Raffle system: React Native participant app, admin dashboard for draws and results, Express API.",
    co: "BT CREATIVE",
  },
  {
    yr: "2022 → 2025",
    role: "Software Engineer",
    desc: "Map-based app with distance calculation and location visualization. Initiated an internal project management system for engineering activities.",
    co: "GAFAT AEROSPACE DEV. CENTER",
  },
  {
    yr: "2022 → NOW",
    role: "Lead Developer, Universal Cast",
    desc: "Flutter app, NestJS backend, Next.js admin panel, production deployment. Live on web and Google Play.",
    co: "UNIVERSAL CAST",
  },
];

export const skills: SkillGroup[] = [
  { title: "FRONTEND", items: ["TypeScript", "React", "Next.js", "Angular", "Tailwind"] },
  { title: "BACKEND", items: ["Node.js", "NestJS", "Express", "Python", "Django REST", "FastAPI"] },
  { title: "MOBILE", items: ["Flutter", "Dart", "Kotlin", "Java"] },
  { title: "DATA", items: ["PostgreSQL", "Supabase", "Firebase", "Convex", "Drizzle"] },
  { title: "OPS", items: ["Docker", "GitHub Actions", "Vercel", "Render"] },
  { title: "EXTRA", items: ["Git", "Linux", "Termux", "AI-assisted dev", "English / Amharic"] },
];

export const shots = ["/play/shot2.jpg", "/play/shot3.jpg", "/play/shot4.jpg", "/play/shot5.jpg", "/play/shot6.jpg", "/play/shot7.jpg"];
