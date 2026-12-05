/**
 * Centralized portfolio data for Mohit Kumar.
 * Edit any section below to update copy, metrics, links, or TODO items.
 */

export interface MetricItem {
  id: string;
  label: string;
  beforeValue?: number;
  beforePrefix?: string;
  beforeSuffix?: string;
  targetValue: number;
  targetPrefix?: string;
  targetSuffix?: string;
  rangeEndValue?: number;
  description: string;
  accent: 'blue' | 'violet' | 'teal';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  accent: 'blue' | 'violet' | 'teal' | 'cyan';
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  context: string;
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  architectureNote?: string;
}

export interface LinkedInPostItem {
  id: string;
  title: string;
  topic: string;
  dateLabel: string;
  excerpt: string;
  tags: string[];
  url: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  description: string;
  link?: string;
  type: 'simulation' | 'competition' | 'recognition';
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
}

export const portfolioContent = {
  profile: {
    name: 'Mohit Kumar',
    title: 'Risk & Fraud Analyst',
    location: 'Delhi NCR, India',
    roles: ['Risk & Fraud Analyst', 'Data Analyst', 'AI Enthusiast'],
    tagline:
      'Safeguarding fintech payouts, scaling transaction monitoring, and building AI-assisted risk systems.',
    resumeUrl: '/assets/Mohit_Kumar_Resume.pdf',
    resumeFileName: 'Mohit_Kumar_Resume.pdf',
    portraitUrl: '/assets/mohit-portrait.jpg',
    portraitAlt: 'Mohit Kumar — Risk & Fraud Analyst studio portrait',
  },

  about: {
    heading: 'Bridging Risk Operations, Data Analytics & AI Automation',
    paragraphs: [
      'I am a Risk & Fraud Analyst with 2+ years of experience across risk operations, data analytics, and software engineering. As a core member of the Risk & Compliance team at SuperProfile (Cosmofeed), I investigate high-volume payouts, KYC edge cases, disputes, and regulatory compliance.',
      'My technical toolkit spans SQL, Python, and MongoDB alongside transaction monitoring, payment gateway checks, and SEBI compliance. As an AI enthusiast, I actively build production automation and review workflows using Claude and modern AI IDEs.',
      'I am open to Risk Analyst, Fraud Analyst, Data Analyst, and Business Analyst roles across fintech, payments, banking, and e-commerce.',
    ],
    targetRoles: [
      'Risk Analyst',
      'Fraud Analyst',
      'Data Analyst',
      'Business Analyst',
    ],
    targetIndustries: ['Fintech', 'Payments', 'Banking', 'E-Commerce'],
  },

  // TODO: Confirm whether to display the ~85% review accuracy improvement metric from your resume.
  // Kept hidden from the UI per your instruction until verified.
  metrics: [
    {
      id: 'team-reviews',
      label: 'Team Manual Payout Reviews Cut',
      beforeValue: 2500,
      beforePrefix: '~',
      targetValue: 600,
      rangeEndValue: 700,
      description: 'Daily manual reviews reduced across the Risk & Compliance team',
      accent: 'blue',
    },
    {
      id: 'personal-queue',
      label: 'Personal Review Queue Reduced',
      beforeValue: 900,
      beforeSuffix: '+',
      targetValue: 300,
      description: 'Streamlined daily personal queue via AI scoring & rules',
      accent: 'violet',
    },
    {
      id: 'hours-saved',
      label: 'Saved Daily',
      targetValue: 3,
      rangeEndValue: 4,
      targetSuffix: ' hrs',
      description: 'Reclaimed per day through automated signals & workflows',
      accent: 'teal',
    },
    {
      id: 'daily-payouts',
      // TODO: Confirm exact daily payout validation figure (~Rs. 1 Cr from resume vs custom placeholder).
      label: 'Daily Payouts Validated',
      targetValue: 1,
      targetPrefix: '~Rs. ',
      targetSuffix: ' Cr',
      description: 'Volume validated daily by the team with multi-checkpoint checks',
      accent: 'blue',
    },
    {
      id: 'suspicious-holds',
      label: 'Suspicious Cases Held Daily',
      targetValue: 50,
      rangeEndValue: 60,
      description: 'Risky creators or products flagged and held daily by the team',
      accent: 'violet',
    },
  ] as MetricItem[],

  experience: [
    {
      id: 'cosmofeed',
      role: 'Risk Analyst',
      company: 'Cosmofeed (SuperProfile)',
      period: 'Oct 2025 – Present',
      location: 'India',
      current: true,
      // TODO: Add verified review accuracy percentage here once confirmed.
      highlights: [
        'Co-built a production AI-assisted risk dashboard with engineering for payout, product, and KYC reviews, cutting team-wide manual reviews from ~2,500 to 600–700 and personal queue from 900+ to 300 (saving 3–4 hours daily).',
        'Trained a Claude-based classification model with custom risk rules, suspicious-case signals, and reviewer feedback labels for continuous tuning.',
        'Validate high-volume daily payouts and investigate 300+ personal payout, KYC, and failed-transaction cases using read-only MongoDB queries.',
        'Investigated self-transactions, chargebacks/disputes, payment gateway issues, and fraud complaints — including cyber cell and police requests — following multi-level SOPs.',
        'Enforced SEBI, copyright, and content-policy compliance; authored company-wide creator filters and CSV audit reports and shipped fraud-prevention controls with developers.',
      ],
      tags: ['MongoDB', 'Claude AI', 'Risk Policy', 'KYC', 'SEBI Compliance', 'Disputes'],
    },
    {
      id: 'aliando',
      role: 'Cloud Operations Analyst',
      company: 'ALIANDO (The Henson Group)',
      period: 'Apr 2025 – Sept 2025',
      location: 'Remote / India',
      highlights: [
        'Managed Microsoft Cloud licensing and CSP operations for a US-based MNC, ensuring accurate and timely provisioning.',
        'Tracked operational workflows in JIRA and built dashboard reports; delivered executive weekly summaries directly to the CTO every Friday.',
        'Built standardized license pricing templates delivered to the US sales team on a fixed cadence.',
        'Automated recurring operational tasks across Microsoft Partner Center and Azure while administering secure partner access via GDAP.',
      ],
      tags: ['JIRA', 'Azure', 'Partner Center', 'GDAP', 'Dashboards', 'Cloud Licensing'],
    },
    {
      id: 'brainwave-law',
      role: 'Software Engineer Intern',
      company: 'Brainwave Law',
      period: 'Aug 2024 – Feb 2025',
      highlights: [
        'Built AI-driven legal workflow tools powered by OpenAI and Gemini LLMs on a live project, accelerating document processing by ~30%.',
        'Developed an interactive React chatbot UI enhanced with Framer Motion for legal query workflows.',
        'Engineered backend APIs and services using Python, FastAPI, GCP, and Docker, iterating rapidly with Cursor, Claude Sonnet, and GPT-3.5.',
      ],
      tags: ['Python', 'FastAPI', 'React', 'Framer Motion', 'OpenAI / Gemini', 'Docker', 'GCP'],
    },
    {
      id: 'bsnl',
      role: 'Trainee Intern',
      company: 'BSNL, Katihar',
      period: 'Mar 2023 (4 weeks)',
      highlights: [
        'Completed a 4-week intensive training program on DBMS, network engineering, IP, TCP, and communication systems.',
        'Learned Oracle SQL applied in day-to-day BSNL regional office operations across India.',
        'Gained hands-on exposure to core telecom infrastructure across hubs, routers, towers, and control rooms.',
      ],
      tags: ['Oracle SQL', 'DBMS', 'TCP/IP', 'Networking'],
    },
  ] as ExperienceItem[],

  skillGroups: [
    {
      id: 'risk-compliance',
      title: 'Risk & Compliance',
      accent: 'blue',
      description: 'End-to-end fraud prevention, payout validation, and regulatory oversight.',
      skills: [
        'Fraud Detection',
        'Transaction Monitoring',
        'KYC Review',
        'Settlement Validation',
        'Disputes & Chargebacks',
        'Payment Gateways',
        'Risk Policy',
        'SEBI Compliance',
      ],
    },
    {
      id: 'data-analytics',
      title: 'Data & Analytics',
      accent: 'violet',
      description: 'Quantitative investigation, predictive modeling, and executive reporting.',
      skills: [
        'SQL',
        'Python (Pandas, NumPy)',
        'Excel',
        'Power BI',
        'EDA',
        'Statistical Analysis',
        'Predictive Modeling',
        'Dashboards',
      ],
    },
    {
      id: 'databases-tools',
      title: 'Databases & Tools',
      accent: 'teal',
      description: 'Production querying, automation pipelines, and cross-functional tooling.',
      skills: [
        'MongoDB',
        'PostgreSQL',
        'MySQL',
        'SQLite',
        'Oracle SQL',
        'JIRA',
        'Slack',
        'Git & GitHub',
        'REST APIs',
        'Selenium',
        'BeautifulSoup',
      ],
    },
    {
      id: 'ai-automation',
      title: 'AI & Automation',
      accent: 'cyan',
      description: 'LLM-powered risk tooling, prompt tuning, and rapid AI-assisted engineering.',
      skills: [
        'AI-Assisted Development',
        'Prompt Engineering',
        'LLM Rule Training (Claude)',
        'Workflow Automation',
        'Antigravity',
        'Cursor',
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: 'settlement-agent',
      title: 'Settlement Validation Agent',
      badge: 'Production',
      context: 'Cosmofeed (SuperProfile)',
      summary:
        'Automated Python validation agent that inspects daily transactions, creator profiles, payouts, and self-transaction patterns to flag high-risk settlements.',
      highlights: [
        'Runs on scheduled daily GitHub Actions workflows to triage payouts automatically.',
        'Co-designed with AI-assisted development (Claude, Antigravity) around domain-tested fraud rules and edge cases.',
        'Reusable risk rule framework supporting disputes, payment gateway checks, and fraud complaint investigations.',
      ],
      tech: ['Python', 'MongoDB', 'GitHub Actions', 'Risk Rules', 'Claude AI'],
      githubUrl: 'https://github.com/mohitkr04/cosmofeed_settlement',
    },
    {
      id: 'ai-risk-dashboard',
      title: 'AI Risk Review Dashboard',
      badge: 'Production',
      context: 'Cosmofeed (SuperProfile)',
      summary:
        'Internal decision-support dashboard where an LLM assigns a structured risk verdict per creator alongside transparent signal reasoning and verification SOPs.',
      highlights: [
        'Outputs clear actionable verdicts — Hold, Review, Warn and Release, or Release — backed by risk signals.',
        'Includes step-by-step analyst verification guidance and ready-to-send support communication templates.',
        'Closed-loop reviewer feedback system (false flag, rule too strict, needs new rule) to continuously sharpen rule precision.',
      ],
      tech: ['Claude LLM', 'Risk Scoring', 'Feedback Loop', 'MongoDB', 'SOP Automation'],
      architectureNote:
        'Private production tool — summarized architecturally with zero internal data or creator screenshots.',
    },
    {
      id: 'data-analytics-portfolio',
      title: 'Enterprise Data Analytics Portfolio',
      badge: 'Open Source',
      context: 'SQL • MongoDB • Python',
      summary:
        'Collection of end-to-end analytics projects spanning customer segmentation, forecasting, risk pattern analysis, and KPI reporting.',
      highlights: [
        'Combines complex SQL aggregations and MongoDB pipelines with Pandas EDA.',
        'Built reproducible analytical notebooks and KPI views with manual verification of every insight.',
      ],
      tech: ['SQL', 'MongoDB', 'Python', 'Pandas', 'EDA', 'Forecasting'],
      githubUrl: 'https://github.com/mohitkr04/Data_Game',
    },
  ] as ProjectItem[],

  // TODO: Replace each post's `url` below with the exact LinkedIn post permalink (e.g., https://www.linkedin.com/posts/mohit-kumar-8b632220b_...).
  // Currently redirects to your LinkedIn recent activity feed so every card opens cleanly without broken links.
  linkedinPosts: [
    {
      id: 'post-payout-sql',
      title: 'Automating Daily Payout & Self-Transaction Checks with MongoDB & Python',
      topic: 'Risk & Payment Analytics',
      dateLabel: 'Recent LinkedIn Post',
      excerpt:
        'How rule-based anomaly checks and read-only aggregation pipelines cut manual payout triage time while keeping high-risk settlements flagged.',
      tags: ['MongoDB', 'Python', 'Payout Risk'],
      url: 'https://www.linkedin.com/in/mohit-kumar-8b632220b/recent-activity/all/',
    },
    {
      id: 'post-eda-segmentation',
      title: 'Customer Segmentation & Purchase Driver Analysis Using Python EDA',
      topic: 'Data Science & EDA',
      dateLabel: 'Recent LinkedIn Post',
      excerpt:
        'Breaking down transaction behavior and review sentiment drivers to turn raw behavioral logs into clear retention and risk cohorts.',
      tags: ['Pandas', 'EDA', 'Segmentation'],
      url: 'https://www.linkedin.com/in/mohit-kumar-8b632220b/recent-activity/all/',
    },
    {
      id: 'post-sql-kpis',
      title: 'Designing Executive KPI Dashboards from Raw Transaction Tables',
      topic: 'SQL & BI Reporting',
      dateLabel: 'Recent LinkedIn Post',
      excerpt:
        'Structuring SQL window functions, cohort metrics, and reconciliation checks for crisp weekly leadership reporting.',
      tags: ['SQL', 'Power BI', 'KPIs'],
      url: 'https://www.linkedin.com/in/mohit-kumar-8b632220b/recent-activity/all/',
    },
    {
      id: 'post-ai-workflows',
      title: 'Human-in-the-Loop LLM Guardrails for Fraud & Compliance Ops',
      topic: 'AI + Risk Operations',
      dateLabel: 'Recent LinkedIn Post',
      excerpt:
        'Pairing structured LLM verdicts with reviewer feedback labels so analysts stay in control while repetitive queue volume drops.',
      tags: ['Claude', 'Automation', 'Risk Ops'],
      url: 'https://www.linkedin.com/in/mohit-kumar-8b632220b/recent-activity/all/',
    },
  ] as LinkedInPostItem[],

  certifications: [
    {
      id: 'british-airways',
      title: 'British Airways Data Science Job Simulation',
      issuer: 'Forage',
      date: 'Feb 2025',
      description:
        'Built predictive models on customer reviews and booking patterns to uncover key purchase drivers.',
      link: 'https://github.com/mohitkr04/Biritish-Airways-Review',
      type: 'simulation',
    },
    {
      id: 'quantium',
      title: 'Quantium Data Analytics Job Simulation',
      issuer: 'Forage',
      description:
        'Analyzed retail transaction datasets and engineered a customer segmentation model for commercial strategy.',
      type: 'simulation',
    },
    {
      id: 'hashcode',
      title: 'Google Hash Code 2022',
      issuer: 'Google',
      date: '2022',
      description: 'Achieved global rank ~2K competing in algorithmic optimization.',
      type: 'competition',
    },
    {
      id: 'townhall',
      title: 'Leadership & Townhall Recognition',
      issuer: 'Cosmofeed (SuperProfile)',
      description:
        'Recognized in monthly company townhalls and leadership reviews with the CFO, COO, CTO, and CEO for impact, learning speed, and analytical rigor.',
      type: 'recognition',
    },
  ] as CertificationItem[],

  education: [
    {
      id: 'btech',
      institution: 'State Institute of Engineering and Technology, Nilokheri',
      degree: 'B.Tech in Computer Science Engineering',
      period: '2020 – 2024',
      score: 'CGPA: 8.19 / 10 (82%)',
    },
    {
      id: 'class-12',
      institution: 'CBSE, Delhi (Private Candidate)',
      degree: 'Class XII — Mathematics',
      period: '2020',
      score: '61.4%',
    },
    {
      id: 'class-10',
      institution: 'Kendriya Vidyalaya Araria',
      degree: 'Class X — All Subjects',
      period: '2017',
      score: '91.2%',
    },
  ] as EducationItem[],

  languages: [
    { name: 'Hindi', proficiency: 'Speaking 5/5 • Writing 5/5' },
    { name: 'English', proficiency: 'Speaking 4/5 • Writing 5/5' },
  ],

  contact: {
    email: 'mohitkrgupta.13.05@gmail.com',
    phone: '+91 6299329495',
    linkedin: 'https://www.linkedin.com/in/mohit-kumar-8b632220b/',
    github: 'https://github.com/mohitkr04',
    // TODO: Optional — add your Formspree form endpoint (e.g., "https://formspree.io/f/your_id") to submit directly without opening an email client.
    formspreeEndpoint: '',
  },
};
