export type SkillDomainId =
  | 'all'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'ai'
  | 'cloud'
  | 'tooling';

export interface SkillGroup {
  id: Exclude<SkillDomainId, 'all'>;
  title: string;
  subtitle: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive SaaS UIs & real-time streaming',
    items: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'SSE'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, microservices & async job queues',
    items: ['Node.js', 'NestJS', 'Express.js', 'REST APIs', 'GraphQL', 'Microservices', 'Redis', 'BullMQ'],
  },
  {
    id: 'databases',
    title: 'Databases & Search',
    subtitle: 'Relational, document & vector persistence',
    items: ['MongoDB', 'Mongoose', 'Atlas Vector Search', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'ai',
    title: 'AI Tools & Agent Systems',
    subtitle: 'Multi-agent orchestration, RAG & MCP',
    items: [
      'OpenAI Agents SDK',
      'OpenAI',
      'Claude',
      'Gemini',
      'Prompt Engineering',
      'Tool Calling',
      'RAG',
      'MCP',
      'Multi-agent Workflows',
      'n8n',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'Deployment, containers & CI/CD automation',
    items: ['AWS', 'Azure', 'Docker', 'Vercel', 'CI/CD (GitHub Actions)', 'Git', 'Linux'],
  },
  {
    id: 'tooling',
    title: 'Coding Tools & IDEs',
    subtitle: 'AI-assisted engineering & refactoring',
    items: ['Claude Code', 'VS Code', 'Cursor', 'Antigravity'],
  },
];

export const SKILL_FILTERS: { id: SkillDomainId; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'databases', label: 'Databases' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'tooling', label: 'Tooling' },
];
