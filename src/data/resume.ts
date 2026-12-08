export const profile = {
  name: 'Lanka Karun Kanth',
  shortName: 'Karun',
  title: 'Cloud & DevOps Architect',
  tagline:
    'Platform Engineering · DevSecOps · Cloud Infrastructure & Automation',
  headline: 'Building scalable platforms that ship securely, every time.',
  summary:
    'Targeting Cloud & DevOps Architect and Platform Engineering leadership roles — cloud architecture, DevSecOps, CI/CD transformation, infrastructure automation, and AI-driven engineering for enterprise platforms.',
  location: 'Hyderabad',
  phone: '+91 8008615666',
  email: 'lankakarunkanth@gmail.com',
  linkedin: 'https://linkedin.com/in/lanka-karun-kanth',
  linkedinHandle: 'lanka-karun-kanth',
  years: '10+',
  record: 'Guinness World Record Holder',
  recordDetail: 'Guinness World Record Holder — Cognizant Official Attempt.',
  photo: 'media/karun-profile.jpg',
}

export const competencies = [
  'Cloud & DevOps Architecture',
  'Azure & AWS Cloud Engineering',
  'Platform Engineering',
  'CI/CD & Release Automation',
  'Infrastructure as Code (IaC)',
  'DevSecOps & Security Compliance',
  'Terraform & Automation',
  'Cloud Migration & Modernization',
  'AI-Driven DevOps',
  'Incident Debugging',
]

export const profileBullets = [
  'Cloud & DevOps Architect with 10+ years driving cloud engineering, platform modernization, CI/CD transformation, infrastructure automation, and enterprise delivery.',
  'Hands-on across Azure, AWS, Kubernetes/AKS, Terraform, Ansible, Docker, Jenkins, Harness, GitHub Actions, and Azure DevOps.',
  'Driving CI/CD standardization, IaC, release automation, security remediation, observability, and platform resilience via PowerShell, Python, Groovy, and REST APIs.',
  'Leading cross-functional Cloud, DevOps, Infrastructure, and Automation teams — architecture, delivery governance, stakeholders, risk, capacity, and financial performance.',
  'Leveraging AI-assisted DevOps, GenAI, and platform engineering to accelerate developer productivity and next-gen cloud solutions.',
]

export const achievements = [
  {
    title: 'Guinness World Record',
    detail:
      'Recognized participant in Cognizant’s Guinness World Records™ Official Attempt.',
    highlight: true,
  },
  {
    title: '400+ Interviews',
    detail:
      'Conducted 400+ interviews at Cognizant, supporting talent acquisition initiatives.',
  },
  {
    title: 'GenAI White Papers',
    detail: 'Multiple recognitions for Generative AI white paper publications.',
  },
  {
    title: 'RFP → Live Projects',
    detail: 'Awarded for successfully converting RFPs into live projects.',
  },
  {
    title: 'Multi-Project Delivery',
    detail:
      'Recognized for effectively managing multiple concurrent projects.',
  },
  {
    title: 'NeoSOUL Awards',
    detail: 'Awards for R&D initiatives and project cost optimization.',
  },
]

export type SkillGroup = {
  area: string
  tools: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    area: 'Cloud & Containers',
    tools: ['Azure', 'AWS', 'AKS', 'Docker', 'Kubernetes', 'Azure VMs', 'UTHO Cloud'],
  },
  {
    area: 'CI/CD & DevOps',
    tools: [
      'Azure DevOps',
      'AWS CodePipeline',
      'Jenkins',
      'Harness',
      'GitHub Actions',
      'UrbanCode Deploy',
    ],
  },
  {
    area: 'Infrastructure as Code',
    tools: ['Terraform', 'ARM Templates', 'CloudFormation', 'Helm', 'Ansible'],
  },
  {
    area: 'Languages & Scripting',
    tools: ['Python', 'PowerShell', 'JavaScript', 'TypeScript', 'Groovy', 'Bash'],
  },
  {
    area: 'APIs, Frontend & Data',
    tools: [
      'REST APIs',
      'Node.js',
      'React',
      'Spring Boot',
      'Postman',
      'Swagger / OpenAPI',
      'DBeaver',
      'MongoDB',
    ],
  },
  {
    area: 'Security & Ops',
    tools: [
      'Key Vault',
      'IAM',
      'RBAC',
      'SSL/TLS',
      'Twistlock',
      'Contrast',
      'Zscaler',
      'Vulnerability Remediation',
    ],
  },
  {
    area: 'Observability & Monitoring',
    tools: [
      'New Relic (NRQL)',
      'BigPanda',
      'Grafana',
      'Azure Monitor',
      'App Insights',
      'CloudWatch',
      'SonarQube',
      'JFrog',
      'ServiceNow',
    ],
  },
]

