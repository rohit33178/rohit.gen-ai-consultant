export interface SelectedSystem {
  id: string;
  title: string;
  context: string;
  category: 'Enterprise' | 'Automation' | 'Platform' | 'AI Systems';
  impact?: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export const SELECTED_SYSTEMS: SelectedSystem[] = [
  {
    id: 'onboarding-cte-engine',
    title: 'Enterprise Onboarding Automation Engine',
    context: 'Deloitte South Asia LLP',
    category: 'Enterprise',
    impact: '60% onboarding effort reduced',
    description:
      'Replaced manual, multi-step onboarding tasks with structured backend automation powered by Express.js, PostgreSQL, and complex Common Table Expressions (CTEs).',
    highlights: [
      'Relational data transformations expressed cleanly via complex PostgreSQL CTEs.',
      'Deterministic backend orchestration eliminating repetitive manual intervention.',
    ],
    stack: ['Express.js', 'PostgreSQL', 'CTEs', 'Node.js'],
  },
  {
    id: 'micro-saas-ai-workflows',
    title: 'Micro-SaaS & AI Data Automation',
    context: 'Deloitte South Asia LLP',
    category: 'Automation',
    impact: '80% manual data entry reduced',
    description:
      'Built internal micro-SaaS utilities combining n8n workflows and AI automation tools to streamline intake, enrichment, and repetitive operational data entry.',
    highlights: [
      'Event-driven automation flows orchestrated through n8n.',
      'AI-assisted extraction and routing paired with reliable backend integrations.',
    ],
    stack: ['n8n', 'AI Automation', 'REST APIs', 'TypeScript'],
  },
  {
    id: 'value-access-drug-launch',
    title: 'International Value Access & Drug Launch',
    context: 'Deloitte · Analytics & Cognitive Consulting',
    category: 'Enterprise',
    description:
      'Contributed full-stack engineering capabilities to an enterprise application supporting international value access and drug launch workflows.',
    highlights: [
      'Delivered inside a cross-functional Analytics & Cognitive Consulting team.',
      'Focused on reliable backend integration and maintainable enterprise architecture.',
    ],
    stack: ['Enterprise Backend', 'Node.js', 'PostgreSQL', 'React.js'],
  },
  {
    id: 'omni-us-backend',
    title: 'Omni.us Scalable Backend & Queues',
    context: 'First Principles Management Pvt Ltd',
    category: 'Platform',
    impact: '60–80% onboarding work cut',
    description:
      'Engineered scalable GraphQL services, background job queues, React interfaces, and Zapier automation workflows supporting high-throughput SaaS onboarding.',
    highlights: [
      'Decoupled async workloads with Redis and BullMQ job processing.',
      'Typed GraphQL APIs built on NestJS and MongoDB.',
    ],
    stack: ['NestJS', 'GraphQL', 'MongoDB', 'Redis', 'BullMQ', 'Zapier'],
  },
  {
    id: 'ai-agent-architecture',
    title: 'Planner–Generator Agent Architecture',
    context: 'Hands-On AI Architecture Work',
    category: 'AI Systems',
    description:
      'Designed a TypeScript multi-agent architecture concept separating task planning from execution using OpenAI Agents SDK instructions, tools, handoffs, and guardrails.',
    highlights: [
      'Explicit planner and generator component boundaries for predictable reasoning.',
      'Explored MCP tools for backend ops with human-in-the-loop approval for sensitive actions.',
    ],
    stack: ['TypeScript', 'OpenAI Agents SDK', 'MCP', 'RAG', 'Guardrails'],
  },
  {
    id: 'crazy-for-study',
    title: 'Crazy for Study EdTech Platform',
    context: 'Acadecraft Inc',
    category: 'Platform',
    description:
      'Built customer-facing features across a production EdTech web platform using Next.js, Node.js, MongoDB, and AWS cloud infrastructure.',
    highlights: [
      'End-to-end feature delivery spanning SSR frontend and Node.js services.',
      'Deployed and maintained within an AWS + MongoDB stack.',
    ],
    stack: ['Next.js', 'Node.js', 'MongoDB', 'AWS'],
  },
];
