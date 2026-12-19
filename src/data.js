// Site content. Everything here is drawn from the resume; edit in one place.

export const CONTACT = {
  email: 'mike.keating4@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mike-keating-32a48a102/',
  github: 'https://github.com/mike-keating-iv',
  resume: '/resumes/Resume_Keating.pdf'
};

export const STATS = [
  { value: '2,280+', label: 'lab test results consolidated into one queryable database' },
  { value: '175', label: 'PDF and Excel source documents parsed and standardized' },
  { value: '8 · 101', label: 'labs and result types unified under one schema' },
  { value: '91%', label: 'held-out accuracy classifying 8 polymer subclasses from mechanical data' }
];

export const STRENGTHS = [
  {
    title: 'Lab data ingestion & ETL',
    text:
      'Python pipelines that pull results out of PDFs, spreadsheets, and instrument exports, standardize units with Pint, validate them, and load them into SQL.',
    tools: ['Python', 'pandas', 'SQL', 'SQLite', 'pdfplumber', 'Pint', 'Data validation', 'Excel']
  },
  {
    title: 'Materials data management',
    text:
      'Led the redesign of a materials database in Ansys Granta MI on SQL Server, and automated test-data ingestion and material-property assignment.',
    tools: ['Ansys Granta MI', 'SQL Server', 'Schema design', 'MATLAB', 'Stress-strain analysis']
  },
  {
    title: 'Chemistry & materials domain',
    text:
      'ACS-certified polymer and color chemist with pilot-plant experience in fiber spinning, extrusion, and winding, and with Instron test development to ASTM standards.',
    tools: ['Polymer chemistry', 'Color science', 'Depolymerization', 'Fiber spinning', 'Instron', 'ASTM']
  },
  {
    title: 'Statistics, DOE & ML',
    text:
      'Design of experiments, ANOVA, and regression to quantify variation and support engineering decisions, plus supervised ML for materials data.',
    tools: ['Design of experiments', 'ANOVA', 'Regression', 'Minitab', 'scikit-learn', 'XGBoost', 'PyTorch']
  },
  {
    title: 'Traceability & reporting',
    text:
      'Joined pilot-plant MES exports with lab and production data to follow material from feedstock to finished yarn, with Sankey mass balances and Power BI reports.',
    tools: ['Plotly', 'Power BI', 'MES data', 'AVEVA PI', 'Power Automate', 'SharePoint']
  },
  {
    title: 'AI-assisted development',
    text:
      'Copilot multi-agent workflows and MCP integrations with Fabric and Power BI, plus local-model and RAG experiments for extracting recipe data from operator sheets.',
    tools: ['GitHub Copilot', 'Claude', 'MCP', 'Microsoft Fabric', 'Local models & RAG']
  }
];

export const EXPERIENCE = [
  {
    role: 'Product Developer, Lab Digitization & Traceability',
    org: 'Reju',
    dates: 'Feb 2026 – Present',
    bullets: [
      'Architected a Python/SQLite lab data platform that consolidated 2,280+ test results across 8 labs and 101 result types from 175 source documents.',
      'Built a LIMS-style interface for extracting, parsing, and standardizing PDF and Excel data, with Pint-based unit handling.',
      'Followed feedstock through depolymerization, repolymerization, and yarn production by combining MES exports with lab and production data; reconciled mass balances with Plotly Sankey views.',
      'Built Power BI ingestion and traceability workflows now used by multiple teams and shared with brand partners.'
    ]
  },
  {
    role: 'Engineer II, Digital Engineering, Simulation & Testing',
    org: 'Becton Dickinson',
    dates: 'Apr 2024 – Jan 2026',
    bullets: [
      'Led the redesign and deployment of a materials data management solution in Ansys Granta MI, modernizing schemas and implementing SQL Server within IT governance requirements.',
      'Automated test-data ingestion, material-property assignment, and stress-strain plotting in Python and MATLAB.',
      'Applied ANOVA and regression to design-of-experiments and materials-testing data in Minitab.'
    ]
  },
  {
    role: 'Research Specialist, Process Development',
    org: 'The Nonwovens Institute',
    dates: 'Aug 2022 – Apr 2024',
    bullets: [
      'Managed a pilot-scale lab for elastomeric filament spinning, extrusion, winding, and Instron testing.',
      'Built a semi-automated ETL workflow in R and Google Apps Script for lab data ingestion, QC monitoring, and charting.'
    ]
  }
];