export type AiScore = {
  topic: string
  score: number
  note: string
}

export type AiProject = {
  id: string
  name: string
  org: string
  stack: string[]
  summary: string
  outcomes: string[]
}

export const aiProjects: AiProject[] = [
  {
    id: 'cognitive-accelerator',
    name: 'Cognitive AI Accelerator',
    org: 'Cognizant',
    stack: ['OpenAI APIs', 'Prompt Engineering', 'REST', 'Python'],
    summary:
      'Proactive accelerator integrating OpenAI APIs into a chat-based cognitive AI tool — enabling AI-assisted infrastructure guidance and deployment workflows for enterprise engineering teams.',
    outcomes: [
      'Natural-language entry point for infra and platform tasks',
      'Reusable prompt patterns and API integration as an internal accelerator',
      'Faster enablement for DevOps and platform engineers',
    ],
  },
  {
    id: 'devops-image-platform',
    name: 'Centralized DevOps Image Platform',
    org: 'Cognizant',
    stack: ['Azure DevOps', 'Docker', 'Terraform', 'CI/CD'],
    summary:
      'DevOps platform concept for centralized image build and deployment — standardizing container/image pipelines, governance, and self-service delivery across teams.',
    outcomes: [
      'Single path for image build → scan → deploy',
      'Reduced drift across environments and teams',
      'Foundation for AI-assisted provisioning recommendations',
    ],
  },
  {
    id: 'yellowpages-ai',
    name: 'YellowPages Talent Finder',
    org: 'Internal / Cognizant',
    stack: ['React', 'Node.js', 'MongoDB', 'AI Assist'],
    summary:
      'Internal talent discovery application for skills identification and collaboration — built and accelerated with AI coding tools across the full stack.',
    outcomes: [
      'Skills-based discovery across the organization',
      'Faster matching of people to initiatives',
      'Hands-on delivery with modern AI-assisted development',
    ],
  },
  {
    id: 'risk-analyzer-ai',
    name: 'RiskAnalyzer',
    org: 'Proactive R&D',
    stack: ['OCR', 'GPT', 'Document AI'],
    summary:
      'AI-assisted document risk extraction leveraging OCR and GPT models to surface potential risks from unstructured documents.',
    outcomes: [
      'OCR + LLM pipeline for document intelligence',
      'Risk signals for compliance and delivery reviews',
    ],
  },
]

export const aiLearningScores: AiScore[] = [
  {
    topic: 'LLMs & Prompt Engineering',
    score: 88,
    note: 'OpenAI APIs, system prompts, tool-calling patterns',
  },
  {
    topic: 'RAG Foundations',
    score: 82,
    note: 'Retrieval pipelines, grounding answers in enterprise context',
  },
  {
    topic: 'Agentic AI Foundations',
    score: 80,
    note: 'Multi-step agents, tool use, human-in-the-loop guardrails',
  },
  {
    topic: 'NLP Concepts',
    score: 78,
    note: 'Intent, extraction, summarization for ops & documents',
  },
  {
    topic: 'n8n / Workflow Automation',
    score: 75,
    note: 'Orchestrating AI + API workflows without heavy glue code',
  },
  {
    topic: 'AI-Assisted Full-Stack Delivery',
    score: 90,
    note: 'Shipping with Cursor, Copilot, Claude, Lovable, Bolt',
  },
]

export const aiLanguages = ['Python', 'PowerShell', 'JavaScript', 'TypeScript']

export const aiCodingTools = [
  'GitHub Copilot',
  'Cursor',
  'Claude',
  'Lovable',
  'Bolt.new',
  'ChatGPT / OpenAI',
  'Replit',
]

export const aiLeveragedStack = [
  'TypeScript',
  'Vite',
  'Next.js',
  'React',
  'Node.js',
  'REST APIs',
]

export type Role = {
  period: string
  title: string
  client?: string
}

