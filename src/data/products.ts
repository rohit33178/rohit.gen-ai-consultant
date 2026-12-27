export interface ShowcaseProduct {
  id: string;
  name: string;
  domain?: string;
  url?: string;
  badge: string;
  buildType: 'Lovable · No-Code' | 'Full-Stack SaaS';
  relationship: 'Self Product' | 'With First Principles' | 'Game';
  tagline: string;
  description: string;
  tags: string[];
  icon: 'users' | 'book' | 'layers' | 'gamepad';
}

export interface GitHubRepoHighlight {
  name: string;
  url: string;
  liveUrl?: string;
  language?: string;
  description: string;
  updated: string;
}

export const PRODUCT_SHOWCASE: ShowcaseProduct[] = [
  {
    id: 'gramsabhasatsang',
    name: 'Gram Sabha Satsang',
    domain: 'gramsabhasatsang.com',
    url: 'https://gramsabhasatsang.com',
    badge: 'Self Product',
    buildType: 'Lovable · No-Code',
    relationship: 'Self Product',
    tagline: 'Samaj · Gaon ka Video, Baithak aur Manch',
    description:
      'A community platform built with Lovable bringing mobile-number login, group video calls with recording, a social wall for photos and reels, and Gram Sabha Baithak together in one place.',
    tags: ['Lovable', 'No-Code', 'Community', 'Video Calls', 'Social Wall'],
    icon: 'users',
  },
  {
    id: 'bhartiyarupya',
    name: 'Bhartiya Rupya',
    domain: 'bhartiyarupya.com',
    url: 'https://bhartiyarupya.com',
    badge: 'Self Product',
    buildType: 'Lovable · No-Code',
    relationship: 'Self Product',
    tagline: 'Book Order & Financial Awareness Platform',
    description:
      'A self-product website built with Lovable for ordering books and sharing educational resources on Reserve Bank Notes in India and the 1 INR = 0.7776g 24K gold standard concept.',
    tags: ['Lovable', 'No-Code', 'Book Orders', 'Web Platform'],
    icon: 'book',
  },
  {
    id: 'omni-us',
    name: 'Omni.us',
    domain: 'omni.us',
    url: 'https://omni.us',
    badge: 'With First Principles',
    buildType: 'Full-Stack SaaS',
    relationship: 'With First Principles',
    tagline: 'Omni-Channel Outreach System',
    description:
      'Delivered with First Principles Management Pvt Ltd. Built scalable backend services with NestJS, GraphQL, MongoDB, Redis, and BullMQ alongside React interfaces and Zapier workflows that cut manual onboarding work by 60–80%.',
    tags: ['First Principles', 'NestJS', 'GraphQL', 'MongoDB', 'Redis', 'BullMQ'],
    icon: 'layers',
  },
  {
    id: 'tash-club',
    name: 'Tash Club',
    badge: 'Game',
    buildType: 'Lovable · No-Code',
    relationship: 'Game',
    tagline: 'Interactive Card Game',
    description:
      'A card game project created via Lovable using a no-code, AI-assisted build workflow to rapidly prototype and showcase interactive gameplay.',
    tags: ['Lovable', 'No-Code', 'Card Game', 'Interactive'],
    icon: 'gamepad',
  },
];

export const PUBLIC_GITHUB_REPOS: GitHubRepoHighlight[] = [
  {
    name: 'rohit.gen-ai-consultant',
    url: 'https://github.com/rohit33178/rohit.gen-ai-consultant',
    description:
      'Helping businesses go digital, automate operations, and turn traditional processes into intelligent AI workflows.',
    updated: '2026',
  },
  {
    name: 'gen-ai-basic-intro',
    url: 'https://github.com/rohit33178/gen-ai-basic-intro',
    language: 'JavaScript',
    description: 'Introductory Generative AI examples built with Gemini.',
    updated: '2025',
  },
  {
    name: 'deno-todo',
    url: 'https://github.com/rohit33178/deno-todo',
    language: 'TypeScript',
    description: 'Deno-based todo application using PostgreSQL with Prisma ORM.',
    updated: '2024',
  },
  {
    name: 'tech-lead',
    url: 'https://github.com/rohit33178/tech-lead',
    language: 'PLpgSQL',
    description: 'PostgreSQL / PL/pgSQL database engineering repository.',
    updated: '2025',
  },
  {
    name: 'TasksLists',
    url: 'https://github.com/rohit33178/TasksLists',
    liveUrl: 'https://replit.com/@singhrohit33178/TasksLists',
    language: 'JavaScript',
    description: 'Task list application with Replit deployment link.',
    updated: '2025',
  },
  {
    name: 'react-redux-toolkit',
    url: 'https://github.com/rohit33178/react-redux-toolkit',
    language: 'JavaScript',
    description: 'State management project built with React and Redux Toolkit.',
    updated: '2023',
  },
];
