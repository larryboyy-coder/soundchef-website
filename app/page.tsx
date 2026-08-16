"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

const modules = [
  {
    code: "MOD_01",
    title: "SONIC IDENTITY",
    signal: "FOUNDATION",
    description: "Define the repeatable sonic codes that make an artist recognizable before the vocal even enters.",
    output: ["REFERENCE MATRIX", "PRODUCTION LANGUAGE", "VOCAL CHARACTER", "WORLD RULES"],
  },
  {
    code: "MOD_02",
    title: "RECORD DEVELOPMENT",
    signal: "CONSTRUCTION",
    description: "Turn fragments, demos and promising songs into records with shape, tension and undeniable replay value.",
    output: ["SONG ARCHITECTURE", "CUSTOM PRODUCTION", "VOCAL DIRECTION", "FINAL REFINEMENT"],
  },
  {
    code: "MOD_03",
    title: "EXECUTIVE PRODUCTION",
    signal: "COHESION",
    description: "Protect the project-level vision across every song, collaborator, decision and final sequence.",
    output: ["PROJECT THESIS", "CREATIVE OVERSIGHT", "SEQUENCING", "DELIVERY SYSTEM"],
  },
];

function SignalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0.68;
    let pointerY = 0.44;

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(time: number) {
      context.clearRect(0, 0, width, height);
      const originX = width * pointerX;
      const originY = height * pointerY;
      const tick = reducedMotion ? 700 : time;

      context.lineWidth = 1;
      for (let ring = 0; ring < 8; ring += 1) {
        const radius = 88 + ring * 54 + Math.sin(tick * 0.0007 + ring) * 12;
        context.beginPath();
        context.strokeStyle = ring % 2 === 0 ? "rgba(198,255,56,.16)" : "rgba(112,93,255,.18)";
        context.arc(originX, originY, radius, 0, Math.PI * 2);
        context.stroke();
      }

      context.beginPath();
      for (let x = -20; x <= width + 20; x += 8) {
        const distance = Math.abs(x - originX);
        const energy = Math.max(0, 1 - distance / (width * 0.72));
        const y = height * 0.72 + Math.sin(x * 0.018 + tick * 0.0018) * 34 * energy + Math.sin(x * 0.006 - tick * 0.001) * 18;
        if (x === -20) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = "rgba(198,255,56,.7)";
      context.lineWidth = 1.4;
      context.stroke();

      for (let index = 0; index < 38; index += 1) {
        const angle = index * 2.399 + tick * 0.00006;
        const orbit = 70 + (index % 9) * 36;
        const x = originX + Math.cos(angle) * orbit;
        const y = originY + Math.sin(angle) * orbit;
        context.fillStyle = index % 4 === 0 ? "rgba(198,255,56,.78)" : "rgba(243,241,232,.28)";
        context.fillRect(x, y, index % 4 === 0 ? 3 : 1.5, index % 4 === 0 ? 3 : 1.5);
      }

      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
    }

    function move(event: PointerEvent) {
      const bounds = canvas.getBoundingClientRect();
      pointerX = Math.min(0.86, Math.max(0.14, (event.clientX - bounds.left) / bounds.width));
      pointerY = Math.min(0.74, Math.max(0.22, (event.clientY - bounds.top) / bounds.height));
    }

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", move);
    draw(0);
    if (!reducedMotion) frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas className="signal-field" ref={canvasRef} aria-hidden="true" />;
}