export type Experience = {
  id: string
  company: string
  period: string
  stage: string
  roles: Role[]
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    id: 'cognizant',
    company: 'Cognizant Technology Solutions',
    period: 'Mar 2022 – Present',
    stage: 'prod',
    roles: [
      {
        period: 'Nov 2025 – Present',
        title: 'Tech Lead, DevOps Product Owners Team',
        client: 'Nationwide Insurance GCC',
      },
      {
        period: 'Mar 2022 – Nov 2025',
        title: 'Infra Dev / Tech Specialist & Project Lead',
        client: 'Selective Insurance of America',
      },
    ],
    highlights: [
      'DevOps platform ownership for Jenkins, Harness, GitHub Enterprise, GitHub Actions, UCD, JFrog Artifactory, and internal DevOps APIs.',
      'Platform modernization: upgrades, security patching, vulnerability remediation, secrets management, reliability engineering, and L2 support.',
      'Enterprise CI/CD & release automation standards — productivity, delivery maturity, compliance, and resilience.',
      'Automation with PowerShell, Python, Groovy, REST APIs, and Git-based delivery practices.',
      'End-to-end technical leadership: architecture decisions, planning, risks, and multi-initiative delivery.',
    ],
  },
  {
    id: 'neosoul',
    company: 'NeoSoul Software Solutions',
    period: '2016 – 2022',
    stage: 'stage',
    roles: [
      {
        period: '2019 – 2022',
        title: 'DevOps Engineer I, KPI Ninja',
        client: 'Hospitality PMS',
      },
      {
        period: '2018 – 2019',
        title: 'DevOps Engineer, Carrier Product Delivery',
      },
      {
        period: '2016 – 2018',
        title: 'Software Engineer I, COACT',
        client: 'VPaaS',
      },
    ],
    highlights: [
      'Automated AWS provisioning with Terraform and CloudFormation — scalable IaC frameworks.',
      'Multi-stage AWS CodeBuild / CodePipeline workflows for build, test, artifact, and deploy.',
      'Azure DevOps pipelines for .NET and Java — standardized, reliable delivery.',
      'Docker containers and Azure VMs for resilient application deployments.',
      'RESTful Spring Boot microservices integrated with VSTS-based CI/CD.',
    ],
  },
  {
    id: 'hgs',
    company: 'HGS International Services',
    period: '2013 – 2015',
    stage: 'build',
    roles: [
      {
        period: '2013 – 2015',
        title: 'MO Operations Executive',
        client: 'CapeCod Hospitals, Healthcare IT',
      },
    ],
    highlights: [
      'Healthcare IT operations for CapeCod Hospitals — process discipline and service reliability.',
    ],
  },
  {
    id: 'adecco',
    company: 'Adecco India',
    period: '2012 – 2013',
    stage: 'init',
    roles: [
      {
        period: '2012 – 2013',
        title: 'Management Trainee',
      },
    ],
    highlights: [
      'Foundation in operations and delivery — the start of a 10+ year engineering journey.',
    ],
  },
]

export type LiveProduct = {
  id: string
  name: string
  url: string
  tagline: string
  summary: string
  stack: string[]
}

export const liveProducts: LiveProduct[] = [
  {
    id: 'triploops',
    name: 'Triploops',
    url: 'https://triploops.com',
    tagline: 'Group travel, one connected trip',
    summary:
      'Itinerary planner for crews — shared plans, maps, convoy chat, gang calls, live location, and trip photo albums so coordination stays in one place.',
    stack: ['Travel', 'Realtime', 'Community', 'PWA'],
  },
  {
    id: 'grovvith',
    name: 'Grovvith',
    url: 'https://grovvith.com',
    tagline: 'Local business growth platform',
    summary:
      'Referral, loyalty, CRM, POS, website builder, and Grovi AI for salons and neighbourhood shops — WhatsApp claim links and nearby offers included.',
    stack: ['SaaS', 'AI', 'CRM', 'Referrals', 'PWA'],
  },
  {
    id: 'bubsup',
    name: 'Bubsup',
    url: 'https://bubsup.com',
    tagline: 'Your circle · little bubble lagoon',
    summary:
      'Social micro-moments app — throw bubbles to friends or pools, splash together, and keep small interactions playful without surprise voice playback.',
    stack: ['Social', 'Realtime', 'Mobile-first', 'PWA'],
  },
  {
    id: 'karundata',
    name: 'KarunData',
    url: 'https://karundata.com',
    tagline: 'Privacy-friendly site analytics',
    summary:
      'Global traffic analytics — live visitors, locations, and devices in one dashboard, with embeddable scripts and badges for portfolio and product sites.',
    stack: ['Analytics', 'Privacy', 'Dashboards', 'PWA'],
  },
]

export type Project = {
  id: string
  name: string
  stack: string[]
  summary: string
  learnings: string[]
  status: 'concept' | 'built' | 'live'
  url?: string
}

