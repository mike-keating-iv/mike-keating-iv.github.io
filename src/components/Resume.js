import React, { useState } from 'react';
import './Resume.css';

const RESUME = {
  title: 'Resume',
  description: 'Python applications, data systems, and AI-assisted workflows for engineering and business teams',
  filename: 'Resume_Keating.pdf',
  highlights: [
    'Python & SQL',
    'Lab Data Platforms',
    'Material Traceability',
    'AI & Agentic Tooling',
    'Statistics & DOE',
    'Materials Testing'
  ]
};

const CAREER = [
  {
    role: 'Product Developer (Lab Digitization & Traceability)',
    org: 'Reju',
    dates: 'Feb 2026 – Present',
    summary:
      'Built a Python/SQLite lab data platform, material traceability from feedstock to finished yarn, and Power BI workflows used by multiple teams.',
    disciplines: ['Software', 'Data Systems', 'AI Workflows', 'Polymer Process']
  },
  {
    role: 'Engineer II – Digital Engineering, Simulation & Testing',
    org: 'Becton Dickinson',
    dates: 'Apr 2024 – Jan 2026',
    summary:
      'Redesigned a materials data management system in Ansys Granta MI and automated test-data ingestion and analysis in Python and MATLAB.',
    disciplines: ['Materials Testing', 'Data Systems', 'Statistics', 'Software']
  },
  {
    role: 'Research Specialist – Process Development',
    org: 'The Nonwovens Institute',
    dates: 'Aug 2022 – Apr 2024',
    summary:
      'Ran a pilot-scale lab for elastomeric filament spinning, extrusion, and testing, and built an ETL workflow for lab data.',
    disciplines: ['Polymer Process', 'Materials Testing', 'Data Systems']
  },
  {
    role: 'M.S. Industrial Engineering · B.S. Polymer & Color Chemistry',
    org: 'NC State University',
    dates: '2022 · 2025',
    summary:
      'Machine learning, statistical modeling, simulation, and production systems on top of an ACS-certified chemistry degree.',
    disciplines: ['Chemistry', 'Statistics', 'Machine Learning']
  }
];

const Resume = () => {
  const [isViewing, setIsViewing] = useState(false);
  const pdfPath = `/resumes/${RESUME.filename}`;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = RESUME.filename;
    link.click();
  };

  return (
    <section className="section resume-section">
      <h2>Resume</h2>

      <div className="resume-container">
        <div className="resume-preview">
          <div className="resume-info">
            <div className="resume-header">
              <span className="resume-icon">[CV]</span>
              <div>
                <h3>Mike Keating</h3>
                <p>{RESUME.description}</p>
              </div>
            </div>

            <div className="resume-highlights">
              <h4>Key Focus Areas:</h4>
              <div className="highlights-grid">
                {RESUME.highlights.map((highlight, index) => (
                  <span
                    key={highlight}
                    className="highlight-tag"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="resume-actions">
            <button className="action-btn view-btn" onClick={() => setIsViewing(true)}>
              View
            </button>
            <button className="action-btn download-btn" onClick={handleDownload}>
              Download PDF
            </button>
          </div>
        </div>

        <div className="career-path">
          <h3>Career Path</h3>
          <ol className="career-timeline">
            {CAREER.map((entry) => (
              <li key={entry.role} className="career-entry">
                <div className="career-heading">
                  <span className="career-role">{entry.role}</span>
                  <span className="career-dates">{entry.dates}</span>
                </div>
                <div className="career-org">{entry.org}</div>
                <p className="career-summary">{entry.summary}</p>
                <div className="career-disciplines">
                  {entry.disciplines.map((d) => (
                    <span key={d} className="discipline-chip">{d}</span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {isViewing && (
          <div className="pdf-modal" onClick={() => setIsViewing(false)}>
            <div className="pdf-container" onClick={(e) => e.stopPropagation()}>
              <div className="pdf-header">
                <h3>Resume</h3>
                <button className="close-btn" onClick={() => setIsViewing(false)}>
                  CLOSE
                </button>
              </div>
              <div className="pdf-viewer">
                <iframe src={pdfPath} width="100%" height="100%" title="Resume" />
              </div>
              <div className="pdf-actions">
                <button className="action-btn download-btn" onClick={handleDownload}>
                  <span className="btn-icon">GET</span>
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Resume;
