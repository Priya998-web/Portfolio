// ============================================================
// portfolioData.js — Centralized configuration for Priyadarshani Padhy's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Priyadarshani Padhy",
  firstName: "Priyadarshani",
  brandName: "Priyadarshani",
  title: "Data Analytics & Data Science Professional",
  location: "Odisha, India",
  phone: "+91 78478 51998",
  emails: {
    primary: "darshanipriya249@gmail.com",
  },
  summary:
    "Data Analytics professional skilled in SQL, Excel, and Python, with hands-on experience building dashboards, reports, and trackers that turn raw data into actionable insights.",
  resumeUrl: "/Priyadarshani_Padhy_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/Priya998-web",
  linkedin: "https://linkedin.com/in/priyadarshani-padhy",
  instagram: "#",
};

export const heroContent = {
  greeting: "Hi, I'm Priyadarshani Padhy",
  titleHighlight: "Data Analytics Professional",
  subtitle:
    "I turn raw data into actionable insights using SQL, Python, Excel, and Power BI.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:darshanipriya249@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Priyadarshani,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Priyadarshani_Padhy_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Priyadarshani Padhy</span>, a Data Analytics & Data Science professional based in Odisha, India, dedicated to turning raw data into actionable insights, performing Root Cause Analysis, tracking KPIs, and supporting data-driven business experiments.`,
  techStack: ["SQL", "Python", "Power BI", "Streamlit"],
};

export const skillsContent = {
  badge: "My Workflow",
  heading: "How I transform raw data into business intelligence",
  description:
    "I follow a structured, rigorous analytical workflow to ensure data quality and derive meaningful insights.",
  cards: [
    {
      number: "01",
      title: "Intake & Research",
      text: "Understanding business goals, tracking requirements, and identifying key data sources.",
    },
    {
      number: "02",
      title: "Extract & Prep",
      text: "Writing optimized SQL queries, cleaning datasets, and validating data pipelines to ensure a clean source of truth.",
    },
    {
      number: "03",
      title: "Analyze & Model",
      text: "Conducting exploratory data analysis (EDA), root cause analysis (RCA), and building predictive models.",
    },
    {
      number: "04",
      title: "Visualize & Report",
      text: "Designing interactive dashboards (Power BI, Streamlit) and reporting KPIs to enable data-driven decisions.",
    },
  ],
  endText: "Insights Delivered!",
};

// Brand New Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Data Analysis & SQL",
      skills: [
        { name: "SQL (MySQL, PostgreSQL)", level: 92 },
        { name: "Root Cause Analysis (RCA)", level: 88 },
        { name: "Exploratory Data Analysis (EDA)", level: 90 },
        { name: "Data Validation & Reconciliation", level: 90 },
        { name: "A/B Testing & Experimentation", level: 82 }
      ]
    },
    {
      title: "Machine Learning & NLP",
      skills: [
        { name: "Machine Learning (Scikit-learn)", level: 80 },
        { name: "Natural Language Processing (NLP)", level: 82 },
        { name: "spaCy & Sentence Transformers", level: 80 },
        { name: "Clustering (K-Means) & PCA", level: 85 }
      ]
    },
    {
      title: "Programming Languages & Libraries",
      skills: [
        { name: "Python", level: 85 },
        { name: "Pandas & NumPy", level: 92 },
        { name: "Plotly & Matplotlib", level: 88 },
        { name: "JavaScript (Basics)", level: 55 }
      ]
    },
    {
      title: "Automation & ETL",
      skills: [
        { name: "Python Scripting", level: 85 },
        { name: "ETL Pipelines", level: 82 },
        { name: "RESTful APIs", level: 80 },
        { name: "Git & GitHub", level: 85 },
        { name: "Docker", level: 72 }
      ]
    },
    {
      title: "Visualization & Reporting",
      skills: [
        { name: "Power BI (DAX)", level: 88 },
        { name: "Streamlit", level: 85 },
        { name: "Dashboard & KPI Reporting", level: 92 },
        { name: "Jupyter Notebook", level: 90 },
        { name: "Excel & Google Sheets", level: 90 }
      ]
    }
  ]
};

// Brand New Internships Data
export const internshipsList = [
  {
    organization: "Dr. Reddy's Foundation",
    role: "Data Science Program Trainee",
    duration: "Apr 2026 – Jul 2026",
    skills: [
      "SQL and Python query development for large datasets",
      "Automated report and dashboard building",
      "Data quality and KPI tracking end-to-end",
      "Classification and prediction model building"
    ],
    tech: ["Python", "SQL", "Pandas", "Power BI", "Jupyter Notebook"]
  },
  {
    organization: "Evision Technoserve",
    role: "Python Trainee Engineer",
    duration: "Mar 2025 – Aug 2025",
    skills: [
      "SQL query writing for database validation and reconciliation",
      "Root Cause Analysis on data discrepancies",
      "Python/SQL scripting to automate recurring reports",
      "Collaborating on data pipeline testing prior to deployment"
    ],
    tech: ["Python", "SQL", "MySQL", "Excel", "Git"]
  }
];