export const projects: Project[] = [
  {
    id: 'devops-platform',
    name: 'Centralized DevOps Image Platform',
    stack: ['Azure DevOps', 'Docker', 'Terraform', 'CI/CD'],
    summary:
      'Enterprise DevOps platform for centralized image build and deployment — standardizing pipelines, governance, and self-service delivery.',
    learnings: [
      'Centralized image path reduces environment drift',
      'Platform product thinking for developer self-service',
      'IaC + policy guardrails as default paths',
    ],
    status: 'concept',
  },
  {
    id: 'cognitive-ai',
    name: 'Cognitive AI Accelerator',
    stack: ['OpenAI APIs', 'Python', 'REST', 'Prompt Engineering'],
    summary:
      'Cognizant accelerator: chat-based cognitive AI tool integrating OpenAI APIs for AI-assisted infrastructure guidance and deployment workflows.',
    learnings: [
      'OpenAI API integration as a reusable accelerator',
      'Bridging natural language to cloud / platform APIs',
      'Human-in-the-loop for production-safe paths',
    ],
    status: 'built',
  },
  {
    id: 'risk-analyzer',
    name: 'RiskAnalyzer',
    stack: ['OCR', 'GPT', 'Document AI'],
    summary:
      'AI-assisted document risk extraction using OCR and GPT models to identify and extract potential risks from documents.',
    learnings: [
      'OCR + LLM pipelines for unstructured docs',
      'Risk taxonomy design for extraction quality',
      'Explainability for compliance stakeholders',
    ],
    status: 'concept',
  },
  {
    id: 'yellowpages',
    name: 'YellowPages Skill Finder',
    stack: ['React', 'Node.js', 'MongoDB', 'Copilot', 'Cursor'],
    summary:
      'Internal talent discovery app for skills identification and collaboration — delivered with AI-assisted full-stack development.',
    learnings: [
      'Skills graph as a collaboration enabler',
      'AI tools accelerate React/Node delivery loops',
      'Internal product UX for busy engineers',
    ],
    status: 'live',
  },
  {
    id: 'ai-dev',
    name: 'AI-Assisted Engineering Lab',
    stack: ['Cursor', 'Copilot', 'Claude', 'Lovable', 'Bolt.new', 'Vite', 'Next.js'],
    summary:
      'Rapid prototyping and multi-cloud experiments leveraging AI coding tools to ship TypeScript, React, Vite, and Next.js solutions faster.',
    learnings: [
      'AI pair-programming compresses prototype cycles',
      'TypeScript + Vite/Next.js as preferred delivery stack',
      'Architecture ownership stays with the engineer',
    ],
    status: 'built',
  },
]

export const education = [
  {
    year: '2012',
    title: 'B.Sc. Hospitality Management',
    place: 'IHM Chennai',
  },
  {
    year: '2008',
    title: 'Higher Secondary',
    place: 'Sri Chaitanya Jr College, Visakhapatnam',
  },
]

export const personal = {
  dob: '12/09/1990',
  languages: ['Telugu', 'English', 'Hindi', 'Tamil'],
  address: 'Hyderabad',
}

export type MediaItem = {
  id: string
  src: string
  title: string
  caption: string
  featured?: boolean
}

/** Paths are relative to Vite `base` — use with `mediaUrl()` */
export const mediaItems: MediaItem[] = [
  {
    id: 'gwr-certificate',
    src: 'media/guinness-world-record.png',
    title: 'Guinness World Records Certificate',
    caption:
      'LANKA KARUN KANTH — Official Attempt medal & Guinness World Records certificate.',
    featured: true,
  },
]

export function mediaUrl(path: string) {
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\//, '')}`
}

export const terminalCommands: Record<
  string,
  { output: string[]; action?: string }
> = {
  help: {
    output: [
      'I can take you around this site:',
      '  whoami / about — profile',
      '  skills         — tech stack',
      '  experience     — career pipeline',
      '  ai             — AI lab',
      '  media          — certificates',
      '  projects       — live products',
      '  build          — share an idea',
      '  achieve        — awards',
      '  contact        — get in touch',
      '  deploy         — fun easter egg',
      '  clear / close  — reset or dismiss',
    ],
  },
  whoami: {
    output: [
      'Lanka Karun Kanth — Cloud & DevOps Architect.',
      'Taking you to About…',
    ],
    action: 'about',
  },
  about: {
    output: ['Opening profile…'],
    action: 'about',
  },
  skills: {
    output: ['Routing to skills…'],
    action: 'skills',
  },
  experience: {
    output: ['Opening career pipeline…'],
    action: 'pipeline',
  },
  ai: {
    output: ['Opening AI lab…'],
    action: 'ai',
  },
  media: {
    output: ['Opening media gallery…'],
    action: 'media',
  },
  projects: {
    output: ['Opening live products & projects…'],
    action: 'projects',
  },
  build: {
    output: ['Opening Build together — share your idea…'],
    action: 'build',
  },
  achieve: {
    output: ['Opening achievements…'],
    action: 'achievements',
  },
  contact: {
    output: [
      'email: lankakarunkanth@gmail.com',
      'Taking you to Contact…',
    ],
    action: 'contact',
  },
  deploy: {
    output: [
      '[✓] lint',
      '[✓] build',
      '[✓] security scan',
      '[✓] deploy → production',
      'All green. You’re already on the live site.',
    ],
  },
  clear: {
    output: [],
  },
}
