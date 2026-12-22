import ChaosField from "./field";
import { Motif } from "./motifs";
import { experience, facts, projects } from "@/lib/content";

const nav = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export default function Home() {
  return (
    <>
      <header>
        <div className="wrap">
          <nav>
            <div className="brand">KALKIDAN GETACHEW</div>
            <div className="links">
              {nav.map(([label, href]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </div>
            <div className="open">OPEN TO WORK</div>
          </nav>
        </div>
      </header>

      <main className="wrap">
        {/* HERO */}
        <section className="hero">
          <div className="hero-grid">
            <div>
              <div className="kicker">
                FULL-STACK ENGINEER · <b>ADDIS ABABA, ET</b> · EAT (UTC+3)
              </div>
              <h1>
                Calm on the surface.
                <br />
                <em>Chaos</em> underneath.
              </h1>
              <p className="lede">
                I&apos;m Kalkidan. I build products end to end: <b>mobile, backend, data, deployment</b>. Most of my work ships to real users in East Africa, and my best-known piece is Universal Cast, a casting platform live on web and Android.
              </p>
              <div className="cta">
                <a className="btn ink" href="#work">
                  See the work ↓
                </a>
                <a className="btn ghost" href="#contact">
                  Open to work →
                </a>
              </div>
            </div>
            <div className="field-box">
              <ChaosField />
              <div className="field-cap">
                <span>FIG. 1: CHAOS FIELD, REACTIVE</span>
                <span className="dot">●</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about">
          <div className="sec-top">
            <div className="sec-no">01 / ABOUT</div>
            <h2>The quiet part is on purpose.</h2>
          </div>
          <div className="about">
            <div>
              <p>
                I like systems I can understand all the way down. That&apos;s why I end up doing the whole thing: the Flutter app, the NestJS backend, the database policies, the admin panel, the deployment.
              </p>
              <p>
                The chaos is the range. In one year I&apos;ve written TypeScript, Python, Dart, Kotlin and SQL, shipped a casting platform, a luggage marketplace, a face-search bot and a Django API. The calm is how it ships: validated on the server, secured in the database, documented.
              </p>
              <p>I started on Termux, a terminal on Android, and never really left the command line.</p>
            </div>
            <div className="facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <span>{k}</span>
                  <b>{v}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work">
          <div className="sec-top">
            <div className="sec-no">02 / WORK</div>
            <h2>Each project, its own animal.</h2>
            <div className="sec-note">No shared template. Every mark below is drawn for what the project actually does.</div>
          </div>
          <div className="work">
            {projects.map((p) => (
              <article className="card" key={p.title}>
                <div className="motif">
                  <Motif name={p.motif} />
                </div>
                <div>
                  <div className="idx">
                    <span>{p.idx}</span>
                    <span className={"st" + (p.wip ? " wip" : "")}>{p.status}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <div className="role">{p.role}</div>
                  <div className="links">
                    {p.links.length === 0 ? (
                      <span className="none">Private</span>
                    ) : (
                      p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener">
                          {l.label} ↗
                        </a>
                      ))
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <div className="sec-top">
            <div className="sec-no">03 / EXPERIENCE</div>
            <h2>Where the range was built.</h2>
          </div>
          <div className="exp">
            {experience.map((e) => (
              <div className="exp-row" key={e.role + e.co}>
                <div className="yr">{e.yr}</div>
                <div className="what">
                  {e.role}
                  <small>{e.desc}</small>
                </div>
                <div className="co">
                  {e.co} {e.live ? <span className="live">●</span> : null}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ borderBottom: "none" }}>
          <div className="contact">
            <div>
              <div className="sec-no" style={{ marginBottom: 8 }}>
                04 / CONTACT
              </div>
              <h2>Send the brief.</h2>
              <p>Contract or full-time, remote or Addis Ababa. I answer in English or Amharic.</p>
              <div className="list">
                <a href="mailto:kalgetachew375@gmail.com">
                  <span>Email</span>
                  <span>kalgetachew375@gmail.com</span>
                </a>
                <a href="https://github.com/Chaos-19" target="_blank" rel="noopener">
                  <span>GitHub</span>
                  <span>@Chaos-19 ↗</span>
                </a>
                <a href="https://www.linkedin.com/in/kalkidan-getachew-bab252230" target="_blank" rel="noopener">
                  <span>LinkedIn</span>
                  <span>kalkidan-getachew ↗</span>
                </a>
                <a href="https://t.me/Chaos831" target="_blank" rel="noopener">
                  <span>Telegram</span>
                  <span>@Chaos831 ↗</span>
                </a>
              </div>
            </div>
            <div className="stamp">
              AVAILABLE FOR
              <br />
              SELECTED ENGAGEMENTS
              <div className="big">Open to work.</div>
              <b>ADDIS ABABA · EAT (UTC+3)</b>
              <br />
              REMOTE · WORLDWIDE
              <br />
              RESPONSE TIME: SAME DAY
            </div>
          </div>
        </section>

        <footer>
          <span>© 2026 Kalkidan Getachew · ChaosDev</span>
          <span>Calm systems, chaotic range</span>
          <span>Addis Ababa, ET</span>
        </footer>
      </main>
    </>
  );
}