function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      frame = window.requestAnimationFrame(update);
    }
    frame = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModule, setActiveModule] = useState(0);
  const [intakeStep, setIntakeStep] = useState(0);
  const [projectType, setProjectType] = useState("");
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState(false);
  const selectedModule = modules[activeModule];

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-enter]"));
    if (reducedMotion) {
      targets.forEach((target) => target.classList.add("entered"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("entered")),
      { threshold: 0.14 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const mailHref = useMemo(
    () => brief ? `mailto:?subject=${encodeURIComponent("Soundchef project intake")}&body=${encodeURIComponent(brief)}` : "#intake",
    [brief],
  );

  function chooseSystem(type: string) {
    setProjectType(type);
    setIntakeStep(1);
  }

  function generatePacket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const packet = [
      "SOUNDCHEF / PROJECT INTAKE PACKET",
      "---------------------------------",
      `System: ${projectType}`,
      `Artist: ${form.get("artist")}`,
      `Email: ${form.get("email")}`,
      `Current stage: ${form.get("stage")}`,
      `Target window: ${form.get("window")}`,
      "",
      "Project signal:",
      `${form.get("signal")}`,
    ].join("\n");
    setBrief(packet);
    setCopied(false);
    setIntakeStep(2);
    window.setTimeout(() => document.getElementById("packet-ready")?.focus(), 0);
  }

  async function copyPacket() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="sound-os" id="top">
      <ScrollProgress />
      <header className="hud-header">
        <a className="os-brand" href="#top" aria-label="Soundchef home">
          <span>SC</span><i>/</i>OS
        </a>
        <div className="system-state"><i /> SYSTEM ONLINE <span>01:26 WAT</span></div>
        <button
          className="menu-trigger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="hud-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "CLOSE [×]" : "MENU [+]"}
        </button>
        <nav id="hud-nav" className={menuOpen ? "is-open" : ""} aria-label="Main navigation">
          <a href="#protocol" onClick={() => setMenuOpen(false)}>PROTOCOL</a>
          <a href="#modules" onClick={() => setMenuOpen(false)}>MODULES</a>
          <a href="#intake" onClick={() => setMenuOpen(false)}>INTAKE</a>
        </nav>
      </header>

      <section className="os-hero" aria-labelledby="hero-title">
        <SignalField />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-meta">
          <p><span>SUBJECT</span> MOSES IGWE</p>
          <p><span>FUNCTION</span> SOUND DEVELOPMENT</p>
          <p><span>BASE</span> THE KITCHEN / LAGOS</p>
        </div>

        <div className="hero-title-wrap">
          <p className="boot-label">ARTIST DEVELOPMENT SYSTEM <span>V1.0</span></p>
          <h1 id="hero-title"><span>SOUND</span><span>CHEF</span></h1>
          <p className="hero-thesis">WE BUILD RECORDS<br />INTO <em>PROJECTS.</em></p>
        </div>

        <div className="portrait-portal" aria-label="Portrait of Soundchef, Moses Igwe">
          <img src="/soundchef-portrait.jpg" alt="Moses Igwe, Soundchef" />
          <div className="portal-scan" aria-hidden="true" />
          <span className="portal-id">ID_001 / MOS-IGW</span>
        </div>

        <div className="hero-command">
          <p>For artists ready to evolve a sound into a complete world.</p>
          <a href="#intake"><span>INITIALIZE<br />A PROJECT</span><strong>↗</strong></a>
        </div>

        <div className="system-dock" aria-label="Soundchef capabilities">
          <div><span>01</span><p>SONIC<br />IDENTITY</p><i>ACTIVE</i></div>
          <div><span>02</span><p>RECORD<br />DEVELOPMENT</p><i>ACTIVE</i></div>
          <div><span>03</span><p>EXECUTIVE<br />PRODUCTION</p><i>ACTIVE</i></div>
          <div className="dock-signal"><b>38.4</b><small>CREATIVE SIGNAL</small></div>
        </div>
      </section>

      <section className="protocol-section" id="protocol">
        <div className="section-terminal" data-enter>
          <span>SC_PROTOCOL</span>
          <span>INPUT → IDENTITY → PROJECT</span>
          <i>02</i>
        </div>
        <div className="protocol-core">
          <div className="protocol-title" data-enter>
            <p>THE OPERATING PRINCIPLE</p>
            <h2>SONGS ARE<br />THE INPUT.<br /><em>THE ARTIST</em><br />IS THE SYSTEM.</h2>
          </div>
          <div className="protocol-data" data-enter>
            <div className="data-pulse" aria-hidden="true"><span /><span /><span /><span /><span /></div>
            <p>Soundchef works where raw instinct meets deliberate architecture—developing the sound, the records and the complete project as one connected system.</p>
            <dl>
              <div><dt>LOCATION</dt><dd>THE KITCHEN / LAGOS</dd></div>
              <div><dt>OPERATOR</dt><dd>MOSES IGWE</dd></div>
              <div><dt>MODE</dt><dd>DEVELOPMENT + EXECUTION</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="modules-section" id="modules">
        <div className="section-terminal inverse-terminal" data-enter>
          <span>SC_MODULES</span>
          <span>SELECT CAPABILITY</span>
          <i>03</i>
        </div>
        <div className="module-console" data-enter>
          <div className="module-selector" role="tablist" aria-label="Development modules">
            {modules.map((module, index) => (
              <button
                key={module.code}
                id={`module-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeModule === index}
                aria-controls="module-output"
                onClick={() => setActiveModule(index)}
              >
                <span>{module.code}</span>
                <strong>{module.title}</strong>
                <i>{activeModule === index ? "RUNNING" : "STANDBY"}</i>
              </button>
            ))}
          </div>
          <div className="module-output" id="module-output" role="tabpanel" aria-labelledby={`module-tab-${activeModule}`}>
            <div className="output-head"><span>{selectedModule.code}</span><i>{selectedModule.signal}</i></div>
            <h2>{selectedModule.title}</h2>
            <p>{selectedModule.description}</p>
            <div className="output-grid">
              {selectedModule.output.map((item, index) => (
                <div key={item}><span>0{index + 1}</span><p>{item}</p><i aria-hidden="true" /></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="architecture-section">
        <div className="architecture-head" data-enter>
          <p>SC_SIGNAL_FLOW / LIVE</p>
          <h2>HOW A SOUND<br />BECOMES A <em>WORLD.</em></h2>
        </div>
        <div className="signal-architecture" data-enter>
          {[
            ["01", "CAPTURE", "Raw instinct, references, fragments"],
            ["02", "ENCODE", "Identity, tension, creative rules"],
            ["03", "BUILD", "Records, performance, refinement"],
            ["04", "SEQUENCE", "Narrative, cohesion, final shape"],
            ["05", "TRANSMIT", "A complete project, ready to move"],
          ].map(([number, title, detail], index) => (
            <article key={number}>
              <span>{number}</span>
              <div className="signal-node"><i /><b style={{ "--delay": `${index * .18}s` } as React.CSSProperties} /></div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="signal-room">
        <img src="/soundchef-studio.jpg" alt="Soundchef's production workspace at The Kitchen in Lagos" />
        <div className="room-filter" aria-hidden="true" />
        <div className="room-orbit" aria-hidden="true"><i /><i /><i /></div>
        <div className="room-copy" data-enter>
          <p>PHYSICAL NODE / LOS_01</p>
          <h2>THE<br />KITCHEN.</h2>
          <span>One room. Full signal.<br />Lagos, Nigeria.</span>
        </div>
        <div className="room-status" data-enter><i /> SESSION ENVIRONMENT ONLINE</div>
      </section>

      <section className="intake-section" id="intake">
        <div className="intake-map" data-enter>
          <p>SC_INTAKE</p>
          <h2>ENTER<br />THE<br /><em>SYSTEM.</em></h2>
          <div className="step-map" aria-label={`Project intake step ${intakeStep + 1} of 3`}>
            {["SELECT", "TRANSMIT", "READY"].map((label, index) => (
              <div className={intakeStep >= index ? "active" : ""} key={label}><span>0{index + 1}</span><i /><p>{label}</p></div>
            ))}
          </div>
        </div>

        <div className="intake-console" data-enter>
          <div className="console-bar"><span>PROJECT_INTAKE.EXE</span><i>SECURE LOCAL SESSION</i></div>
          {intakeStep === 0 && (
            <div className="intake-select">
              <p className="console-prompt">&gt; SELECT THE SYSTEM YOUR PROJECT NEEDS</p>
              {modules.map((module) => (
                <button type="button" key={module.code} onClick={() => chooseSystem(module.title)}>
                  <span>[ {module.code} ]</span><strong>{module.title}</strong><i>↗</i>
                </button>
              ))}
              <small>NOT SURE? SELECT THE CLOSEST FIT. THE DIRECTION CAN CHANGE AFTER DISCOVERY.</small>
            </div>
          )}

          {intakeStep === 1 && (
            <form className="intake-form" onSubmit={generatePacket}>
              <p className="console-prompt">&gt; SYSTEM SELECTED: <span>{projectType}</span></p>
              <div className="input-row">
                <label><span>ARTIST / NAME</span><input name="artist" type="text" placeholder="IDENTIFY YOURSELF" required /></label>
                <label><span>RETURN EMAIL</span><input name="email" type="email" placeholder="YOU@EMAIL.COM" required /></label>
              </div>
              <div className="input-row">
                <label><span>CURRENT STAGE</span><select name="stage" defaultValue="" required><option value="" disabled>SELECT STATE</option><option>Fragments / demos</option><option>Writing + production</option><option>Project nearly complete</option><option>Needs executive oversight</option></select></label>
                <label><span>TARGET WINDOW</span><input name="window" type="text" placeholder="E.G. Q4 2026" required /></label>
              </div>
              <label><span>PROJECT SIGNAL</span><textarea name="signal" rows={6} placeholder="WHAT ARE YOU BUILDING? WHAT SHOULD THE WORLD FEEL? WHAT IS BLOCKING THE PROJECT?" required /></label>
              <div className="form-command"><button type="button" onClick={() => setIntakeStep(0)}>← BACK</button><button type="submit">GENERATE INTAKE PACKET ↗</button></div>
              <small>NO DATA LEAVES THIS PAGE. YOU CHOOSE HOW TO SEND THE GENERATED PACKET.</small>
            </form>
          )}

          {intakeStep === 2 && (
            <div className="packet-ready" id="packet-ready" tabIndex={-1}>
              <div className="packet-check" aria-hidden="true">✓</div>
              <p className="console-prompt">&gt; PACKET COMPILED SUCCESSFULLY</p>
              <h3>YOUR SIGNAL<br />IS READY.</h3>
              <p>Copy the packet, open it in your email app, or continue the conversation with Soundchef on Instagram.</p>
              <div className="packet-actions"><button type="button" onClick={copyPacket}>{copied ? "PACKET COPIED ✓" : "COPY PACKET"}</button><a href={mailHref}>OPEN EMAIL ↗</a><a href="https://www.instagram.com/prodbysoundchef/" target="_blank" rel="noreferrer">OPEN INSTAGRAM ↗</a></div>
              <button className="reset-packet" type="button" onClick={() => { setIntakeStep(0); setBrief(""); }}>RESET SESSION</button>
            </div>
          )}
        </div>
      </section>

      <footer className="os-footer">
        <a className="os-brand footer-brand" href="#top"><span>SC</span><i>/</i>OS</a>
        <p>ARTIST SOUND DEVELOPMENT<br />+ EXECUTIVE PRODUCTION</p>
        <p>THE KITCHEN / LAGOS<br />AVAILABLE WORLDWIDE</p>
        <a href="https://www.instagram.com/prodbysoundchef/" target="_blank" rel="noreferrer">@PRODBYSOUNDCHEF ↗</a>
        <small>© 2026 MOSES IGWE / ALL SYSTEMS ORIGINAL</small>
      </footer>
    </main>
  );
}
