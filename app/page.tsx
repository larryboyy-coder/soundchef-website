"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

const developmentTracks = [
  {
    number: "01",
    title: "Artist Sound Development",
    description: "Define the sonic codes, references and creative boundaries that make the artist instantly recognizable.",
    meta: "IDENTITY / DIRECTION / WORLD",
  },
  {
    number: "02",
    title: "Record Development",
    description: "Shape ideas into undeniable records through production, arrangement, vocal direction and ruthless refinement.",
    meta: "WRITING / PRODUCTION / FINISH",
  },
  {
    number: "03",
    title: "Executive Production",
    description: "Hold the full project vision—from sequencing and cohesion to the final creative decisions that make the body of work land.",
    meta: "COHESION / SEQUENCING / DELIVERY",
  },
];

const processSteps = [
  ["01", "Discovery", "The artist, the ambition, the references—and the gap between where the music is and where it needs to go."],
  ["02", "Direction", "A focused sonic thesis, project map and creative rules every collaborator can build from."],
  ["03", "Development", "Songs are written, produced, challenged and rebuilt until the project speaks in one voice."],
  ["04", "Delivery", "Final sequencing, production oversight and a complete body of work ready to leave The Kitchen."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const mailHref = useMemo(
    () => brief ? `mailto:?subject=${encodeURIComponent("Project development application — Soundchef")}&body=${encodeURIComponent(brief)}` : "#apply",
    [brief],
  );

  function createBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "PROJECT DEVELOPMENT APPLICATION — SOUNDCHEF",
      "",
      `Name / artist name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Project stage: ${data.get("stage")}`,
      `Timeline: ${data.get("timeline")}`,
      `Primary need: ${data.get("need")}`,
      "",
      "The vision:",
      `${data.get("vision")}`,
    ].join("\n");
    setBrief(message);
    setCopied(false);
    window.setTimeout(() => document.getElementById("application-ready")?.focus(), 0);
  }

  async function copyBrief() {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Soundchef home">
          SOUND<span>CHEF</span>
        </a>
        <p className="header-location">THE KITCHEN<br />LAGOS, NG</p>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
        <nav id="site-nav" className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#development" onClick={() => setMenuOpen(false)}>Development</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>Process</a>
          <a className="nav-apply" href="#apply" onClick={() => setMenuOpen(false)}>Apply ↗</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="live-dot" aria-hidden="true" />
            <p>Artist sound development<br />+ executive production</p>
            <p>Est. in Lagos<br />Built for anywhere</p>
          </div>
          <h1 id="hero-title">
            <span>WE BUILD</span>
            <span>RECORDS INTO</span>
            <em>projects.</em>
          </h1>
          <div className="hero-actions">
            <p>For artists ready to turn a sound into a world—and a collection of songs into a complete body of work.</p>
            <a className="primary-action" href="#apply">
              <span>APPLY FOR PROJECT<br />DEVELOPMENT</span>
              <strong aria-hidden="true">↗</strong>
            </a>
          </div>
        </div>

        <figure className="hero-visual">
          <img src="/soundchef-portrait.jpg" alt="Moses Igwe, Soundchef" />
          <div className="red-wash" aria-hidden="true" />
          <figcaption>
            <span>MOSES IGWE</span>
            <span>PRODBYSOUNDCHEF®</span>
          </figcaption>
          <div className="image-note" aria-hidden="true">DIRECTION<br />DEVELOPMENT<br />DELIVERY</div>
        </figure>
      </section>

      <div className="ticker" aria-label="Soundchef disciplines">
        <div>
          <span>ARTIST DEVELOPMENT</span><i>✦</i><span>EXECUTIVE PRODUCTION</span><i>✦</i>
          <span>SONIC DIRECTION</span><i>✦</i><span>THE KITCHEN, LAGOS</span><i>✦</i>
        </div>
      </div>

      <section className="about-section" id="about">
        <div className="section-index" data-reveal>
          <span>01 / ABOUT</span>
          <span>MOSES IGWE<br />SOUNDCHEF</span>
        </div>
        <div className="about-statement" data-reveal>
          <p className="statement-kicker">MORE THAN A COLLECTION OF SONGS</p>
          <h2>A record can catch attention. A <em>project</em> can define an artist.</h2>
        </div>
        <div className="about-grid">
          <figure className="studio-image" data-reveal>
            <img src="/soundchef-studio.jpg" alt="Production desk and studio monitor at The Kitchen in Lagos" />
            <figcaption><span>THE KITCHEN</span><span>LAGOS, NIGERIA</span></figcaption>
          </figure>
          <div className="about-copy" data-reveal>
            <p className="dropcap">Soundchef works with artists at the point where instinct needs structure: clarifying the sound, strengthening the records and protecting the vision across an entire project.</p>
            <p>The work moves between close creative direction and executive oversight. Every choice—production, writing, sequence, feature, texture—has to serve the artist’s world.</p>
            <blockquote>“We don’t stop at making songs. We build the system that makes the project feel inevitable.”</blockquote>
            <a href="https://www.instagram.com/prodbysoundchef/" target="_blank" rel="noreferrer">FOLLOW THE PROCESS ON INSTAGRAM ↗</a>
          </div>
        </div>
      </section>

      <section className="development-section" id="development">
        <div className="section-index dark-index" data-reveal>
          <span>02 / DEVELOPMENT</span>
          <span>THE PROJECT<br />ARCHITECTURE</span>
        </div>
        <div className="development-heading" data-reveal>
          <h2>FROM FIRST<br /><em>INSTINCT</em> TO<br />FINAL MASTER.</h2>
          <p>Come with a demo, a folder of fragments or a nearly finished project that is not landing yet. The process meets the music where it is.</p>
        </div>
        <div className="development-list">
          {developmentTracks.map((track) => (
            <article key={track.number} data-reveal>
              <div className="track-number"><span>{track.number}</span><i aria-hidden="true">↗</i></div>
              <h3>{track.title}</h3>
              <p>{track.description}</p>
              <small>{track.meta}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="process-lead" data-reveal>
          <p>03 / THE PROCESS</p>
          <h2>ONE VISION.<br />FOUR MOVES.</h2>
          <span>Every project is different. The discipline is not.</span>
        </div>
        <ol className="process-list">
          {processSteps.map(([number, title, description]) => (
            <li key={number} data-reveal>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <i aria-hidden="true">●</i>
            </li>
          ))}
        </ol>
      </section>

      <section className="application-section" id="apply">
        <div className="application-lead" data-reveal>
          <p>04 / APPLY</p>
          <h2>BRING THE<br />VISION TO<br /><em>THE KITCHEN.</em></h2>
          <div className="application-note">
            <span className="live-dot" aria-hidden="true" />
            <p>Project development applications<br />Lagos + worldwide</p>
          </div>
        </div>

        {!brief ? (
          <form className="application-form" onSubmit={createBrief} data-reveal>
            <label>
              <span>Name / artist name</span>
              <input name="name" type="text" placeholder="WHAT SHOULD WE CALL YOU?" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" placeholder="YOU@EMAIL.COM" required />
            </label>
            <label>
              <span>Where is the project?</span>
              <select name="stage" defaultValue="" required>
                <option value="" disabled>SELECT A STAGE</option>
                <option>Early ideas / demos</option>
                <option>Writing and production</option>
                <option>Almost complete, needs direction</option>
                <option>Ready for executive production</option>
              </select>
            </label>
            <label>
              <span>Ideal timeline</span>
              <input name="timeline" type="text" placeholder="E.G. OCTOBER 2026" required />
            </label>
            <label className="full-field">
              <span>Primary need</span>
              <select name="need" defaultValue="" required>
                <option value="" disabled>CHOOSE THE BEST FIT</option>
                <option>Artist sound development</option>
                <option>Record development</option>
                <option>Executive production</option>
                <option>A combination / not sure yet</option>
              </select>
            </label>
            <label className="full-field">
              <span>Tell us about the vision</span>
              <textarea name="vision" rows={5} placeholder="WHAT ARE YOU BUILDING, WHAT SHOULD IT FEEL LIKE, AND WHAT IS GETTING IN THE WAY?" required />
            </label>
            <button type="submit">BUILD MY APPLICATION BRIEF <strong>↗</strong></button>
            <small>Your details stay in your browser. You decide where to send the finished brief.</small>
          </form>
        ) : (
          <div className="application-ready" id="application-ready" tabIndex={-1} data-reveal>
            <p>APPLICATION BRIEF READY</p>
            <h3>Now send the vision.</h3>
            <span>Open the brief in your email app or copy it, then send it directly to Soundchef through your preferred channel.</span>
            <div className="ready-actions">
              <a href={mailHref}>OPEN IN EMAIL ↗</a>
              <button type="button" onClick={copyBrief}>{copied ? "COPIED ✓" : "COPY BRIEF"}</button>
              <a href="https://www.instagram.com/prodbysoundchef/" target="_blank" rel="noreferrer">OPEN INSTAGRAM ↗</a>
            </div>
            <button className="edit-brief" type="button" onClick={() => setBrief("")}>← EDIT APPLICATION</button>
          </div>
        )}
      </section>

      <footer>
        <a className="footer-wordmark" href="#top">SOUND<span>CHEF</span></a>
        <p>ARTIST SOUND DEVELOPMENT<br />+ EXECUTIVE PRODUCTION</p>
        <div className="footer-links"><a href="#about">About</a><a href="#development">Development</a><a href="#process">Process</a><a href="#apply">Apply</a></div>
        <p className="footer-meta">THE KITCHEN · LAGOS<br />© 2026 MOSES IGWE</p>
      </footer>
    </main>
  );
}