export const EDUCATION = [
  { degree: 'Master of Industrial Engineering', school: 'NC State University', year: '2025' },
  { degree: 'B.S. Polymer & Color Chemistry (ACS certified)', school: 'NC State University', year: '2022' }
];

export const PROJECTS = [
  {
    title: 'RSL Compass',
    status: 'In progress',
    description:
      'Checks whether polymers and fabrics pass the AFIRM, bluesign, and ZDHC restricted substance lists using lab test results. Limits are stored raw and normalized to mg/kg with Pint; a deterministic, unit-tested rules engine decides pass, fail, or "can\'t prove" when a lab\'s detection limit sits above the RSL limit. AI parses PDFs into proposals that a person approves before anything reaches the database.',
    githubLink: 'https://github.com/mike-keating-iv/rsl-compass',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Pint', 'LangGraph', 'Next.js', 'TypeScript']
  },
  {
    title: 'Polymer Classification',
    description:
      'Classifies eight polymer subclasses from mechanical and physical property data. Deduplicates overlapping records so no grade lands in both train and test sets; XGBoost reaches 91% accuracy on a held-out test set, ahead of random forest, k-NN, and logistic regression.',
    liveLink: 'https://colab.research.google.com/github/mike-keating-iv/ml-polymer-classification/blob/main/polymers_classifier.ipynb',
    githubLink: 'https://github.com/mike-keating-iv/ml-polymer-classification',
    tech: ['Python', 'scikit-learn', 'XGBoost', 'Cross-validation']
  },
  {
    title: 'Instron Stress-Strain Overlay',
    description:
      'Desktop tool that reads raw Instron Bluehill CSV exports, converts force to tenacity (gf/den) and displacement to strain from denier and gauge length, and overlays every specimen on one chart in an Excel workbook that lab staff can format themselves.',
    githubLink: 'https://github.com/mike-keating-iv/stress-strain-plotting',
    tech: ['Python', 'pandas', 'Tkinter', 'openpyxl']
  },
  {
    title: 'Recreation Finder',
    description: 'R Shiny web app for finding public recreation areas and activities across the United States.',
    liveLink: 'https://mike-keating-iv.shinyapps.io/RecreationFinder/',
    githubLink: 'https://github.com/mike-keating-iv/recreation-finder',
    tech: ['R', 'Shiny', 'Leaflet', 'REST APIs']
  },
  {
    title: 'Diabetes Prediction API',
    description:
      'End-to-end ML project: EDA, model comparison, a REST API serving predictions, and Docker packaging.',
    liveLink: 'https://mike-keating-iv.github.io/st558-final-project/',
    githubLink: 'https://github.com/mike-keating-iv/st558-final-project',
    tech: ['R', 'Random forest', 'REST API', 'Docker']
  },
  {
    title: "Dumb Data Science: Hardee's & Carl's Jr.",
    description:
      "Born from a 2009 Boy Scout road-trip question: what's the shortest path between a Hardee's and a Carl's Jr.? Web scraping and geospatial analysis.",
    liveLink: 'https://colab.research.google.com/github/mike-keating-iv/dumb-data-hardees/blob/main/dumb-data-hardees.ipynb',
    githubLink: 'https://github.com/mike-keating-iv/dumb-data-hardees',
    tech: ['Python', 'Beautiful Soup', 'Geospatial']
  }
];