// Brand New Soft Skills Data
export const softSkillsList = [
  { name: "Analytical Mindset", icon: "🧠", desc: "Approaching data with curiosity and skepticism to uncover underlying patterns and insights." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex business questions into structured, solvable data operations." },
  { name: "Attention to Detail", icon: "🔍", desc: "Rigorous validation to ensure data quality, reconciliation, and accurate KPI reporting." },
  { name: "Communication", icon: "💬", desc: "Translating technical data findings and model metrics into clear, actionable business stories." },
  { name: "Collaboration", icon: "🤝", desc: "Partnering effectively across Product, Analytics, and Business teams to align metrics." },
  { name: "Adaptability", icon: "🌟", desc: "Quickly learning new analytical frameworks, databases, libraries, and automation tools." },
  { name: "Time Management", icon: "⏰", desc: "Delivering analytical reports and trackers independently in fast-paced environments." },
  { name: "Workflow Design", icon: "⚙️", desc: "Structuring reusable scripts and automation triggers to replace manual reporting tasks." }
];

export const projects = [
  {
    id: "talentlens-ai",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "TalentLens AI",
    description:
      "An intelligent resume screening and candidate matching system. Features a custom spaCy NLP pipeline (NER, PhraseMatcher) for high-volume parsing, and an explainable ATS scoring algorithm combining semantic matching (Sentence Transformers) with a Cosine Similarity fallback. Includes an interactive Plotly dashboard for candidate ranking and report exports.",
    techTags: [
      "Python",
      "Streamlit",
      "spaCy",
      "Sentence Transformers",
      "Plotly",
      "NLP"
    ],
    links: {
      github: "https://github.com/Priya998-web",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "retail-sales-pipeline",
    number: "02",
    badge: "📊 ETL & BI",
    title: "Retail Sales Intelligence",
    description:
      "A modular Python ETL pipeline processing 50,000+ transactional records, enforcing schema checks (Pandera) and outlier detection (IQR/Z-score). Designed a Star Schema on a containerized PostgreSQL instance (Docker), authored 35+ SQL analytical queries (regional logistics, Pareto analysis), and built a Power BI dashboard (DAX) for demographic and shipping efficiency insights.",
    techTags: ["Python", "SQL", "PostgreSQL", "Pandera", "Docker", "Power BI", "ETL"],
    links: {
      github: "https://github.com/Priya998-web",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "customer-segmentation",
    number: "03",
    badge: "🧠 Machine Learning",
    title: "Customer Intelligence Platform",
    description:
      "An end-to-end customer segmentation pipeline on 30,000+ records featuring scaling, correlation analysis, and K-Means clustering with PCA dimensionality reduction to identify 6 distinct behavioral customer personas. Integrated findings into a multi-tab Streamlit and Plotly dashboard for targeted marketing recommendations.",
    techTags: ["Python", "Scikit-learn", "K-Means", "PCA", "Streamlit", "Plotly", "Unsupervised ML"],
    links: {
      github: "https://github.com/Priya998-web/customer-retention-analytics-system",
      demo: null,
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Data Science Trainee Trainee",
      issuer: "Dr. Reddy's Foundation",
      icon: "📊",
    },
    {
      name: "Python Engineering Trainee",
      issuer: "Evision Technoserve",
      icon: "🐍",
    },
    {
      name: "Advanced SQL & Database Analysis",
      issuer: "GIET University",
      icon: "🗄️",
    },
    {
      name: "Data Validation & Pipeline Engineering",
      issuer: "Pandera & PostgreSQL",
      icon: "⚙️",
    },
    {
      name: "Power BI & Dashboard KPI Design",
      issuer: "Power BI & Streamlit",
      icon: "📈",
    },
    {
      name: "Master of Computer Applications",
      issuer: "GIET University",
      icon: "🎓",
    },
  ],
  viewAllUrl: "/Priyadarshani_Padhy_Resume.pdf",
};

export const education = {
  degree: "Master of Computer Applications (MCA)",
  institution: "GIET University, Odisha",
  cgpa: "8.8/10",
  graduation: "2023 – 2025",
  bachelors: "Bachelor of Science (B.Sc.)",
  bachelorsInstitution: "Berhampur University, Odisha",
  bachelorsCgpa: "8.8/10",
  bachelorsGraduation: "2020 – 2023",
};

export const footerContent = {
  taglines: [
    "Data Analytics & Data Science",
    "SQL · Python · Power BI",
    "Insight-Driven Dashboards",
  ],
  credential: "MCA Graduate · CGPA 8.8/10",
  copyright: `© ${new Date().getFullYear()} Priyadarshani Padhy | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
