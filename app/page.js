import Nav from "./components/Nav";
import DotPortrait from "./components/DotPortrait";
import Reveal from "./components/Reveal";
import RideForm from "./components/RideForm";
import TechMarquee from "./components/TechMarquee";
import CountUp from "./components/CountUp";
import Scramble from "./components/Scramble";
import Effects from "./components/Effects";
import LiveApps from "./components/LiveApps";
import ArchButton from "./components/ArchButton";
import DotGlobe from "./components/DotGlobe";
import portrait from "../public/images/amar-portrait.jpg";
import {
  profile,
  stats,
  about,
  experience,
  projects,
  stack,
  offline,
  features,
  techIcons,
  techIconSrc,
  recognitions,
} from "./data/profile";

function Label({ n, children }) {
  return (
    <p className="label">
      <span className="label-n">[{n}]</span> <Scramble text={children} />
    </p>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

const ticker = [
  "Node.js", "PostgreSQL", "Azure", "React", "Claude", "RAG", "Agents",
  "FastAPI", "AKS", "pgvector", "Next.js", "TypeScript",
];

export default function Home() {
  const { links } = profile;

  return (
    <>
      <div className="grid-bg" aria-hidden="true" />
      <Effects />
      <Nav />

      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="chip">
              <span className="dot-live" /> {profile.status}
            </p>
            <h1 className="hero-name">
              <span>AMAR</span>
              <span>KUMARA<i className="pixel" /></span>
            </h1>
            <div className="hero-lines">
              {profile.headline.map((h, i) => (
                <span key={h} style={{ animationDelay: `${600 + i * 180}ms` }}>
                  {h}
                </span>
              ))}
            </div>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-solid">
                See the work <Arrow />
              </a>
              {links.resume ? (
                <a href={links.resume} className="btn btn-ghost" download>
                  Download CV
                </a>
              ) : (
                <a href="#contact" className="btn btn-ghost">
                  Get in touch
                </a>
              )}
            </div>
            <dl className="hero-meta">
              <div>
                <dt>Role</dt>
                <dd>{profile.role}</dd>
              </div>
              <div>
                <dt>At</dt>
                <dd>{profile.company}</dd>
              </div>
              <div>
                <dt>Base</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual">
            <div className="glyph-frame">
              <i className="glyph g1" />
              <i className="glyph g2" />
              <i className="glyph g3" />
              <i className="glyph g4" />
              <DotPortrait src={portrait.src} alt="Amar Kumara in the mountains" />
              <span className="frame-tag"><span className="on-hover">HOVER</span><span className="on-touch">TAP</span> ▸ REAL</span>
            </div>
          </div>
        </section>

        {/* ───────── TICKER ───────── */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i}>
                {t} <b>✦</b>
              </span>
            ))}
          </div>
        </div>

        {/* ───────── STATS ───────── */}
        <section className="wrap stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="widget">
              <span className="widget-value"><CountUp value={s.value} /></span>
              <span className="widget-label">{s.label}</span>
              <span className="widget-dots" aria-hidden="true" />
            </Reveal>
          ))}
        </section>

        {/* ───────── LIVE NOW (proof of work) ───────── */}
        <section id="live" className="wrap section live">
          <Label n="00">Live now</Label>
          <div className="live-head">
            <Reveal as="h2" className="section-title">
              Not screenshots<i className="pixel" /> <em>Running</em> software<i className="pixel" />
            </Reveal>
            <Reveal as="p" className="live-sub" delay={100}>
              Production apps I built and run on my own server — Oracle Cloud VM, Docker, Nginx, HTTPS.
              Each card pings the app from your browser right now.
            </Reveal>
          </div>
          <Reveal delay={150}>
            <LiveApps />
          </Reveal>
        </section>

        {/* ───────── ABOUT ───────── */}
        <section id="about" className="wrap section">
          <Label n="01">About</Label>
          <div className="about">
            <Reveal as="h2" className="section-title">
              I make complex systems <em>feel</em> simple.
            </Reveal>
            <div className="about-body">
              {about.map((p, i) => (
                <Reveal as="p" key={i} delay={i * 100}>
                  {p}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── EXPERIENCE ───────── */}
        <section id="work" className="wrap section">
          <Label n="02">Experience</Label>
          <Reveal className="logo-strip">
            <span className="logo-strip-k">Where I&apos;ve worked &amp; studied</span>
            <ul aria-label="Companies and institutions">
              {experience
                .filter((e, i, all) => all.findIndex((x) => x.company === e.company) === i)
                .map((e) => (
                  <li key={e.company} title={e.company}>
                    {e.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className="logo-img" src={e.logo.src} alt={e.company} style={{ height: e.logo.h }} loading="lazy" />
                    ) : (
                      <span className="logo-word">{e.company}</span>
                    )}
                  </li>
                ))}
            </ul>
          </Reveal>
          <ol className="timeline">
            {experience.map((e) => (
              <Reveal as="li" key={`${e.company}-${e.period}`} className="tl-item">
                <div className="tl-period">
                  {e.period}
                  {e.logo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="logo-img tl-logo" src={e.logo.src} alt="" style={{ height: Math.round(e.logo.h * 0.8) }} loading="lazy" />
                  )}
                </div>
                <div className="tl-main">
                  <h3>
                    {e.company}
                    <span className="tl-role">{e.role}</span>
                  </h3>
                  {e.points.length > 0 && (
                    <ul>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                  {e.tags.length > 0 && (
                    <div className="tags">
                      {e.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="recog">
            <span className="logo-strip-k">Recognitions</span>
            <ul>
              {recognitions.map((r, i) => (
                <Reveal as="li" key={r.title} delay={i * 80} className="recog-item">
                  <span className="recog-title">{r.title}</span>
                  <span className="recog-detail">{r.detail}</span>
                  <span className="recog-when">{r.when}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── PROJECTS ───────── */}
        <section id="projects" className="wrap section">
          <Label n="03">Selected projects</Label>
          <div className="projects">
            {projects.map((p, i) => {
              return (
                <Reveal key={p.id} delay={(i % 2) * 80} className={i === 0 || (i === projects.length - 1 && (projects.length - 1) % 2 === 1) ? "span-2" : ""}>
                  <div className={`project ${p.href ? "is-link" : ""}`}>
                    <div className="project-top">
                      <span className="project-id">{p.id}</span>
                      <span className={`badge badge-${p.status.toLowerCase()}`}>
                        {p.status === "LIVE" && <span className="dot-live" />}
                        {p.status}
                      </span>
                    </div>
                    <h3 className="project-name">{p.name}</h3>
                    <p className="project-kind">{p.kind}</p>
                    <p className="project-summary">{p.summary}</p>
                    <div className="tags">
                      {p.stack.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                    {(p.href || p.arch) && (
                      <div className="project-actions">
                        {p.href && (
                          // Stretched link: its ::after covers the whole card, so the card stays clickable.
                          <a className="project-go project-link" href={p.href} target="_blank" rel="noreferrer">
                            Visit <Arrow />
                          </a>
                        )}
                        {p.arch && <ArchButton id={p.arch} name={p.name} />}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ───────── STACK ───────── */}
        <section className="wrap section">
          <Label n="04">Toolkit</Label>
          <TechMarquee />
          <div className="stack">
            {stack.map((g, i) => (
              <Reveal key={g.group} delay={i * 80} className="stack-col">
                <h4>{g.group}</h4>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>
                      {techIcons[it] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className="stack-icon" src={techIconSrc(techIcons[it])} alt="" width="15" height="15" loading="lazy" />
                      )}
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ───────── OFFLINE ───────── */}
        <section className="wrap section">
          <Label n="05">Off the clock</Label>
          <div className="offline">
            {offline.map((o, i) => (
              <Reveal key={o.k} delay={i * 80} className="off-card">
                <span className="off-k">{o.k}</span>
                <span className="off-v">{o.v}</span>
                <span className="off-d">{o.d}</span>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ───────── RIDE (behind features.ride) ───────── */}
        {features.ride && (
        <section id="ride" className="wrap section">
          <Label n="06">Ride with me</Label>
          <div className="ride">
            <Reveal className="ride-intro">
              <h2 className="section-title">
                Up for a <em>ride</em>?
              </h2>
              <p>
                Weekend runs, sunrise hills, or a longer trip on the Speed 400 — if you ride
                around Bengaluru and want company, drop a note.
              </p>
            </Reveal>
            <Reveal className="ride-card" delay={100}>
              <RideForm />
            </Reveal>
          </div>
        </section>
        )}

        {/* ───────── CONTACT ───────── */}
        <section id="contact" className="wrap section contact">
          <Label n={features.ride ? "07" : "06"}>Contact</Label>
          <div className="contact-grid">
          <div className="contact-main">
          <Reveal as="h2" className="contact-title">
            Let&apos;s build something
            <br />
            <span className="red">that ships</span><i className="pixel" />
          </Reveal>
          <div className="contact-links">
            {links.email && (
              <a href={`mailto:${links.email}`} className="btn btn-solid">
                {links.email} <Arrow />
              </a>
            )}
            {links.linkedin && (
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                LinkedIn <Arrow />
              </a>
            )}
            <a href={links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              GitHub <Arrow />
            </a>
            <a href="#live" className="btn btn-ghost">
              See live apps <Arrow />
            </a>
          </div>
          </div>
          <div className="contact-globe">
            <DotGlobe />
            <p className="globe-caption">
              Based in {profile.location} · working with teams anywhere
            </p>
          </div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="footer-dots">● ● ● ○ ○</span>
        <span>Built with Next.js · Bengaluru</span>
      </footer>
    </>
  );
}
