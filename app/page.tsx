"use client";

import { useEffect, useState } from "react";

const capabilities = [
  ["01", "Artist Sound Development"],
  ["02", "Executive Production"],
  ["03", "Project Direction"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-fade]"));
    if (reduced) {
      items.forEach((item) => item.classList.add("shown"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("shown")),
      { threshold: 0.16 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="top">
      <header className="clean-header">
        <a className="brand" href="#top">Soundchef</a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="clean-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="clean-nav" className={menuOpen ? "open" : ""} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>What I do</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="intro-label" data-fade><i /> THE KITCHEN · LAGOS</p>
        <figure className="portrait" data-fade>
          <img src="/soundchef-portrait.jpg" alt="Moses Igwe, Soundchef" />
        </figure>
        <h1 id="page-title" data-fade>Soundchef</h1>
        <p className="intro-line" data-fade>Artist Sound Development + Executive Production.</p>
        <p className="intro-statement" data-fade>We build records into projects.</p>
        <div className="intro-links" data-fade>
          <a className="primary-link" href="#contact">Project development</a>
          <a href="https://www.instagram.com/prodbysoundchef/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </section>

      <section className="about" id="about" data-fade>
        <p className="section-label">ABOUT</p>
        <div>
          <h2>Moses Igwe</h2>
          <p>Producer. Lagos, Nigeria.</p>
        </div>
      </section>

      <section className="work" id="work">
        <p className="section-label" data-fade>WHAT I DO</p>
        <div className="capability-list">
          {capabilities.map(([number, title]) => (
            <article key={number} data-fade>
              <span>{number}</span>
              <h2>{title}</h2>
            </article>
          ))}
        </div>
      </section>

      <figure className="studio" data-fade>
        <img src="/soundchef-studio.jpg" alt="Soundchef's studio at The Kitchen in Lagos" />
        <figcaption><span>THE KITCHEN</span><span>LAGOS, NIGERIA</span></figcaption>
      </figure>

      <section className="contact" id="contact" data-fade>
        <p className="section-label">PROJECT DEVELOPMENT</p>
        <h2>Have a project?</h2>
        <a href="https://www.instagram.com/prodbysoundchef/" target="_blank" rel="noreferrer">Contact Soundchef ↗</a>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">Soundchef</a>
        <p>The Kitchen · Lagos</p>
        <a href="https://www.instagram.com/prodbysoundchef/" target="_blank" rel="noreferrer">@prodbysoundchef ↗</a>
        <small>© 2026 Moses Igwe</small>
      </footer>
    </main>
  );
}
