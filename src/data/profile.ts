export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export const PROFILE = {
  name: 'Rohit Kumar Singh',
  initials: 'RKS',
  avatar: '/profile.jpg',
  role: 'Senior Full Stack Engineer (MERN & AI)',
  secondaryRole: 'Associate Solution Architect',
  location: 'India',
  currentCompany: 'Deloitte South Asia LLP',
  currentTitle: 'Senior Consultant (Software Engineering)',
  experienceSpan: '13+ years',
  availabilityNote: 'Senior Consultant @ Deloitte · India',
  email: 'singh.rohit33178@gmail.com',
  whatsapp: '919953933178',
  phones: [
    { display: '+91 9953933178', href: 'tel:+919953933178' },
    { display: '+91 9508798191', href: 'tel:+919508798191' },
  ],
  socials: {
    github: {
      label: 'GitHub',
      handle: 'github.com/rohit33178',
      url: 'https://github.com/rohit33178',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/rohit-9953933178',
      url: 'https://linkedin.com/in/rohit-9953933178',
    },
  },
  summary:
    'Senior Full Stack Engineer with 13+ years of experience delivering SaaS applications and enterprise backend systems with Node.js, NestJS, React, TypeScript, GraphQL, MongoDB, and PostgreSQL. Cut manual onboarding work by over 60% through backend automation, and actively build AI agent workflows using the OpenAI Agents SDK, RAG, MCP, and Claude Code.',
  engineeringPrinciples: [
    {
      title: 'Automation before manual ops',
      detail: 'Replace repetitive onboarding and data-entry bottlenecks with resilient SQL pipelines, queues, and workflow automation.',
    },
    {
      title: 'Type-safe system boundaries',
      detail: 'Favor explicit contracts across TypeScript, GraphQL, NestJS, and structured agent tool schemas so failures surface early.',
    },
    {
      title: 'Human-in-the-loop AI safety',
      detail: 'Combine guardrails, scoped MCP tools, and explicit approval gates whenever AI agents touch sensitive backend operations.',
    },
  ],
} as const;

export const IMPACT_METRICS: MetricItem[] = [
  {
    value: '13+',
    label: 'Years Engineering',
    detail: 'SaaS, enterprise backends, MERN, and e-commerce systems since May 2013',
  },
  {
    value: '60%',
    label: 'Onboarding Effort Cut',
    detail: 'Backend automation at Deloitte using Express.js, PostgreSQL, and complex CTEs',
  },
  {
    value: '80%',
    label: 'Manual Data Entry Reduced',
    detail: 'Micro-SaaS workflows built with n8n and AI automation tools',
  },
  {
    value: '60–80%',
    label: 'Workflow Time Saved',
    detail: 'React interfaces and Zapier automation delivered for Omni.us onboarding',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Arts',
    institution: 'Lalit Narayan Mithila University Darbhanga',
    location: 'Madhubani, Bihar',
    year: '2012',
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: 'AI Tools and Claude Workshop',
    focus: 'Applied AI workflows & coding productivity',
  },
  {
    title: 'Generative AI for Beginners',
    focus: 'Foundations of LLMs, prompting & GenAI applications',
  },
] as const;
