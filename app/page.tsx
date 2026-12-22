"use client";

import { useEffect } from "react";

const projects = [
  {
    no: "001",
    title: "CarryMate",
    status: "PUBLIC",
    desc: "Luggage-carry marketplace connecting travelers and senders. Server-side booking validation, RLS policies, notification triggers.",
    links: [{ label: "GitHub ↗", href: "https://github.com/Chaos-19/carrymate" }],
  },
  {
    no: "002",
    title: "NgPad + Tutorial API",
    status: "PUBLIC",
    desc: "Android learning app with its Django REST backend: tutorials, quizzes, interview questions.",
    links: [
      { label: "App ↗", href: "https://github.com/Chaos-19/NgPad_Android_clone" },
      { label: "API ↗", href: "https://github.com/Chaos-19/tutorial_api" },
    ],
  },
  {
    no: "003",
    title: "Face Finder Bot",
    status: "BOT",
    desc: "Telegram bot that indexes group images and finds matching faces. Async pipeline, normalized embeddings.",
    links: [
      { label: "Try it ↗", href: "https://t.me/search_reverse_bot" },
      { label: "GitHub ↗", href: "https://github.com/Chaos-19/image_search" },
    ],
  },
  {
    no: "004",
    title: "Labor Market Intelligence",
    status: "IN PROGRESS",
    wip: true,
    desc: "Aggregates Telegram job boards and forecasts demand trends. Running with a test group.",
    links: [],
  },
  {
    no: "005",
    title: "DailyNuggets",
    status: "PUBLIC",
    desc: "Android app for bite-sized daily content, Kotlin and a clean Material UI.",
    links: [{ label: "GitHub ↗", href: "https://github.com/Chaos-19/DailyNugget_App" }],
  },
  {
    no: "006",
    title: "ytv_downloader",
    status: "PUBLIC · 19★",
    desc: "Telegram bot that downloads YouTube playlists as MP3/MP4 and sends them zipped.",
    links: [{ label: "GitHub ↗", href: "https://github.com/Chaos-19/ytv_downloader" }],
  },
];

