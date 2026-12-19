import type {
  CredentialGroup,
  EducationItem,
  ExperienceItem,
  HighlightItem,
  ProjectItem,
  PublicationItem,
  SkillDomain,
} from '../types';

export const PROFILE = {
  name: 'Karthik Chinthakindi',
  shortName: 'Karthik',
  monogram: 'KC',
  handle: '@Karthikch05-dev',
  roleLines: [
    'Backend Python Developer @ AEGIS',
    'Full-Stack & API Systems Engineer',
    'Founder @ Soltejo · Former matriXO',
    'Published AI/ML Researcher · GWR ’25',
  ],
  statusBadge: 'Backend Python Developer @ AEGIS · Open to Collaborate',
  location: 'Hyderabad, Telangana, India',
  timezone: 'IST (UTC+5:30)',
  email: 'karthikchinthakindi5@gmail.com',
  phoneDisplay: '+91 93912 49258',
  phoneHref: 'tel:+919391249258',
  githubUrl: 'https://github.com/Karthikch05-dev',
  linkedinUrl: 'https://www.linkedin.com/in/karthik-chinthakindi-aa93a7287/',
  livePortfolioUrl: 'https://portfolio-inky-kappa-fr2m51o41y.vercel.app',
  connections: '500+',
  followers: '1,273',
  heroSummary:
    'Backend Python Developer at AEGIS Integrated Systems Pvt Ltd, former Web Developer at matriXO (10 months), Founder of Soltejo, and B.Tech CSE (AI & ML) graduate with a published deep-ensemble research paper.',
  aboutParagraphs: [
    "I'm Karthik Chinthakindi — a Backend Python Developer at AEGIS Integrated Systems Pvt Ltd in Hyderabad, focused on building reliable backend systems, APIs, full-stack web platforms, and practical AI/ML software solutions.",
    'Previously, I spent 10 months as a Web Developer / Full-Stack Web Developer Intern at matriXO (Jan – Oct 2026), selected through a timed technical evaluation and extended for strong contribution while shipping production features through GitHub pull requests and weekly product reviews.',
    'Beyond work, I founded Soltejo — a fitness super app built around GPS-verified gym check-ins, workout splits, and a progressive-overload engine using Expo (React Native), NestJS, and PostgreSQL/PostGIS. My AI/ML work includes ConvETR, a hybrid 1D-CNN + Extra Trees model published in the International Journal of Data Science and IoT Management System (ISSN 3068-272X, 2026), as well as Team pAIr at Google Agentathon 2025.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Backend Systems & APIs',
      text: 'Building reliable Python/FastAPI, Node.js/Express, and NestJS services backed by PostgreSQL/PostGIS, Redis, Drizzle ORM, Supabase, and Azure cloud infrastructure.',
    },
    {
      index: '02',
      title: 'Full-Stack, Mobile & 3D Web',
      text: 'Delivering responsive products across Next.js 16, React 19, TypeScript, React Native (Expo), Tailwind CSS v4, Framer Motion, and interactive Three.js / WebGL scenes.',
    },
    {
      index: '03',
      title: 'Applied ML & Research',
      text: 'Published deep-ensemble researcher (1D-CNN + Extra Trees, R² 0.9975), fuzzy entity resolution engineer (LightGBM/TF-IDF), and multi-agent Gemini 2.5 Flash builder.',
    },
  ],
  heroStats: [
    { value: '10+', label: 'Shipped Builds' },
    { value: '10 mos', label: 'matriXO Exp.' },
    { value: '0.9975', label: 'Published R²' },
    { value: '1,273', label: 'LinkedIn Followers' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'aegis',
    role: 'Backend Python Developer',
    organization: 'AEGIS Integrated Systems Pvt Ltd',
    period: 'Oct 2026 — Present',
    location: 'Hyderabad, Telangana, India · Hybrid',
    type: 'Full-Time',
    accent: '#818cf8',
    summary:
      'Full-time Backend Python Developer at AEGIS Integrated Systems — a Defence, Aerospace, Space, and Strategic Electronics engineering and manufacturing company — building reliable backend systems, APIs, web applications, and practical software solutions.',
    highlights: [
      'Architecting and maintaining backend APIs, data flows, and production web services tailored to high-trust engineering workflows.',
      'Contributed to the AEGIS digital platform built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, PostgreSQL/Supabase, Drizzle ORM, full-text search triggers, RBAC, append-only audit logging, and React Three Fiber 3D visuals.',
      'Prioritizing schema validation (Zod), automated testing (Vitest), resilience, and clean streaming fallbacks across production deployments.',
    ],
    tech: ['Python', 'APIs', 'Backend Systems', 'Next.js 16', 'PostgreSQL', 'Drizzle ORM', 'TypeScript', 'React Three Fiber'],
  },
  {
    id: 'matrixo',
    role: 'Full-Stack Web Developer Intern & Web Developer',
    organization: 'matriXO (@matrixo-in)',
    period: 'Jan 2026 — Oct 2026 · 10 mos',
    location: 'Hyderabad, Telangana, India · Hybrid',
    type: 'Internship',
    accent: '#38bdf8',
    summary:
      'Selected through a timed technical web development evaluation (Jan 2026); internship extended for strong contribution. Held dual roles as Web Development Intern & Visual Web Developer across 10 months.',
    highlights: [
      'Developed and maintained the company website and its deployment repository alongside the core team, shipping features through GitHub pull requests.',
      'Worked on product and project coordination in a fast-moving startup environment, reporting progress in weekly review meetings.',
      'Contributed across Visual Web Development, Program Creation, and Python workflows.',
    ],
    tech: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Python', 'React', 'Git & GitHub', 'Vercel'],
  },
  {
    id: 'soltejo',
    role: 'Founder & Full-Stack Developer',
    organization: 'Soltejo',
    period: '2026 — Present',
    location: 'Hyderabad / Remote',
    type: 'Founder',
    accent: '#a78bfa',
    summary:
      'Founded a fitness super app built around verified gym consistency and measurable athlete progress — currently advancing toward Android beta.',
    highlights: [
      'Designed end-to-end features including GPS-verified gym check-ins, workout splits, a progressive-overload engine, and consistency streaks.',
      'Architected the Expo (React Native) mobile client, modular NestJS REST API, and PostgreSQL/PostGIS geospatial database with CI on GitHub Actions.',
    ],
    tech: ['React Native (Expo)', 'NestJS', 'PostgreSQL', 'PostGIS', 'TypeScript', 'GitHub Actions'],
  },
  {
    id: 'agentathon',
    role: 'Developer — Team pAIr',
    organization: 'Google Agentathon 2025',
    period: 'Dec 2025',
    location: 'Malla Reddy University, Hyderabad',
    type: 'Hackathon',
    accent: '#f59e0b',
    summary:
      'Built pAIr — MSME Compliance & Grant Navigator at the Biggest Agentic-AI Hackathon Ever, hosted by GDG Hyderabad, Google For Developers, Google Labs, and EPAM.',
    highlights: [
      'Engineered a 6-agent orchestrated system (Ingest, Reason, Plan, Execute, Verify, Explain) powered by Gemini 2.5 Flash for CGTMSE, PMEGP, and MUDRA schemes.',
      'Built document ingestion, eligibility reasoning, compliance roadmaps, draft checklists, and jargon-free explanations with teammates Shiva Ganesh Talikota and Chandra Bose Pechetti.',
      'Containerized and configured deployments across Docker, Cloud Run, and Vercel.',
    ],
    tech: ['Python 3.11+', 'Gemini 2.5 Flash', 'React 18+', 'Multi-Agent AI', 'Docker', 'Cloud Run'],
  },
  {
    id: 'ecell',
    role: 'Web Developer',
    organization: 'E-Cell KPRITCOE',
    period: '2026',
    location: 'Hyderabad, Telangana, India',
    type: 'Leadership',
    accent: '#22d3ee',
    summary:
      'Built and deployed the digital platform for the Entrepreneurship Cell at Kommuri Pratap Reddy Institute of Technology.',
    highlights: [
      'Crafted an animated, responsive platform using React 19, Vite, Framer Motion, and Supabase.',
      'Prepared deployment checklists and live production hosting on Vercel.',
    ],
    tech: ['React 19', 'Vite', 'Framer Motion', 'Supabase', 'Vercel'],
  },
  {
    id: 'student-tribe',
    role: 'Community Member',
    organization: 'Student Tribe (formerly stuMagz)',
    period: 'Dec 2024 — Nov 2025 · 1 yr',
    location: 'Hyderabad, Telangana, India · Hybrid',
    type: 'Community',
    accent: '#fb7185',
    summary:
      'Contributed as an active member of Hyderabad’s student tech and innovation community for one year.',
    highlights: [
      'Engaged in collaborative campus events, peer growth initiatives, and technology community networking.',
    ],
    tech: ['Community Building', 'Collaboration', 'Event Support'],
  },
  {
    id: 'verzeo',
    role: 'Cloud Computing Intern (Microsoft Azure)',
    organization: 'Verzeo',
    period: 'Dec 2022 — Jan 2023 · 2 mos',
    location: 'Remote',
    type: 'Internship',
    accent: '#34d399',
    summary:
      'Gained hands-on experience deploying and managing cloud-based applications on Microsoft Azure infrastructure.',
    highlights: [
      'Worked with Azure virtual machines, storage, and networking with a focus on security, scalability, and cost optimization.',
    ],
    tech: ['Microsoft Azure', 'Virtual Machines', 'Cloud Storage', 'Networking'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech — CSE (Artificial Intelligence & Machine Learning)',
    institution: 'Kommuri Pratap Reddy Institute of Technology (KPRIT)',
    period: '2022 — 2026',
    score: 'CGPA 6.5',
    location: 'Hyderabad, Telangana',
    accent: '#38bdf8',
  },
  {
    id: 'inter',
    degree: 'Intermediate (MPC)',
    institution: 'Narayana Junior College',
    period: '2020 — 2022',
    score: '65%',
    location: 'Telangana',
    accent: '#818cf8',
  },
  {
    id: 'ssc',
    degree: 'SSC (Secondary School Certificate)',
    institution: 'Vignana Vardhini English Medium High School',
    period: '2020',
    score: 'GPA 10 / 10',
    location: 'Sircilla, Telangana',
    accent: '#34d399',
  },
];

export const PUBLICATION: PublicationItem = {
  title:
    'An Integrated Deep-Ensemble Framework for Non-Invasive Fish Growth Prediction in Precision Aquaponics',
  journal: 'International Journal of Data Science and IoT Management System',
  issn: 'ISSN 3068-272X',
  year: '2026',
  summary:
    'Peer-reviewed major project paper introducing ConvETR — a hybrid 1D-CNN + Extra Trees deep-ensemble model predicting fish length and weight purely from non-invasive water-quality telemetry.',
  metrics: [
    { label: 'Length R²', value: '0.9975', note: 'Hybrid 1D-CNN + Extra Trees' },
    { label: 'Weight R²', value: '0.9957', note: 'Non-invasive water telemetry' },
    { label: 'Weight RMSE', value: '27.94 → 2.97', note: '89% error reduction vs Linear Reg.' },
  ],
};

export const CREDENTIAL_GROUPS: CredentialGroup[] = [
  {
    id: 'honors',
    label: 'Honors & Recognition',
    accent: '#f59e0b',
    items: [
      {
        title: 'Guinness World Record Participant',
        subtitle: 'G2G 2025 Official Record Event',
        meta: '2025',
      },
      {
        title: 'Google Agentathon 2025',
        subtitle: 'GDG Hyderabad, Google For Developers, Google Labs & EPAM',
        meta: 'Dec 2025',
      },
      {
        title: 'matriXO Internship Extension',
        subtitle: 'Selected via timed eval & extended for strong contribution',
        meta: '2026',
      },
    ],
  },
  {
    id: 'certs',
    label: 'Certifications & Workshops',
    accent: '#38bdf8',
    items: [
      {
        title: 'Microsoft Azure Cloud Computing',
        subtitle: 'Verzeo Internship Training (VMs, Storage, Networking)',
        meta: '2022–23',
      },
      {
        title: 'Power BI Workshop',
        subtitle: 'Business Intelligence & Data Visualization',
        meta: 'Certified',
      },
      {
        title: 'Be10x AI Tools & ChatGPT Workshop',
        subtitle: 'Applied Generative AI & Productivity Workflows',
        meta: 'Certified',
      },
    ],
  },
  {
    id: 'activities',
    label: 'Volunteering & Community',
    accent: '#34d399',
    items: [
      {
        title: 'CSR Summit 2026',
        subtitle: 'Event Volunteer — Education & Workforce Development',
        meta: '2026',
      },
      {
        title: 'Denorlen App Launch',
        subtitle: 'Launch Event Volunteer',
        meta: 'Volunteer',
      },
      {
        title: 'Student Tribe (stuMagz) & KPRIT',
        subtitle: 'Community Member & College Event Volunteering',
        meta: '2024–26',
      },
    ],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'ai',
    label: 'AI, ML & Deep-Ensemble Research',
    shortLabel: 'AI & ML',
    accent: '#ff3b1d',
    description:
      'Published deep-ensemble modeling, gradient boosting, fuzzy entity resolution, and multi-agent LLM orchestration.',
    clusterCenter: [-2.8, 1.35, -0.4],
    skills: [
      { name: 'Python', focus: 'Primary Backend & ML' },
      { name: 'TensorFlow / Keras', focus: '1D-CNN Deep Learning' },
      { name: 'Scikit-learn', focus: 'Extra Trees & Classical ML' },
      { name: 'LightGBM', focus: 'Gradient Boosting' },
      { name: 'Gemini 2.5 Flash', focus: 'Agentic Reasoning' },
      { name: 'Multi-Agent AI', focus: '6-Agent Orchestration' },
      { name: 'TF-IDF & RapidFuzz', focus: 'Entity Resolution' },
      { name: 'Pandas & NumPy', focus: 'Data Science' },
      { name: 'Power BI', focus: 'Analytics Dashboards' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend, Mobile & 3D Web',
    shortLabel: 'Frontend & 3D',
    accent: '#f4f4f5',
    description:
      'Clean, motion-choreographed web and mobile products built with React, Next.js, TypeScript, Expo, and Three.js.',
    clusterCenter: [2.7, 1.2, -0.2],
    skills: [
      { name: 'React 19', focus: 'UI Architecture' },
      { name: 'Next.js 16', focus: 'App Router & Cache' },
      { name: 'TypeScript', focus: 'Type Safety' },
      { name: 'React Native (Expo)', focus: 'Soltejo Mobile App' },
      { name: 'Three.js / R3F', focus: 'Interactive 3D Web' },
      { name: 'Tailwind CSS v4', focus: 'Design Systems' },
      { name: 'Framer Motion', focus: 'Smooth Motion' },
      { name: 'JavaScript (ES6+)', focus: 'Core Web' },
      { name: 'HTML5 & CSS3', focus: 'Visual Web Dev' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend, APIs & Data Stores',
    shortLabel: 'Backend & Data',
    accent: '#ff6b35',
    description:
      'Reliable API architectures, relational + geospatial databases, caching layers, auth guards, and serverless backends.',
    clusterCenter: [-2.4, -1.4, -0.8],
    skills: [
      { name: 'FastAPI', focus: 'Python REST APIs' },
      { name: 'NestJS', focus: 'Modular TypeScript APIs' },
      { name: 'Node.js & Express', focus: 'Web Backends' },
      { name: 'PostgreSQL / PostGIS', focus: 'Relational & Geospatial' },
      { name: 'Redis', focus: 'Caching & RBAC Auth' },
      { name: 'Supabase', focus: 'Cloud DB & Auth' },
      { name: 'Drizzle ORM & SQL', focus: 'Type-Safe Data Layer' },
      { name: 'Firebase Auth', focus: 'Google OAuth' },
      { name: 'REST APIs & Zod', focus: 'Schema Validation' },
    ],
  },
  {
    id: 'core',
    label: 'Core CS, Cloud & DevOps',
    shortLabel: 'Cloud & CS',
    accent: '#a1a1aa',
    description:
      'Foundations in C, Java, and networking paired with CI/CD pipelines, containerization, and multi-cloud deployment.',
    clusterCenter: [2.5, -1.25, -0.7],
    skills: [
      { name: 'Java', focus: 'OOP & DSA' },
      { name: 'C', focus: 'Systems Foundations' },
      { name: 'Microsoft Azure', focus: 'VMs, Storage & Network' },
      { name: 'Git & GitHub Actions', focus: 'PR Workflows & CI' },
      { name: 'Vercel Serverless', focus: 'Production Hosting' },
      { name: 'Docker & Cloud Run', focus: 'Containers' },
      { name: 'Networking', focus: 'Cloud & Web Basics' },
      { name: 'Vitest', focus: 'Automated Testing' },
      { name: 'Tkinter', focus: 'Desktop ML GUIs' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'convetr-fish-growth',
    title: 'ConvETR: Fish Growth Prediction',
    tagline: 'Published Major Project — Hybrid 1D-CNN + Extra Trees Deep-Ensemble',
    summary:
      'Peer-reviewed deep-ensemble framework predicting fish length and weight non-invasively from water-quality data, shipped in a Tkinter desktop GUI with Redis-backed role-based login.',
    problem:
      'Manual weighing in precision aquaponics stresses fish and slows monitoring. The goal was high-accuracy, non-invasive prediction directly from continuous water-quality telemetry.',
    architecture: [
      'Hybrid deep-ensemble combining a 1D Convolutional Neural Network (TensorFlow/Keras) for feature extraction with an Extra Trees regressor (Scikit-learn).',
      'Evaluated rigorously against linear regression baselines — slashing weight RMSE by 89% (27.94 → 2.97).',
      'Delivered as a desktop application using Tkinter with Redis-backed role-based authentication and access control.',
    ],
    highlights: [
      'Published in International Journal of Data Science and IoT Management System (ISSN 3068-272X), 2026',
      'Achieved R² 0.9975 for length prediction and R² 0.9957 for weight prediction',
      'Cut weight RMSE from 27.94 (linear regression) down to 2.97',
    ],
    tech: ['Python', 'TensorFlow / Keras', '1D-CNN', 'Extra Trees', 'Scikit-learn', 'Redis', 'Tkinter'],
    categories: ['AI & ML', 'Research'],
    accent: '#f59e0b',
    year: '2026',
    role: 'Lead Author & ML Engineer',
    status: 'Published Paper · ISSN 3068-272X',
    visibility: 'public',
    featured: true,
    metrics: [
      { label: 'Length R²', value: '0.9975' },
      { label: 'Weight R²', value: '0.9957' },
      { label: 'RMSE Drop', value: '27.9 → 2.97' },
    ],
  },
  {
    id: 'soltejo',
    title: 'Soltejo',
    tagline: 'Founded fitness super app for GPS-verified gym consistency',
    summary:
      'Built from the ground up as Founder & Full-Stack Developer: GPS-verified gym check-ins, workout splits, a progressive-overload engine, and streaks powered by Expo, NestJS, and PostGIS.',
    problem:
      'Most fitness trackers rely on easily spoofed self-reporting instead of verified attendance and structured progressive-overload tracking.',
    architecture: [
      'Cross-platform React Native (Expo) mobile client designed around fast gym-floor logging.',
      'Modular NestJS REST API paired with a PostgreSQL database extended with PostGIS for GPS check-in verification.',
      'Automated continuous integration pipelines running via GitHub Actions; Android beta in progress.',
    ],
    highlights: [
      'GPS-verified gym check-ins & consistency streak mechanics',
      'Built-in workout splits and progressive-overload engine',
      'End-to-end architecture owned as Founder & Full-Stack Developer',
    ],
    tech: ['React Native (Expo)', 'NestJS', 'PostgreSQL', 'PostGIS', 'TypeScript', 'GitHub Actions'],
    categories: ['Full-Stack', 'Systems'],
    accent: '#a78bfa',
    year: '2026',
    role: 'Founder & Full-Stack Developer',
    status: 'Android Beta in Progress',
    visibility: 'private',
    featured: true,
    metrics: [
      { label: 'Role', value: 'Founder' },
      { label: 'Geo DB', value: 'PostGIS' },
      { label: 'Stage', value: 'Beta' },
    ],
  },
  {
    id: 'aegis-integrated-systems',
    title: 'AEGIS Integrated Systems',
    tagline: 'Official digital platform — Defence, Aerospace & Strategic Electronics',
    summary:
      'Full-stack digital platform architected with Next.js 16, PostgreSQL/Supabase, Drizzle ORM, interactive 3D visuals, full-text search triggers, RBAC, and an append-only audit log.',
    problem:
      'High-trust engineering manufacturers need a resilient, structured product catalogue capable of handling complex specifications, documents, quotes, and governance reliably.',
    architecture: [
      'Next.js 16 App Router with Cache Components and Suspense streaming fallbacks so builds never depend on live DB reachability.',
      'Normalized PostgreSQL schema separating products, categories, specs, applications, features, media, and documents.',
      'Automatic database trigger maintaining full-text search indices plus an immutable append-only audit log.',
    ],
    highlights: [
      'Interactive 3D elements built with Three.js & React Three Fiber',
      'Zod-validated request flows and Vitest test coverage',
      'Category caching with instant refresh and clean 308 redirects for retired routes',
    ],
    tech: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Supabase', 'React Three Fiber', 'Tailwind v4', 'Zod', 'Vitest'],
    categories: ['Full-Stack', 'Systems'],
    accent: '#818cf8',
    year: '2026',
    role: 'Backend Python & Full-Stack Eng.',
    status: 'Deployed · Private Source',
    visibility: 'private',
    liveUrl: 'https://aegis-integrated-systems.vercel.app',
    featured: true,
    metrics: [
      { label: 'Stack', value: 'Next 16' },
      { label: 'DB', value: 'PG 17' },
      { label: '3D', value: 'R3F' },
    ],
  },
  {
    id: 'pair-agentathon',
    title: 'pAIr — MSME Compliance Navigator',
    tagline: 'Autonomous 6-agent AI system · Google Agentathon 2025',
    summary:
      'Entry for Google Agentathon 2025 (GDG Hyderabad, Google Labs, EPAM) — orchestrating six specialized AI agents to guide Indian MSMEs through government grants and compliance.',
    problem:
      'Small and medium enterprises in India face dense policy PDFs and fragmented compliance rules when applying for schemes like CGTMSE, PMEGP, and MUDRA.',
    architecture: [
      'Central Orchestrator Agent (Antigravity Core) delegating state across Ingest, Reason, Plan, Execute, Verify, and Explain agents.',
      'Gemini 2.5 Flash reasoning engine evaluating eligibility, confidence, deadlines, and draft application checklists.',
      'Containerized Python backend with React frontend, deployed with Cloud Run and Vercel configurations.',
    ],
    highlights: [
      'Ingests business documents and policy PDFs automatically',
      'Translates complex compliance requirements into simple, jargon-free guidance',
      'Built collaboratively by Team pAIr at Malla Reddy University, Hyderabad',
    ],
    tech: ['Python 3.11+', 'Gemini 2.5 Flash', 'React 18+', 'Multi-Agent AI', 'Docker', 'Cloud Run', 'Vercel'],
    categories: ['AI & ML', 'Hackathon'],
    accent: '#fbbf24',
    year: '2025',
    role: 'Developer · Team pAIr',
    status: 'Hackathon Entry · Live Demo',
    visibility: 'private',
    liveUrl: 'https://pair-764.vercel.app',
    featured: true,
    metrics: [
      { label: 'Agents', value: '6' },
      { label: 'Model', value: 'Gemini 2.5' },
      { label: 'Event', value: 'Agentathon' },
    ],
  },
  {
    id: 'entityforge-ber',
    title: 'EntityForge-BER',
    tagline: 'Business Entity Resolution ML Pipeline & FastAPI Dashboard',
    summary:
      'Matches fragmented company records across multiple data sources against a canonical reference dataset using TF-IDF blocking, fuzzy similarity features, LightGBM, and a dark dashboard.',
    problem:
      'Enterprise datasets often duplicate or distort company names and addresses across sources, making manual deduplication slow and error-prone.',
    architecture: [
      'Character n-gram TF-IDF blocking narrows comparisons to the top 15 candidates per record before scoring.',
      'Pairwise name, address, country, token, and RapidFuzz (with difflib fallback) similarity features feed a LightGBM classifier (scikit-learn fallback).',
      'Training-based F0.5 threshold selection optimizes precision; runs in-process on Vercel Python serverless runtime.',
    ],
    highlights: [
      '1-to-N dataset upload workflow (TSV/CSV) with instant schema validation up to 25 MB per file',
      'Side-by-side record comparisons, analytics, search, and one-click TSV exports',
      'Includes bundled sample test data and automated submission format validator',
    ],
    tech: ['Python', 'FastAPI', 'LightGBM', 'Scikit-learn', 'TF-IDF', 'RapidFuzz', 'Vercel Serverless'],
    categories: ['AI & ML', 'Full-Stack'],
    accent: '#38bdf8',
    year: '2026',
    role: 'Creator & ML Engineer',
    status: 'Live · Open Source',
    visibility: 'public',
    liveUrl: 'https://entity-forge-ber.vercel.app',
    githubUrl: 'https://github.com/Karthikch05-dev/EntityForge-BER',
    metrics: [
      { label: 'Top-K', value: '15' },
      { label: 'Metric', value: 'F0.5' },
      { label: 'Mode', value: '1-to-N' },
    ],
  },
  {
    id: 'ecell-kpritcoe',
    title: 'E-Cell KPRITCOE Website',
    tagline: 'Official campus Entrepreneurship Cell digital experience',
    summary:
      'Interactive web platform for the Entrepreneurship Cell at KPRIT College of Engineering built with React 19, Vite, Framer Motion, and Supabase.',
    problem:
      'Student entrepreneurship communities need a vibrant, fast central hub to showcase initiatives, events, and founder culture.',
    architecture: [
      'Modern React 19 + Vite frontend delivering instant page transitions and fluid Framer Motion choreography.',
      'Supabase client integration prepared for dynamic campus content and event workflows.',
      'Documented deployment checklist and automated Vercel hosting.',
    ],
    highlights: [
      'Smooth motion-driven storytelling across responsive breakpoints',
      'Clean component modularity ready for ongoing campus committee updates',
    ],
    tech: ['React 19', 'Vite', 'Framer Motion', 'Supabase', 'CSS3', 'Vercel'],
    categories: ['Full-Stack'],
    accent: '#22d3ee',
    year: '2026',
    role: 'Lead Web Developer',
    status: 'Live · Open Source',
    visibility: 'public',
    liveUrl: 'https://e-cell-kpritcoe-website.vercel.app',
    githubUrl: 'https://github.com/Karthikch05-dev/E-Cell-KPRITCOE-Website',
  },
  {
    id: 'studycraft-ai',
    title: 'StudyCraft AI',
    tagline: 'AI-powered personalized day-wise study roadmap planner',
    summary:
      'Turns an exam, subjects, available study hours, and difficulty level into a personalized day-wise roadmap with Firebase Google Sign-In and a secure Express + Gemini backend.',
    problem:
      'Students struggle to break dense exam syllabi into realistic, daily study plans adapted to their personal pace and deadlines.',
    architecture: [
      'Node.js and Express backend securely brokering requests to the Gemini API.',
      'Google Sign-In powered by Firebase Authentication for seamless student access.',
      'Clean, distraction-free UI displaying day-wise structured milestones.',
    ],
    highlights: [
      'Dynamic schedule generation tailored to difficulty & available hours',
      'Secure server-side AI integration protecting API credentials',
    ],
    tech: ['Gemini API', 'Node.js', 'Express', 'Firebase Auth', 'JavaScript', 'CSS3', 'Vercel'],
    categories: ['AI & ML', 'Full-Stack'],
    accent: '#60a5fa',
    year: '2026',
    role: 'Creator & Full-Stack Developer',
    status: 'Live · Open Source',
    visibility: 'public',
    liveUrl: 'https://studycraft-ai-wheat.vercel.app',
    githubUrl: 'https://github.com/Karthikch05-dev/studycraft-ai',
  },
  {
    id: 'prisma-ppg',
    title: 'Prisma — Smart Heart Monitor',
    tagline: 'Camera-based mobile PPG heart-rate (BPM) estimation in the browser',
    summary:
      'Mobile-friendly photoplethysmography (PPG) experiment estimating live pulse BPM by analyzing subtle red-channel intensity shifts from a phone camera stream.',
    problem:
      'Exploring whether real-time physiological signal estimation can run directly inside a mobile browser without specialized hardware.',
    architecture: [
      'Browser camera frame capture sampling the red channel under gentle fingertip pressure and flash illumination.',
      'Signal stabilization pipeline computing beats per minute over an 8–12 second measurement window.',
      'Optional TypeScript + Express local server alongside static Vercel deployment config.',
    ],
    highlights: [
      'Zero hardware required — runs in Chrome on Android directly from a URL',
      'Clear non-medical disclaimer and guided fingertip positioning UX',
    ],
    tech: ['TypeScript', 'JavaScript', 'Express', 'Web Camera API', 'PPG Signal Processing', 'Vercel'],
    categories: ['Systems', 'Full-Stack'],
    accent: '#fb7185',
    year: '2026',
    role: 'Creator',
    status: 'Live · Open Source',
    visibility: 'public',
    liveUrl: 'https://prisma-ashen-theta.vercel.app',
    githubUrl: 'https://github.com/Karthikch05-dev/prisma',
  },
  {
    id: 'taskmaster',
    title: 'TaskMaster Productivity App',
    tagline: 'Student task manager with Firebase Auth, AI tips & 3 languages',
    summary:
      'Lightweight, zero-framework student productivity app supporting English, Hindi, and Telugu, switchable dark/light themes, AI focus tips, and Google Sign-In.',
    problem:
      'Students want a fast, clutter-free daily task tool that works in their preferred regional language with zero UI lag.',
    architecture: [
      'Vanilla HTML, CSS, and JavaScript architecture demonstrating clean DOM fundamentals without heavy runtime overhead.',
      'Protected route flow guarded by Firebase Google Authentication with persistent sessions.',
      'LocalStorage synchronization across tasks, theme polarity, and language selection.',
    ],
    highlights: [
      'Tri-lingual UI supporting English, Hindi & Telugu',
      'Zero-flicker dark/light mode persistence and All/Pending/Completed filters',
      'AI-generated productivity recommendations for smarter planning',
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Firebase Auth', 'LocalStorage', 'i18n (EN/HI/TE)'],
    categories: ['Full-Stack'],
    accent: '#34d399',
    year: '2026',
    role: 'Creator',
    status: 'Live · Open Source',
    visibility: 'public',
    liveUrl: 'https://taskmaster-productivity-app.vercel.app',
    githubUrl: 'https://github.com/Karthikch05-dev/taskmaster-productivity-app',
  },
  {
    id: 'student-performance-prediction',
    title: 'Student Performance Prediction',
    tagline: 'End-to-end Linear Regression ML workflow for academic forecasting',
    summary:
      'Clean machine learning project forecasting final exam scores from study hours, attendance percentage, and previous scores using Python and Scikit-learn.',
    problem:
      'Understanding how quantitative study habits and attendance factors correlate with final academic outcomes.',
    architecture: [
      'Full ML pipeline: dataset inspection, feature selection, train-test split, Linear Regression training, and MAE evaluation.',
      'Documented reproducibly inside Jupyter Notebook for clarity and experimentation.',
    ],
    highlights: [
      'Achieved low Mean Absolute Error on test evaluation data',
      'Demonstrates clear foundational mastery of supervised regression workflows',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Jupyter Notebook'],
    categories: ['AI & ML'],
    accent: '#2dd4bf',
    year: '2025',
    role: 'ML Developer',
    status: 'Open Source',
    visibility: 'public',
    githubUrl: 'https://github.com/Karthikch05-dev/student-performance-prediction',
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'publication',
    eyebrow: 'Peer-Reviewed · 2026',
    title: 'Published AI/ML Paper',
    detail:
      'ConvETR framework published in Int. Journal of Data Science and IoT Management System (ISSN 3068-272X) — R² 0.9975 / 0.9957.',
    accent: '#f59e0b',
  },
  {
    id: 'gwr',
    eyebrow: 'Global Milestone',
    title: 'Guinness World Record',
    detail:
      'Official Guinness World Record participant at G2G 2025 alongside Google Agentathon 2025 innovation sprint.',
    accent: '#38bdf8',
  },
  {
    id: 'soltejo',
    eyebrow: 'Product Founder',
    title: 'Founded Soltejo',
    detail:
      'Designed Expo (React Native) app, NestJS API & PostgreSQL/PostGIS backend for GPS-verified gym consistency.',
    accent: '#a78bfa',
  },
  {
    id: 'experience',
    eyebrow: 'Industry Track',
    title: 'AEGIS & matriXO',
    detail:
      'Backend Python Developer at AEGIS Integrated Systems after 10 months shipping production web apps at matriXO.',
    accent: '#34d399',
  },
];

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'Intro' },
  { id: 'experience', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Research' },
  { id: 'playground', label: 'Play' },
  { id: 'contact', label: 'Contact' },
];
