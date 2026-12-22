export type MotifName = "cast" | "route" | "pages" | "face" | "trend" | "daily" | "video" | "code";

export type Project = {
  idx: string;
  title: string;
  role: string;
  status: string;
  wip?: boolean;
  motif: MotifName;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    idx: "000 · LEAD",
    title: "Universal Cast",
    role: "Casting platform for East Africa. Sole developer: Flutter app, NestJS backend, Next.js admin, production deployment.",
    status: "LIVE",
    motif: "cast",
    links: [
      { label: "Website", href: "https://universalcast.net" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.chaosdev.universalcast" },
    ],
  },
  {
    idx: "001",
    title: "CarryMate",
    role: "Luggage-carry marketplace connecting travelers and senders. RLS, server-side booking validation, notification triggers.",
    status: "PUBLIC",
    motif: "route",
    links: [{ label: "GitHub", href: "https://github.com/Chaos-19/carrymate" }],
  },
  {
    idx: "002",
    title: "NgPad + Tutorial API",
    role: "Android learning app with its Django REST backend: tutorials, quizzes, interview questions.",
    status: "PUBLIC",
    motif: "pages",
    links: [
      { label: "App", href: "https://github.com/Chaos-19/NgPad_Android_clone" },
      { label: "API", href: "https://github.com/Chaos-19/tutorial_api" },
    ],
  },
  {
    idx: "003",
    title: "Face Finder Bot",
    role: "Telegram bot that indexes group images and finds matching faces. Async pipeline, normalized embeddings.",
    status: "BOT",
    motif: "face",
    links: [
      { label: "Try it", href: "https://t.me/search_reverse_bot" },
      { label: "GitHub", href: "https://github.com/Chaos-19/image_search" },
    ],
  },
  {
    idx: "004",
    title: "Labor Market Intelligence",
    role: "Aggregates Telegram job boards and forecasts demand trends. Running with a test group.",
    status: "IN PROGRESS",
    wip: true,
    motif: "trend",
    links: [],
  },
  {
    idx: "005",
    title: "DailyNuggets",
    role: "Android app for bite-sized daily content, Kotlin and a clean Material UI.",
    status: "PUBLIC",
    motif: "daily",
    links: [{ label: "GitHub", href: "https://github.com/Chaos-19/DailyNugget_App" }],
  },
  {
    idx: "006",
    title: "ytv_downloader",
    role: "Telegram bot that downloads YouTube playlists as MP3/MP4 and sends them zipped.",
    status: "PUBLIC · 19★",
    motif: "video",
    links: [{ label: "GitHub", href: "https://github.com/Chaos-19/ytv_downloader" }],
  },
  {
    idx: "007",
    title: "Acode Plugin",
    role: "Editor plugins: clone any git repo, visualize JSON as a graph. Most-starred repo.",
    status: "PUBLIC · 22★",
    motif: "code",
    links: [{ label: "GitHub", href: "https://github.com/Chaos-19/Acode-Clone-repository" }],
  },
];

export const facts = [
  ["BASED", "Addis Ababa, Ethiopia"],
  ["TIMEZONE", "EAT · UTC+3"],
  ["FOCUS", "Full-stack · Mobile"],
  ["FOUND IN", "86 public repos"],
  ["STATUS", "Open to work"],
];

export const experience = [
  {
    yr: "2025 → PRESENT",
    role: "Software Implementation Assistant",
    desc: "Enterprise software rollout for government-affiliated organizations: issue identification, reporting, coordination during deployment.",
    co: "CUSTER PLC",
    live: true,
  },
  {
    yr: "2025 · CONTRACT",
    role: "Full Stack Software Engineer",
    desc: "Raffle system: React Native app, admin dashboard, Express API.",
    co: "BT CREATIVE",
    live: false,
  },
  {
    yr: "2022 → 2025",
    role: "Software Engineer",
    desc: "Map-based app with distance calculation and location visualization. Internal project management system.",
    co: "GAFAT AEROSPACE DEV. CENTER",
    live: false,
  },
  {
    yr: "2022 → NOW",
    role: "Lead Developer, Universal Cast",
    desc: "Flutter app, NestJS backend, Next.js admin, production deployment. Live on web and Google Play.",
    co: "UNIVERSAL CAST",
    live: true,
  },
];
