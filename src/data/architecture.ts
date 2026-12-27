export interface ArchitectureNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  layer: 'Client' | 'Orchestration' | 'Safety' | 'Execution' | 'Data';
  role: string;
  details: string[];
  technologies: string[];
}

export interface ArchitectureBlueprint {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  sourceNote: string;
  nodes: ArchitectureNode[];
}

export const AI_HANDS_ON_HIGHLIGHTS = [
  'Build AI agents with the OpenAI Agents SDK using instructions, tools, handoffs, guardrails, and multi-agent workflows.',
  'Use Claude Code daily for coding, debugging, and structured refactoring across TypeScript and backend codebases.',
  'Designed a TypeScript agent architecture concept with dedicated planner and generator components.',
  'Explored MCP tools for backend operations, enforcing human-in-the-loop approval for sensitive actions.',
] as const;

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'planner-generator',
    tabLabel: 'Planner–Generator Agents',
    title: 'TypeScript Planner–Generator Multi-Agent Architecture',
    summary:
      'Separates goal decomposition from execution so multi-step AI workflows stay observable, bounded, and easier to debug than monolithic prompts.',
    sourceNote: 'Based on hands-on TypeScript concept & OpenAI Agents SDK work',
    nodes: [
      {
        id: 'pg-intake',
        step: '01',
        title: 'Task Intake',
        subtitle: 'Instructions & Context',
        layer: 'Client',
        role: 'Normalizes user intent, session state, and grounded context before invoking agent orchestration.',
        details: [
          'Pairs system instructions with structured input schemas.',
          'Optionally enriches prompts via RAG / Atlas Vector Search.',
        ],
        technologies: ['TypeScript', 'Prompt Engineering', 'RAG'],
      },
      {
        id: 'pg-planner',
        step: '02',
        title: 'Planner Agent',
        subtitle: 'Decomposition & Handoffs',
        layer: 'Orchestration',
        role: 'Breaks high-level goals into explicit, ordered steps and routes subtasks to specialized agents via handoffs.',
        details: [
          'Decouples strategic sequencing from tool side-effects.',
          'Produces inspectable step plans before execution runs.',
        ],
        technologies: ['OpenAI Agents SDK', 'Handoffs', 'Multi-agent Workflows'],
      },
      {
        id: 'pg-guardrails',
        step: '03',
        title: 'Guardrails Gate',
        subtitle: 'Policy & Schema Checks',
        layer: 'Safety',
        role: 'Validates inputs, outputs, and requested tool arguments against safety boundaries before side-effects occur.',
        details: [
          'Prevents malformed tool payloads or out-of-scope operations.',
          'Keeps agent transitions deterministic and auditable.',
        ],
        technologies: ['Guardrails', 'Schema Validation', 'TypeScript'],
      },
      {
        id: 'pg-generator',
        step: '04',
        title: 'Generator Agent',
        subtitle: 'Tool Calling & Synthesis',
        layer: 'Execution',
        role: 'Executes scoped tools to draft code, structured responses, or workflow outputs, returning verified artifacts.',
        details: [
          'Invokes typed function/tool calls against external APIs.',
          'Streams incremental status updates to the frontend via SSE.',
        ],
        technologies: ['Tool Calling', 'OpenAI', 'Claude', 'Gemini', 'SSE'],
      },
    ],
  },
  {
    id: 'mcp-hitl',
    tabLabel: 'MCP + Human-in-the-Loop',
    title: 'Safe Backend Operations via MCP with Approval Gates',
    summary:
      'Exposes backend capabilities to AI agents through Model Context Protocol (MCP) tools while requiring explicit human confirmation for sensitive mutations.',
    sourceNote: 'Based on hands-on MCP backend operations exploration',
    nodes: [
      {
        id: 'mcp-agent',
        step: '01',
        title: 'AI Client / Agent',
        subtitle: 'Intent & Tool Selection',
        layer: 'Client',
        role: 'Discovers available MCP tools and proposes parameterized operations to satisfy a backend engineering task.',
        details: [
          'Operates against declared MCP tool contracts.',
          'Works cleanly with developer tools like Claude Code and Cursor.',
        ],
        technologies: ['MCP', 'Claude Code', 'OpenAI Agents SDK'],
      },
      {
        id: 'mcp-classifier',
        step: '02',
        title: 'MCP Tool Server',
        subtitle: 'Risk Classification',
        layer: 'Safety',
        role: 'Inspects requested backend actions and distinguishes read-only lookups from state-changing or sensitive mutations.',
        details: [
          'Read-only queries execute immediately with strict scoping.',
          'Write or destructive operations pause for explicit operator approval.',
        ],
        technologies: ['Node.js', 'TypeScript', 'MCP Protocol'],
      },
      {
        id: 'mcp-hitl',
        step: '03',
        title: 'Human Approval',
        subtitle: 'HITL Review Gate',
        layer: 'Orchestration',
        role: 'Presents the exact action payload, target record, and impact summary to a human reviewer before execution proceeds.',
        details: [
          'Blocks unintended mutations during autonomous agent runs.',
          'Enables auditability for enterprise backend workflows.',
        ],
        technologies: ['Human-in-the-Loop', 'Guardrails', 'Audit Logs'],
      },
      {
        id: 'mcp-backend',
        step: '04',
        title: 'Backend & Stores',
        subtitle: 'APIs & Persistence',
        layer: 'Data',
        role: 'Executes approved operations against REST/GraphQL services, PostgreSQL, or MongoDB with transactional guarantees.',
        details: [
          'Reuses existing NestJS / Express service validation logic.',
          'Supports relational CTE updates and document persistence.',
        ],
        technologies: ['NestJS', 'Express.js', 'PostgreSQL', 'MongoDB'],
      },
    ],
  },
  {
    id: 'enterprise-automation',
    tabLabel: 'Backend & SaaS Automation',
    title: 'Enterprise Onboarding & Async Automation Pipeline',
    summary:
      'Production-proven pattern used to eliminate 60–80% of manual onboarding and data-entry work across SaaS and consulting engagements.',
    sourceNote: 'Based on production delivery at Deloitte & Omni.us',
    nodes: [
      {
        id: 'ea-ui',
        step: '01',
        title: 'Web Interface',
        subtitle: 'React / Next.js',
        layer: 'Client',
        role: 'Captures structured onboarding inputs and surfaces real-time workflow status back to operations teams.',
        details: [
          'Built with React, Next.js, TypeScript, and Redux Toolkit.',
          'Integrates cleanly with SSE for live progress updates.',
        ],
        technologies: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit'],
      },
      {
        id: 'ea-api',
        step: '02',
        title: 'API Layer',
        subtitle: 'NestJS / Express / GraphQL',
        layer: 'Orchestration',
        role: 'Validates domain rules, exposes REST or GraphQL contracts, and dispatches heavy tasks off the request thread.',
        details: [
          'Express.js services for Deloitte onboarding automation.',
          'NestJS + GraphQL services powering Omni.us.',
        ],
        technologies: ['NestJS', 'Express.js', 'GraphQL', 'REST APIs'],
      },
      {
        id: 'ea-queue',
        step: '03',
        title: 'Queues & Workflows',
        subtitle: 'BullMQ, Redis, n8n, Zapier',
        layer: 'Execution',
        role: 'Processes asynchronous onboarding jobs, third-party syncs, and AI-assisted micro-SaaS automations reliably.',
        details: [
          'BullMQ + Redis decouple retries and long-running work.',
          'n8n and Zapier cut manual data entry by up to 80%.',
        ],
        technologies: ['Redis', 'BullMQ', 'n8n', 'Zapier'],
      },
      {
        id: 'ea-db',
        step: '04',
        title: 'Data Layer',
        subtitle: 'PostgreSQL CTEs & MongoDB',
        layer: 'Data',
        role: 'Persists normalized enterprise records and performs complex set-based transformations close to the data.',
        details: [
          'Complex PostgreSQL CTEs streamline onboarding effort by 60%.',
          'MongoDB + Atlas Vector Search for flexible SaaS and RAG workloads.',
        ],
        technologies: ['PostgreSQL', 'Complex CTEs', 'MongoDB', 'Atlas Vector Search'],
      },
    ],
  },
];
