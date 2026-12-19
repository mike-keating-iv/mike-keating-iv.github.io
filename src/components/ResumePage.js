import React, { useEffect, useMemo, useState } from 'react';
import resume from '../resume.json';
import richText from '../richText';
import './ResumePage.css';

const ALL = 'all';

function readParams() {
  const p = new URLSearchParams(window.location.search);
  return { focus: p.get('focus') || ALL, skill: p.get('skill') || null };
}

function writeParams(focus, skill) {
  const p = new URLSearchParams();
  if (focus !== ALL) p.set('focus', focus);
  if (skill) p.set('skill', skill);
  const qs = p.toString();
  window.history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}`);
}

// Whether a bullet belongs in the current view.
function matches(bullet, focus, skill) {
  if (skill) return bullet.skills.includes(skill);
  if (focus === ALL) return true;
  return bullet.tags.includes(focus);
}

function wording(bullet, focus) {
  return (focus !== ALL && bullet.alt[focus]) || bullet.text;
}

function Bullets({ bullets, focus, skill, onSkill }) {
  const [open, setOpen] = useState(false);
  const shown = bullets.filter((b) => matches(b, focus, skill));
  const rest = bullets.filter((b) => !matches(b, focus, skill));
  const filtering = focus !== ALL || skill;

  const render = (b, dim) => (
    <li key={b.id} className={dim ? 'dim' : ''}>
      <p>{richText(wording(b, focus))}</p>
      <div className="r-skills">
        {b.skills.map((s) => (
          <button
            key={s}
            type="button"
            className={`r-skill ${skill === s ? 'on' : ''}`}
            onClick={() => onSkill(skill === s ? null : s)}
          >
            {s}
          </button>
        ))}
      </div>
    </li>
  );

  return (
    <>
      <ul className="r-bullets">{shown.map((b) => render(b, false))}</ul>
      {filtering && rest.length > 0 && (
        <div className="r-more no-print">
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? 'Hide' : `${rest.length} more from this role`}
          </button>
          {open && <ul className="r-bullets">{rest.map((b) => render(b, true))}</ul>}
        </div>
      )}
    </>
  );
}

export default function ResumePage() {
  const initial = readParams();
  const [focus, setFocus] = useState(initial.focus);
  const [skill, setSkill] = useState(initial.skill);
  const [copied, setCopied] = useState(false);

  useEffect(() => writeParams(focus, skill), [focus, skill]);
  useEffect(() => {
    document.title = 'Resume · Mike Keating';
  }, []);

  const focusInfo = resume.focuses.find((f) => f.id === focus);
  const summary = resume.summaries[focus] || resume.summaries.default;

  // Every skill across all bullets, most-used first.
  const skillCounts = useMemo(() => {
    const counts = {};
    [...resume.experience, ...resume.projects].forEach((e) =>
      e.bullets.forEach((b) => b.skills.forEach((s) => { counts[s] = (counts[s] || 0) + 1; }))
    );
    return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);

  const visibleCount = (entries) =>
    entries.reduce((n, e) => n + e.bullets.filter((b) => matches(b, focus, skill)).length, 0);

  const projects = resume.projects.filter(
    (p) => focus === ALL && !skill ? true : p.bullets.some((b) => matches(b, focus, skill))
  );

  const pickFocus = (id) => {
    setFocus(id);
    setSkill(null);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked; the address bar already has the link */
    }
  };

  const { profile } = resume;

  return (
    <div className="r-page">
      <header className="r-top no-print">
        <div className="r-wrap r-top-inner">
          <a href="/" className="r-back">← <span className="r-back-long">mike-keating-iv.github.io</span><span className="r-back-short">Home</span></a>
          <div className="r-actions">
            <button type="button" className="r-btn ghost" onClick={copyLink}>
              {copied ? 'Link copied' : 'Copy link to this view'}
            </button>
            <button type="button" className="r-btn ghost" onClick={() => window.print()}>Print / save PDF</button>
            <a className="r-btn" href="/resumes/Resume_Keating.pdf" target="_blank" rel="noopener noreferrer">Full PDF</a>
          </div>
        </div>
      </header>

      <div className="r-wrap">
        <section className="r-controls no-print" aria-label="Resume view">
          <p className="r-label">Show me</p>
          <div className="r-focus" role="tablist">
            <button type="button" role="tab" aria-selected={focus === ALL} className={focus === ALL ? 'on' : ''} onClick={() => pickFocus(ALL)}>
              Everything
            </button>
            {resume.focuses.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={focus === f.id}
                className={focus === f.id ? 'on' : ''}
                onClick={() => pickFocus(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="r-hint">
            {skill
              ? <>Showing where I used <strong>{skill}</strong>. <button type="button" className="r-link" onClick={() => setSkill(null)}>Clear</button></>
              : focusInfo
                ? focusInfo.blurb
                : 'Pick a focus to reorder and trim the resume, or click any skill to see where I used it.'}
          </p>
        </section>

        <article className="r-doc">
          <header className="r-head">
            <h1>{profile.name}</h1>
            <p className="r-contact">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span>{profile.location}</span>
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={profile.github}>GitHub</a>
              <a href={profile.website}>{profile.website.replace('https://', '')}</a>
            </p>
            <p className="r-summary">{summary}</p>
          </header>

          <section>
            <h2>Experience <span className="r-count no-print">{visibleCount(resume.experience)} highlights</span></h2>
            {resume.experience.map((job) => {
              const title = (focus !== ALL && job.alt_title && job.alt_title[focus]) || job.title;
              const context = (focus !== ALL && job.alt_context && job.alt_context[focus]) || job.context;
              const any = job.bullets.some((b) => matches(b, focus, skill));
              return (
                <div key={job.id} className={`r-entry ${any ? '' : 'r-entry-quiet'}`}>
                  <div className="r-entry-head">
                    <h3>{title}</h3>
                    <span className="r-dates">{job.dates}</span>
                  </div>
                  <p className="r-org">
                    {job.company}
                    {job.location && <span> · {job.location}</span>}
                  </p>
                  {context && <p className="r-context">{context}</p>}
                  <Bullets bullets={job.bullets} focus={focus} skill={skill} onSkill={setSkill} />
                </div>
              );
            })}
          </section>

          {projects.length > 0 && (
            <section>
              <h2>Projects</h2>
              {projects.map((p) => (
                <div key={p.id} className="r-entry">
                  <div className="r-entry-head">
                    <h3>{p.name}</h3>
                    {p.link && <a className="r-dates" href={p.link.url}>{p.link.label}</a>}
                  </div>
                  <p className="r-org">{p.kind} · {p.stack}</p>
                  <Bullets bullets={p.bullets} focus={focus} skill={skill} onSkill={setSkill} />
                </div>
              ))}
            </section>
          )}

          <section className="r-skill-section no-print">
            <h2>Skills <span className="r-count">click one to trace it</span></h2>
            <div className="r-skills big">
              {skillCounts.map(([s, n]) => (
                <button
                  key={s}
                  type="button"
                  className={`r-skill ${skill === s ? 'on' : ''}`}
                  onClick={() => setSkill(skill === s ? null : s)}
                >
                  {s}{n > 1 && <span className="r-n">{n}</span>}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h2>Education</h2>
            {resume.education.map((ed) => (
              <div key={ed.id} className="r-entry">
                <div className="r-entry-head">
                  <h3>{ed.degree}</h3>
                  <span className="r-dates">{ed.end}</span>
                </div>
                <p className="r-org">{ed.school} · {ed.location}</p>
                {ed.coursework && <p className="r-context r-coursework">Coursework: {ed.coursework}</p>}
              </div>
            ))}
          </section>
        </article>
      </div>
    </div>
  );
}