const experience = [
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

const skills = [
  { title: "Frontend", items: ["TypeScript", "React", "Next.js", "Angular", "Tailwind"] },
  { title: "Backend", items: ["Node.js", "NestJS", "Express", "Python", "Django REST", "FastAPI"] },
  { title: "Mobile", items: ["Flutter", "Dart", "Kotlin", "Java"] },
  { title: "Data", items: ["PostgreSQL", "Supabase", "Firebase", "Convex", "Drizzle"] },
  { title: "Ops", items: ["Docker", "GitHub Actions", "Vercel", "Render"] },
  { title: "Extra", items: ["Git", "Linux", "Termux", "AI-assisted dev", "English / Amharic"] },
];

const counters = [
  { n: 86, label: "Public repos" },
  { n: 500, suffix: "+", label: "App installs" },
  { n: 19, suffix: "★", label: "Bot stars" },
  { n: 22, suffix: "★", label: "Plugin stars" },
];

const nav = [
  ["Work", "work"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Contact", "contact"],
];

export default function Home() {
  useEffect(() => {
    const glow = document.getElementById("glow");
    const onMove = (e: MouseEvent) => {
      if (glow) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      }
      const grid = document.getElementById("gridbg");
      if (grid) {
        const x = (e.clientX / window.innerWidth - 0.5) * 14;
        const y = (e.clientY / window.innerHeight - 0.5) * 14;
        grid.style.backgroundPosition = `${x}px ${y}px`;
      }
    };
    window.addEventListener("mousemove", onMove);

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const target = parseInt(el.dataset.count || "0", 10);
          const suffix = el.dataset.suffix || "";
          const t0 = performance.now();
          const dur = 1400;
          function step(t: number) {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + (p === 1 ? suffix : "");
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          cio.unobserve(el);
        }),
      { threshold: 0.5 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));

    const sections = [...document.querySelectorAll("section[id]")];
    const navLinks = [...document.querySelectorAll("nav .links a")];
    const nio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("data-sec") === e.target.id));
        }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => nio.observe(s));

    const cards = [...document.querySelectorAll(".card")];
    const cardHandlers = cards.map((card) => {
      const h = (e: Event) => {
        const me = e as MouseEvent;
        const r = (card as HTMLElement).getBoundingClientRect();
        (card as HTMLElement).style.setProperty("--mx", me.clientX - r.left + "px");
        (card as HTMLElement).style.setProperty("--my", me.clientY - r.top + "px");
      };
      card.addEventListener("mousemove", h);
      return [card, h] as const;
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      io.disconnect();
      cio.disconnect();
      nio.disconnect();
      cardHandlers.forEach(([c, h]) => c.removeEventListener("mousemove", h));
    };
  }, []);

  return (
    <>
      <div className="glow" id="glow" />

      <header>
        <div className="wrap">
          <nav>
            <a className="brand" href="#top">
              <i></i> KALKIDAN<span className="dimmer">/CHAOS-19</span>
            </a>
            <div className="links">
              {nav.map(([label, id]) => (
                <a key={id} href={`#${id}`} data-sec={id}>
                  {label}
                </a>
              ))}
            </div>
            <div className="avail">
              <i></i> AVAILABLE FOR WORK
            </div>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="grid-bg" id="gridbg" />
          <div className="scanline" />
          <div className="wrap inner">
            <div className="status">
              <span className="tag">FULL-STACK ENGINEER</span>
              <span>ADDIS ABABA, ETHIOPIA · EAT (UTC+3)</span>
            </div>
            <h1 className="display">
              <span className="line"><span>Calm</span></span>
              <span className="line"><span className="outline">systems.</span></span>
              <span className="line"><span>Wild range.</span></span>
            </h1>
            <div className="sub">
              <div className="blurb">
                I&apos;m Kalkidan. I build products end to end: <b>mobile, backend, data, deployment</b>. Best known for Universal Cast, a casting platform live in East Africa.
              </div>
              <div className="meta">
                <span>LOCATION <b>Addis Ababa, ET</b></span>
                <span>TIMEZONE <b>EAT · UTC+3</b></span>
                <span>FOCUS <b>Full-stack · Mobile</b></span>
                <span>STATUS <b>Open to work</b></span>
              </div>
            </div>
          </div>
          <div className="scrollhint">Scroll</div>
        </section>

        {/* TICKER */}
        <div className="ticker">
          <div className="track">
            {[0, 1].map((n) => (
              <span key={n}>
                <span>UNIVERSAL CAST <b>· LIVE ON GOOGLE PLAY · 4.4★</b></span><span>FLUTTER</span><span>NESTJS</span><span>NEXT.JS</span><span>DJANGO REST</span><span>POSTGRESQL</span><span>SUPABASE</span><span>KOTLIN</span><span>DOCKER</span><span>CARRYMATE</span><span>NGPAD + TUTORIAL API</span><span>FACE FINDER BOT</span><span>YT-DOWNLOADER · 19★</span><span>ACODE PLUGIN · 22★</span>
              </span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about">
          <div className="wrap">
            <div className="sec-head reveal">
              <div className="left"><span className="sec-num">01</span><h2>About</h2></div>
              <div className="right">The quiet part is on purpose</div>
            </div>
            <div className="about">
              <div className="reveal d1">
                <p>I like systems I can understand all the way down. That&apos;s why I do the whole thing: the <b>Flutter app</b>, the <b>NestJS backend</b>, the <b>database policies</b>, the admin panel, the deployment.</p>
                <p>The chaos is the range. In one year I&apos;ve written TypeScript, Python, Dart, Kotlin and SQL, shipped a casting platform, a luggage marketplace, a face-search bot and a Django API. The calm is how it ships: validated on the server, secured in the database, documented.</p>
                <p>I started on Termux, a terminal on Android, and never really left the command line.</p>
              </div>
              <div className="counters reveal d2">
                {counters.map((c) => (
                  <div className="counter" key={c.label}>
                    <div className="n" data-count={c.n} data-suffix={c.suffix || ""}>0</div>
                    <div className="l">{c.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work">
          <div className="wrap">
            <div className="sec-head reveal">
              <div className="left"><span className="sec-num">02</span><h2>Selected work</h2></div>
              <div className="right">Each project, its own animal</div>
            </div>

            <div className="featured reveal">
              <div>
                <div className="tagline"><span className="live">● LIVE</span><span>LEAD PROJECT · UNIVERSAL CAST</span></div>
                <h3>A casting platform for East Africa.</h3>
                <p>Actors, models, dancers, singers, influencers and crew meet the agencies, casting directors and production houses that hire them. I&apos;m the sole developer: Flutter app, NestJS backend, Next.js admin, production deployment.</p>
                <div className="tags"><span>FLUTTER</span><span>NESTJS</span><span>NEXT.JS</span><span>POSTGRESQL</span><span>DOCKER</span></div>
                <div className="links">
                  <a href="https://universalcast.net" target="_blank" rel="noopener">universalcast.net ↗</a>
                  <a href="https://play.google.com/store/apps/details?id=com.chaosdev.universalcast" target="_blank" rel="noopener">Google Play ↗</a>
                </div>
              </div>
              <div className="poster-strip">
                {["/play/shot1.jpg", "/play/shot4.jpg", "/play/shot6.jpg"].map((src, i) => (
                  <div className="phone-frame" key={src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`Universal Cast app screenshot ${i + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid reveal d1">
              {projects.map((p) => (
                <div className="card" key={p.title}>
                  <div className="top"><span>{p.no}</span><span className={"st" + (p.wip ? " wip" : "")}>{p.status}</span></div>
                  <h4>{p.title}</h4>
                  <div className="desc">{p.desc}</div>
                  <div className="links">
                    {p.links.length === 0 ? <span style={{ color: "var(--dim)" }}>Private</span> : p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label}</a>
                    ))}
                  </div>
                  <div className="arrow">{p.links.length ? "↗" : "·"}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <div className="wrap">
            <div className="sec-head reveal">
              <div className="left"><span className="sec-num">03</span><h2>Experience</h2></div>
              <div className="right">Where the range was built</div>
            </div>
            <div className="xp">
              {experience.map((e) => (
                <div className="xp-row reveal" key={e.role + e.co}>
                  <div className="yr">{e.yr}</div>
                  <div className="role">{e.role}<small>{e.desc}</small></div>
                  <div className="co">{e.co} {e.live ? <span className="dot">●</span> : null}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <div className="wrap">
            <div className="sec-head reveal">
              <div className="left"><span className="sec-num">04</span><h2>Skills</h2></div>
              <div className="right">What the talent can do without a double</div>
            </div>
            <div className="skills">
              {skills.map((s, i) => (
                <div className={"skill reveal" + (i % 3 === 1 ? " d1" : i % 3 === 2 ? " d2" : "")} key={s.title}>
                  <h5>{s.title}</h5>
                  <div className="chips">{s.items.map((it) => <span key={it}>{it}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="last">
          <div className="wrap">
            <div className="contact">
              <div className="reveal">
                <div className="sec-head bare">
                  <div className="left"><span className="sec-num">05</span><h2>Contact</h2></div>
                </div>
                <p>Contract or full-time, remote or Addis Ababa. I answer in English or Amharic.</p>
                <div className="links">
                  <a href="mailto:kalgetachew375@gmail.com"><span>Email</span><span>kalgetachew375@gmail.com</span></a>
                  <a href="https://github.com/Chaos-19" target="_blank" rel="noopener"><span>GitHub</span><span>@Chaos-19 ↗</span></a>
                  <a href="https://www.linkedin.com/in/kalkidan-getachew-bab252230" target="_blank" rel="noopener"><span>LinkedIn</span><span>kalkidan-getachew ↗</span></a>
                  <a href="https://t.me/Chaos831" target="_blank" rel="noopener"><span>Telegram</span><span>@Chaos831 ↗</span></a>
                </div>
              </div>
              <div className="closing reveal d1">
                AVAILABLE FOR SELECTED ENGAGEMENTS
                <div className="big">Open to work.</div>
                <b>ADDIS ABABA · EAT (UTC+3)</b><br />
                REMOTE · WORLDWIDE<br />
                RESPONSE TIME: SAME DAY
              </div>
            </div>

            <footer>
              <span>© 2026 KALKIDAN GETACHEW</span>
              <span>CALM SYSTEMS · CHAOTIC RANGE</span>
              <span>ADDIS ABABA, ET</span>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
