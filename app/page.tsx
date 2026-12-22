import ContactForm from "./contact-form";
import { cast, credits, shots, skills } from "@/lib/projects";

const nav = [
  ["THE CAST", "#cast"],
  ["CREDITS", "#credits"],
  ["SPECIAL SKILLS", "#skills"],
  ["BOOK THIS TALENT", "#book"],
];

export default function Home() {
  return (
    <>
      <div className="grain" />

      <header>
        <div className="wrap">
          <nav>
            <div className="brand">
              <b>◆</b> UNIVERSAL CASTING CO. <span className="dimmer">// ADDIS ABABA</span>
            </div>
            <div className="links">
              {nav.map(([label, href]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </div>
            <div className="take">CALL SHEET NO. 001</div>
          </nav>
        </div>
      </header>

      <main className="wrap">
        {/* HERO */}
        <section className="hero" style={{ borderBottom: "none" }}>
          <div className="kicker">
            <span>●</span> NOW CASTING · FULL-STACK ENGINEER · REMOTE OR ADDIS ABABA
          </div>
          <div className="clapper">
            <div className="clap-strip" />
            <div className="clap-body">
              <div className="clap-main">
                <h1>
                  Casting
                  <br />
                  call<em>!</em>
                </h1>
                <div className="sub">
                  For the role of <b>full-stack engineer</b>. One applicant so far, and he built a casting platform used by real talent and agencies across East Africa.
                </div>
                <div className="stamp">approved · take 2026</div>
                <div className="cta">
                  <a className="btn solid" href="#cast">
                    READ THE CALL SHEET ↧
                  </a>
                  <a className="btn line" href="#book">
                    BOOK THIS TALENT →
                  </a>
                </div>
              </div>
              <div className="clap-side">
                <div className="row"><span>SCENE</span><span>001</span></div>
                <div className="row"><span>TAKE</span><span>2026</span></div>
                <div className="row"><span>ROLE</span><span>FULL-STACK ENGINEER</span></div>
                <div className="row"><span>LEAD</span><span>UNIVERSAL CAST <span className="live">● LIVE</span></span></div>
                <div className="row"><span>LOCATION</span><span>ADDIS ABABA, ET (UTC+3)</span></div>
                <div className="row"><span>AVAILABILITY</span><span>OPEN</span></div>
                <div className="row"><span>DIRECTOR</span><span>KALKIDAN GETACHEW</span></div>
              </div>
            </div>
          </div>

          <div className="marquee">
            <div>
              {[0, 1].map((n) => (
                <span key={n}>
                  <span>NOW SHOWING</span><b>★</b>
                  <span>UNIVERSAL CAST · LIVE ON GOOGLE PLAY · 4.4★</span><b>★</b>
                  <span>CARRYMATE: THE MARKETPLACE</span><b>★</b>
                  <span>NGPAD + TUTORIAL API</span><b>★</b>
                  <span>FACE FINDER BOT</span><b>★</b>
                  <span>YT-DOWNLOADER · 19 STARS</span><b>★</b>
                  <span>LABOR MARKET INTELLIGENCE · IN PROGRESS</span><b>★</b>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* THE CAST */}
        <section id="cast">
          <div className="sec-label">01 // THE CAST</div>
          <h2>Starring</h2>
          <div className="sec-note">
            Every project has a role. Here is the cast, headshots included (the Universal Cast shots come straight from the Play Store listing).
          </div>

          <div className="featured">
            <div className="card-paper">
              <div className="id">
                <span>LEAD ROLE · ID 000</span>
                <span>FEATURED</span>
              </div>
              <h3>
                Universal Cast <small>[ WEB + ANDROID ]</small>
              </h3>
              <div className="as-line">AS: THE PLATFORM THAT SHIPS</div>
              <p>
                Casting platform for East Africa, connecting actors, models, dancers, singers, influencers and crew with agencies, casting directors and production houses. Sole developer: Flutter app, NestJS backend, Next.js admin, production deployment.
              </p>
              <div className="tags">
                <span className="tag hot">● LIVE</span>
                <span className="tag">FLUTTER</span>
                <span className="tag">NESTJS</span>
                <span className="tag">NEXT.JS</span>
                <span className="tag">POSTGRESQL</span>
                <span className="tag">DOCKER</span>
              </div>
              <div className="flinks">
                <a href="https://universalcast.net" target="_blank" rel="noopener">
                  ↗ UNIVERSALCAST.NET
                </a>
                <a href="https://play.google.com/store/apps/details?id=com.chaosdev.universalcast" target="_blank" rel="noopener">
                  ↗ GOOGLE PLAY
                </a>
              </div>
            </div>
            <div className="poster">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/play/shot1.jpg" alt="Universal Cast app screenshot" />
              <div className="cap">HEADSHOT · FROM THE OFFICIAL LISTING</div>
            </div>
          </div>

          <div className="strip-wrap">
            <div className="strip">
              {shots.map((src, i) => (
                <div className="phone" key={src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Universal Cast screenshot ${i + 2}`} />
                </div>
              ))}
            </div>
            <div className="strip-cap">THE LEAD · UNIVERSAL CAST · SCENES FROM THE ANDROID APP</div>
          </div>

          <div className="cast" style={{ marginTop: 22 }}>
            {cast.map((m) => (
              <div className="actor" key={m.name}>
                <div className="no">
                  <span>{m.no}</span>
                  <span className={"st" + (m.wip ? " wip" : "")}>{m.status}</span>
                </div>
                <h4>{m.name}</h4>
                <div className="as">{m.as}</div>
                <p>{m.desc}</p>
                <div className="a-links">
                  {m.links.length === 0 ? (
                    <span className="dimlink">↗ PRIVATE</span>
                  ) : (
                    m.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener">
                        ↗ {l.label}
                      </a>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CREDITS */}
        <section id="credits">
          <div className="sec-label">02 // CREDITS</div>
          <h2>Previous productions</h2>
          <div className="credits">
            {credits.map((c) => (
              <div className={"credit" + (c.now ? " now" : "")} key={c.role}>
                <div className="yr">{c.yr}</div>
                <div className="role">
                  {c.role}
                  <small>{c.desc}</small>
                </div>
                <div className="co">{c.co}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <div className="sec-label">03 // SPECIAL SKILLS</div>
          <h2>Range</h2>
          <div className="sec-note">What the talent can do on camera without a double.</div>
          <div className="skills">
            {skills.map((g) => (
              <div className="skillbox" key={g.title}>
                <h5>{g.title}</h5>
                <div className="chips">
                  {g.items.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOOK */}
        <section id="book" style={{ borderBottom: "none" }}>
          <div className="sec-label">04 // BOOK THIS TALENT</div>
          <h2>Open for the next production</h2>
          <div className="book">
            <div>
              <p className="booknote">Contract commissions and full-time roles. Direct line:</p>
              <div className="lines">
                <a href="mailto:kalgetachew375@gmail.com"><span>EMAIL</span><span>kalgetachew375@gmail.com</span></a>
                <a href="https://github.com/Chaos-19" target="_blank" rel="noopener"><span>GITHUB</span><span>@Chaos-19 ↗</span></a>
                <a href="https://www.linkedin.com/in/kalkidan-getachew-bab252230" target="_blank" rel="noopener"><span>LINKEDIN</span><span>kalkidan-getachew ↗</span></a>
                <a href="https://t.me/Chaos831" target="_blank" rel="noopener"><span>TELEGRAM</span><span>@Chaos831 ↗</span></a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <footer>
          <span>
            © MMXXVI KALKIDAN GETACHEW · <b>CHAOSDEV PRODUCTIONS</b>
          </span>
          <span>SHOT ON LOCATION IN ADDIS ABABA, ETHIOPIA</span>
        </footer>
      </main>
    </>
  );
}
