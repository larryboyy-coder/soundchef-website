"use client";

import { FormEvent, useMemo, useState } from "react";

const directions = [
  {
    number: "01",
    title: "Late Checkout",
    tags: "ALTÉ R&B / 96 BPM",
    note: "Soft distortion, wet drums, last-light melodies.",
    tone: "coral",
  },
  {
    number: "02",
    title: "Pepper & Velvet",
    tags: "AFRO-FUSION / 108 BPM",
    note: "Talking-drum tension under a chrome bassline.",
    tone: "acid",
  },
  {
    number: "03",
    title: "Third Mainland Dreams",
    tags: "ALT-POP / 122 BPM",
    note: "Rush-hour movement with an after-dark finish.",
    tone: "blue",
  },
];

const services = [
  ["PRODUCTION", "From first reference to final bounce—custom beats, arrangement and sonic direction."],
  ["VOCAL PRODUCTION", "Session direction, comping and layers that keep the artist’s character intact."],
  ["MIX / FINISH", "Clean, dimensional mixes with enough texture to feel lived-in, never over-polished."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState(false);

  const mailHref = useMemo(
    () =>
      brief
        ? `mailto:?subject=${encodeURIComponent("Booking inquiry for KỌ́YA")}&body=${encodeURIComponent(brief)}`
        : "#book",
    [brief],
  );

  function createBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "BOOKING INQUIRY — KỌ́YA",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Project: ${data.get("project")}`,
      `Budget: ${data.get("budget")}`,
      `Timeline: ${data.get("timeline")}`,
      "",
      "The vision:",
      `${data.get("vision")}`,
    ].join("\n");

    setBrief(message);
    setCopied(false);
    window.setTimeout(() => {
      document.getElementById("booking-ready")?.focus();
    }, 0);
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
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Koya home">
          KỌ́YA<span>®</span>
        </a>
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
          <a href="#sound" onClick={() => setMenuOpen(false)}>Sound</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>World</a>
          <a className="nav-book" href="#book" onClick={() => setMenuOpen(false)}>Book a session ↗</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Producer · Lagos / Worldwide</p>
          <h1>
            SOUND<br />
            <em>FIRST.</em>
          </h1>
          <div className="hero-bottom">
            <p>
              Genre-fluid production for artists who would rather make a new lane
              than fit an old one.
            </p>
            <a className="round-link" href="#book" aria-label="Start a booking request">
              <span>START A<br />PROJECT</span>
              <strong>↘</strong>
            </a>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract record artwork inspired by Lagos nightlife">
          <div className="city-code">LOS · 06°27′N</div>
          <div className="record-shell">
            <div className="record">
              <span className="record-label">KỌ́YA<br /><small>SIDE A</small></span>
            </div>
          </div>
          <p className="vertical-note">MADE IN THE MIDDLE OF EVERYTHING</p>
          <div className="tape-note">NO BORING<br />BOUNCES</div>
        </div>
      </section>

      <div className="ticker" aria-label="Genres and services">
        <div>
          <span>ALTÉ</span><i>✦</i><span>AFRO-FUSION</span><i>✦</i><span>R&B</span><i>✦</i>
          <span>ALT-POP</span><i>✦</i><span>SONIC DIRECTION</span><i>✦</i><span>VOCAL PRODUCTION</span><i>✦</i>
        </div>
      </div>

      <section className="sound-section" id="sound">
        <div className="section-heading">
          <p>01 / THE SOUND</p>
          <h2>Three ways<br />into the world.</h2>
          <p className="section-intro">Not presets. Starting points. Every record gets its own weather.</p>
        </div>
        <div className="direction-list">
          {directions.map((direction) => (
            <article className={`direction-card ${direction.tone}`} key={direction.number}>
              <div className="card-top"><span>{direction.number}</span><span>{direction.tags}</span></div>
              <div className="mini-disc" aria-hidden="true"><i /></div>
              <div>
                <h3>{direction.title}</h3>
                <p>{direction.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto" id="about">
        <p className="manifesto-kicker">BUILT IN LAGOS. MADE TO TRAVEL.</p>
        <p className="manifesto-copy">
          Rooted in <span>rhythm</span>, raised on beautiful contradictions: danfo horns and soft synths,
          Sunday clothes and Friday-night distortion. The work lives between the underground and the
          wide-open world—always human, always unmistakable.
        </p>
        <div className="manifesto-stamp" aria-hidden="true">ORIGINAL<br />PRESSING</div>
      </section>

      <section className="services" id="services">
        <div className="section-heading light-heading">
          <p>02 / SERVICES</p>
          <h2>Bring the feeling.<br />We’ll build the record.</h2>
        </div>
        <div className="service-list">
          {services.map(([title, description], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="studio-note">
          <span className="availability-dot" />
          <p><strong>NOW BOOKING</strong><br />SELECT SESSIONS & REMOTE PROJECTS · Q4 2026</p>
          <p className="location">LAGOS<br />↔ WORLDWIDE</p>
        </div>
      </section>

      <section className="process">
        <p>HOW IT MOVES</p>
        <ol>
          <li><span>1</span><strong>Send the vision</strong><small>References, timeline, budget and what the record needs to feel like.</small></li>
          <li><span>2</span><strong>Lock the direction</strong><small>A focused call, clear scope and a creative route we both believe in.</small></li>
          <li><span>3</span><strong>Make it undeniable</strong><small>Build, refine and finish the record with intention in every detail.</small></li>
        </ol>
      </section>

      <section className="booking" id="book">
        <div className="booking-lead">
          <p>03 / BOOKING</p>
          <h2>LET’S MAKE<br /><em>THE ONE.</em></h2>
          <p>Tell us where the music is now and where you want it to go. Serious ideas, rough demos and strange references are all welcome.</p>
        </div>

        {!brief ? (
          <form className="booking-form" onSubmit={createBrief}>
            <label>
              <span>Your name</span>
              <input name="name" type="text" placeholder="WHAT SHOULD WE CALL YOU?" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" placeholder="YOU@EMAIL.COM" required />
            </label>
            <label>
              <span>Project type</span>
              <select name="project" defaultValue="" required>
                <option value="" disabled>CHOOSE ONE</option>
                <option>Single production</option>
                <option>EP / project</option>
                <option>Vocal production</option>
                <option>Mix / finish</option>
                <option>Sonic direction</option>
              </select>
            </label>
            <label>
              <span>Working budget</span>
              <select name="budget" defaultValue="" required>
                <option value="" disabled>SELECT A RANGE</option>
                <option>₦250k – ₦500k</option>
                <option>₦500k – ₦1m</option>
                <option>₦1m+</option>
                <option>Let’s discuss</option>
              </select>
            </label>
            <label>
              <span>Ideal timeline</span>
              <input name="timeline" type="text" placeholder="E.G. NOVEMBER 2026" required />
            </label>
            <label className="full-field">
              <span>The vision</span>
              <textarea name="vision" rows={4} placeholder="TELL US ABOUT THE SOUND, THE STORY AND ANY REFERENCES..." required />
            </label>
            <button type="submit">CREATE BOOKING BRIEF <span>↗</span></button>
            <small>Creates a ready-to-send email. No account needed.</small>
          </form>
        ) : (
          <div className="brief-ready" id="booking-ready" tabIndex={-1}>
            <p className="ready-label">YOUR BRIEF IS READY</p>
            <h3>Nice. Let’s put it in the right inbox.</h3>
            <p>Open the brief in your email app, then add the producer’s booking address before sending.</p>
            <div className="brief-actions">
              <a href={mailHref}>OPEN IN EMAIL ↗</a>
              <button type="button" onClick={copyBrief}>{copied ? "COPIED ✓" : "COPY BRIEF"}</button>
            </div>
            <button className="start-over" type="button" onClick={() => setBrief("")}>← EDIT DETAILS</button>
          </div>
        )}
      </section>

      <footer>
        <a className="wordmark footer-mark" href="#top">KỌ́YA<span>®</span></a>
        <p>PRODUCTION FOR THE ONES<br />MAKING THEIR OWN LANE.</p>
        <div className="footer-links">
          <a href="#sound">Sound</a><a href="#services">Services</a><a href="#book">Booking</a>
        </div>
        <p className="footer-meta">LAGOS, NG · WORLDWIDE<br />© 2026 KỌ́YA</p>
      </footer>
    </main>
  );
}
