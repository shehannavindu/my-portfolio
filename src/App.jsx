import { useEffect, useRef, useState } from "react";
import {
  profile, categories, projects, skills, education, contact,
} from "./data.js";

/* ---------- Scroll reveal ---------- */
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setSeen(true),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={seen ? "reveal in" : "reveal"}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- Typing terminal ---------- */
function Terminal() {
  const lines = profile.terminal;
  const [done, setDone] = useState([]);
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState("cmd");
  const [n, setN] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setDone(lines); setI(lines.length); return; }
    if (i >= lines.length) return;
    const text = phase === "cmd" ? lines[i].cmd : lines[i].out;
    if (n < text.length) {
      const t = setTimeout(() => setN(n + 1), phase === "cmd" ? 60 : 22);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      if (phase === "cmd") { setPhase("out"); setN(0); }
      else { setDone((d) => [...d, lines[i]]); setI(i + 1); setPhase("cmd"); setN(0); }
    }, 350);
    return () => clearTimeout(t);
  }, [i, n, phase]);

  const cur = lines[i];
  return (
    <div className="terminal" aria-label="Short introduction">
      <div className="term-bar"><i /><i /><i /><span>navindu@ucsc: ~</span></div>
      <div className="term-body">
        {done.map((l) => (
          <div key={l.cmd}>
            <p><b>$</b> {l.cmd}</p>
            <p className="out">{l.out}</p>
          </div>
        ))}
        {cur && (
          <div>
            <p>
              <b>$</b> {phase === "cmd" ? cur.cmd.slice(0, n) : cur.cmd}
              {phase === "cmd" && <span className="caret" />}
            </p>
            {phase === "out" && (
              <p className="out">{cur.out.slice(0, n)}<span className="caret" /></p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Project modal ---------- */
function Modal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={item.title}>
        <button className="close" onClick={onClose} aria-label="Close">×</button>
        <p className="status-line">{item.category} · {item.status}</p>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <ul className="bullets">
          {item.details.map((d) => <li key={d}>{d}</li>)}
        </ul>
        <ul className="tags">{item.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="modal-links">
          {item.live && <a className="btn primary" href={item.live} target="_blank" rel="noreferrer">Live site</a>}
          {item.repo && <a className="btn" href={item.repo} target="_blank" rel="noreferrer">View code</a>}
          {!item.live && !item.repo && <span className="muted">Links will be added soon.</span>}
        </div>
      </div>
    </div>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("theme") !== "light"; } catch { return true; }
  });
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const [form, setForm] = useState({ name: "", message: "" });

  useEffect(() => {
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);

  const shown = projects.filter((p) => filter === "All" || p.category === filter);
  const base = import.meta.env.BASE_URL;
  const photoSrc = profile.photo ? `${base}${profile.photo}` : "";
  const cvSrc = profile.cv ? `${base}${profile.cv}` : "";

  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name || "your portfolio"}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const nav = [["about", "About"], ["projects", "Projects"], ["skills", "Skills"], ["education", "Education"], ["contact", "Contact"]];

  return (
    <div className="app" data-theme={dark ? "dark" : "light"}>
      <header className="bar">
        <a className="logo" href="#top">{profile.name}</a>
        <nav className={menu ? "open" : ""} aria-label="Sections">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>
          ))}
        </nav>
        <div className="bar-actions">
          <button className="icon" onClick={() => setDark(!dark)} aria-label="Switch light and dark theme">
            {dark ? "Light" : "Dark"}
          </button>
          <button className="icon burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
            Menu
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <p className="role">{profile.role}</p>
            <h1>Hi, I'm {profile.name}.</h1>
            <p className="lead">{profile.intro}</p>
            <div className="actions">
              <a className="btn primary" href="#projects">See my projects</a>
              <a className="btn" href="#contact">Get in touch</a>
              {cvSrc && <a className="btn" href={cvSrc} download>Download CV</a>}
            </div>
            <ul className="socials" aria-label="Links">
              <li><a href={contact.github} target="_blank" rel="noreferrer">GitHub</a></li>
              {contact.linkedin && <li><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>}
              <li><a href={`mailto:${contact.email}`}>Email</a></li>
            </ul>
          </div>
          <div className="hero-side">
            <div className="avatar">
              {photoSrc ? <img src={photoSrc} alt={profile.name} /> : <span>{profile.initials}</span>}
            </div>
            <Terminal />
          </div>
        </section>

        <section id="about">
          <Reveal>
            <h2>About me</h2>
            <div className="about">
              <div>{profile.about.map((p, i) => <p key={i}>{p}</p>)}</div>
              <dl className="facts">
                {profile.facts.map((f) => (
                  <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
                ))}
              </dl>
            </div>
          </Reveal>
        </section>

        <section id="projects">
          <Reveal>
            <h2>Projects</h2>
            <div className="filters" role="group" aria-label="Filter projects">
              {categories.map((c) => (
                <button key={c} className={c === filter ? "chip active" : "chip"}
                  onClick={() => setFilter(c)} aria-pressed={c === filter}>{c}</button>
              ))}
            </div>
            <ul className="project-grid">
              {shown.map((p) => (
                <li key={p.title} className="project">
                  {p.image && <img className="shot" src={`${base}${p.image}`} alt={`${p.title} screenshot`} loading="lazy" />}
                  <div className="project-top">
                    <h3>{p.title}</h3>
                    <span className={p.status === "In progress" ? "status live" : "status"}>{p.status}</span>
                  </div>
                  <p>{p.description}</p>
                  <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="card-actions">
                    <button className="more" onClick={() => setOpen(p)}>Project details</button>
                    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">Code</a>}
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live</a>}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="skills">
          <Reveal>
            <h2>Skills</h2>
            {skills.map((g) => (
              <div className="skill-group" key={g.group}>
                <h3>{g.group}</h3>
                <ul className="tags big">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </Reveal>
        </section>

        <section id="education">
          <Reveal>
            <h2>Education</h2>
            {education.map((e) => (
              <div className="edu" key={e.what}>
                <h3>{e.what}</h3>
                <p>{e.where}</p>
                <p className="muted">{e.when}</p>
              </div>
            ))}
          </Reveal>
        </section>

        <section id="contact">
          <Reveal>
            <h2>Contact</h2>
            <p className="muted">I am open to internships and web projects. Write a message and it opens in your email app.</p>
            <form onSubmit={send} className="form">
              <label>Your name
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
              </label>
              <label>Message
                <textarea rows="5" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>
              <button className="btn primary" type="submit">Send by email</button>
            </form>
            <p className="more-links">
              <a href={`mailto:${contact.email}`}>{contact.email}</a> ·{" "}
              <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
            </p>
          </Reveal>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
      {open && <Modal item={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
