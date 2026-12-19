import React, { useEffect, useState } from 'react';
import TraceabilitySankey from './components/TraceabilitySankey';
import ResumePage from './components/ResumePage';
import resume from './resume.json';
import richText from './richText';
import { CONTACT, STATS, STRENGTHS, PROJECTS } from './data';
import './App.css';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-brand">Mike Keating</a>
        <nav aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="nav-link">{n.label}</a>
          ))}
        </nav>
        <a href={CONTACT.resumePage} className="btn btn-small">Resume</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">Chemist · Engineer · Developer</p>
          <h1>I turn scattered lab results into structured R&amp;D data.</h1>
          <p className="lede">
            I'm a polymer chemist and industrial engineer who writes software. I build Python data
            systems that pull results out of PDFs, spreadsheets, and instrument exports, standardize
            them, and make them traceable from raw material to finished product.
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn">See my work</a>
            <a href={CONTACT.resumePage} className="btn btn-ghost">Interactive resume</a>
          </div>
          <ul className="hero-links">
            <li><a href={`mailto:${CONTACT.email}`}>Email</a></li>
            <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li className="muted">Durham, NC</li>
          </ul>
        </div>
        <img src="/keating_headshot.jpeg" alt="Mike Keating" className="hero-photo" />
      </div>
      <div className="container">
        <dl className="stats">
          {STATS.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Section({ id, kicker, title, children, tone }) {
  return (
    <section id={id} className={`section ${tone === 'alt' ? 'section-alt' : ''}`}>
      <div className="container">
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function FeaturedWork() {
  return (
    <Section id="work" kicker="Current work" title="Lab data & material traceability platform">
      <div className="featured">
        <div className="featured-text">
          <p>
            At Reju, a textile-to-textile polyester recycler, lab results lived in 175 PDFs and
            spreadsheets across 8 labs. I built a Python/SQLite platform with a LIMS-style interface
            that parses those documents, standardizes 101 result types and their units, and
            consolidates 2,280+ results into one database.
          </p>
          <p>
            On top of it, I built a traceability workflow that joins pilot-plant MES exports with
            lab and production data. It follows feedstock through depolymerization,
            repolymerization, and yarn production, reconciles each step's mass balance, and feeds
            Power BI reports used by multiple teams and shared with brand partners.
          </p>
          <ul className="tags">
            {['Python', 'SQLite', 'Pint', 'Plotly', 'Power BI', 'GitHub Copilot', 'MCP'].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <figure className="featured-figure">
          <TraceabilitySankey />
          <figcaption>Mass balance from feedstock to end use. Illustrative data; the real work is proprietary.</figcaption>
        </figure>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" kicker="What I bring" title="Where chemistry meets data engineering" tone="alt">
      <div className="card-grid">
        {STRENGTHS.map((s) => (
          <article key={s.title} className="card">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul className="tags tags-small">
              {s.tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" kicker="Experience" title="From the pilot plant to the database">
      <ol className="timeline">
        {resume.experience.map((e) => (
          <li key={e.id} className="timeline-item">
            <div className="timeline-meta">
              <span className="timeline-dates">{e.dates}</span>
              <span className="timeline-org">{e.company}</span>
            </div>
            <div>
              <h3>{e.title}</h3>
              <ul className="bullets">
                {e.bullets.slice(0, 3).map((b) => <li key={b.id}>{richText(b.text)}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <div className="education">
        <img src="/icons/ncsu-logo.svg" alt="" className="edu-logo" />
        <div>
          {resume.education.map((ed) => (
            <p key={ed.id}>
              <strong>{ed.degree}</strong>, {ed.school} <span className="muted">· {ed.end}</span>
            </p>
          ))}
        </div>
      </div>
      <p className="resume-cta">
        <a href={CONTACT.resumePage}>Explore the full resume by focus area or skill →</a>
      </p>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" kicker="Side projects" title="Projects" tone="alt">
      <div className="card-grid card-grid-2">
        {PROJECTS.map((p) => (
          <article key={p.title} className="card project">
            <div className="project-head">
              <h3>{p.title}</h3>
              {p.status && <span className="badge">{p.status}</span>}
            </div>
            <p>{p.description}</p>
            <ul className="tags tags-small">
              {p.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className="project-links">
              {p.liveLink && <a href={p.liveLink} target="_blank" rel="noopener noreferrer">Live demo →</a>}
              {p.githubLink && <a href={p.githubLink} target="_blank" rel="noopener noreferrer">Code →</a>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-inner">
        <div>
          <h2>Let's talk.</h2>
          <p>
            I'm looking for roles where chemistry, materials, and software meet, helping R&amp;D teams
            get more out of their experimental data. Outside work you'll find me exploring Durham's
            food scene, at a Bulls game, digging through vinyl, or playing Magic: The Gathering.
          </p>
        </div>
        <div className="contact-actions">
          <a href={`mailto:${CONTACT.email}`} className="btn btn-light">Email me</a>
          <a href={CONTACT.resumePage} className="btn btn-outline-light">Resume</a>
          <a href={CONTACT.linkedin} className="btn btn-outline-light" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
      <p className="container footer-note">© {new Date().getFullYear()} Mike Keating</p>
    </section>
  );
}

function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/resume') return <ResumePage />;
  return (
    <>
      <a href="#work" className="skip-link">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <FeaturedWork />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default App;
