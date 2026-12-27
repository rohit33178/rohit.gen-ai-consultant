export interface ExperienceRole {
  id: string;
  company: string;
  role: string;
  period: string;
  durationHint?: string;
  current?: boolean;
  division?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  subCompanies?: string[];
}

export const EXPERIENCE: ExperienceRole[] = [
  {
    id: 'deloitte',
    company: 'Deloitte South Asia LLP',
    role: 'Senior Consultant (Software Engineering)',
    division: 'Analytics & Cognitive Consulting',
    period: 'Sep 2023 – Present',
    current: true,
    summary:
      'Leading backend automation, micro-SaaS AI tooling, and enterprise analytics application engineering inside Analytics & Cognitive Consulting.',
    highlights: [
      'Built backend automation using Express.js, PostgreSQL, and complex CTEs, reducing onboarding effort by 60%.',
      'Developed micro-SaaS solutions with n8n and AI automation tools, reducing manual data entry by 80%.',
      'Contributed to an International Value Access and Drug Launch application within Analytics & Cognitive Consulting.',
    ],
    stack: ['Express.js', 'PostgreSQL', 'Complex CTEs', 'n8n', 'AI Automation', 'Micro-SaaS'],
  },
  {
    id: 'first-principles',
    company: 'First Principles Management Pvt Ltd',
    role: 'Software Engineer (MERN Stack)',
    division: 'Omni.us Platform',
    period: 'Sep 2021 – Sep 2023',
    summary:
      'Architected scalable backend services and onboarding automation workflows for the Omni.us SaaS platform.',
    highlights: [
      'Built scalable backend services for Omni.us using NestJS, GraphQL, MongoDB, Redis, and BullMQ.',
      'Developed React interfaces and Zapier automation workflows, reducing manual onboarding work by 60–80%.',
    ],
    stack: ['NestJS', 'GraphQL', 'MongoDB', 'Redis', 'BullMQ', 'React.js', 'Zapier'],
  },
  {
    id: 'acadecraft',
    company: 'Acadecraft Inc',
    role: 'Software Developer (MERN Stack)',
    division: 'Crazy for Study',
    period: 'Feb 2021 – Sep 2021',
    summary:
      'Engineered full-stack product features for the Crazy for Study EdTech platform deployed on AWS.',
    highlights: [
      'Developed features for the Crazy for Study platform using Node.js, Next.js, MongoDB, and AWS.',
    ],
    stack: ['Node.js', 'Next.js', 'MongoDB', 'AWS'],
  },
  {
    id: 'earlier-roles',
    company: 'Earlier Roles',
    role: 'Software Developer',
    period: 'May 2013 – Feb 2021',
    summary:
      'Nearly eight years delivering MERN, PHP, and e-commerce applications across five engineering organizations.',
    highlights: [
      'Built MERN, PHP, and e-commerce applications at Kikai Technologies, Support Soft, Eutaxy Technologies, Dial Port Solutions, and Tech Matrix Solutions.',
    ],
    stack: ['MERN', 'PHP', 'E-commerce', 'REST APIs', 'MySQL'],
    subCompanies: [
      'Kikai Technologies',
      'Support Soft',
      'Eutaxy Technologies',
      'Dial Port Solutions',
      'Tech Matrix Solutions',
    ],
  },
];
