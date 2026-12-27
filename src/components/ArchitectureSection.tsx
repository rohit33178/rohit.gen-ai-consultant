import React, { useState } from 'react';
import { ARCHITECTURE_BLUEPRINTS, AI_HANDS_ON_HIGHLIGHTS } from '../data/architecture';
import { Bot, ArrowRight, Layers, CheckCircle2, Sparkles } from 'lucide-react';

export const ArchitectureSection: React.FC = () => {
  const [activeBlueprintId, setActiveBlueprintId] = useState<string>(ARCHITECTURE_BLUEPRINTS[0].id);

  const activeBlueprint =
    ARCHITECTURE_BLUEPRINTS.find((bp) => bp.id === activeBlueprintId) || ARCHITECTURE_BLUEPRINTS[0];

  return (
    <section id="architecture" className="py-16 md:py-24 border-b border-line bg-surface-subtle/50">
      <div className="max-w-content mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-soft text-accent border border-accent/20">
            <Bot className="w-3.5 h-3.5 text-accent" />
            AI &amp; AGENT ARCHITECTURE HANDS-ON
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            AI Agent Workflows &amp; Enterprise System Blueprints
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Hands-on work developing multi-agent systems with the OpenAI Agents SDK, Model Context Protocol (MCP) integrations with human-in-the-loop controls, and production backend automation pipelines.
          </p>
        </div>

        {/* AI Hands-On Key Capabilities Banner */}
        <div className="card-surface p-6 rounded-xl border-l-4 border-l-accent space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-ink flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              Applied AI Engineering Practices
            </h3>
            <span className="text-xs font-mono text-ink-soft">OpenAI Agents SDK · Claude Code · MCP</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {AI_HANDS_ON_HIGHLIGHTS.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-subtle/70 border border-line/60">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-ink-muted leading-snug">{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Blueprint Selector & Diagram */}
        <div className="space-y-6">
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-line pb-3">
            {ARCHITECTURE_BLUEPRINTS.map((bp) => {
              const isActive = bp.id === activeBlueprintId;
              return (
                <button
                  key={bp.id}
                  onClick={() => setActiveBlueprintId(bp.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-mono font-semibold transition-all ${
                    isActive
                      ? 'bg-accent text-accent-ink shadow-sm'
                      : 'bg-surface-elevated text-ink-muted hover:text-ink hover:bg-surface border border-line'
                  }`}
                >
                  {bp.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Blueprint Display Card */}
          <div className="card-surface p-6 sm:p-8 rounded-xl space-y-8">
            {/* Blueprint Meta */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-line pb-6">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-ink flex items-center gap-2">
                  <Layers className="w-5 h-5 text-accent" />
                  {activeBlueprint.title}
                </h3>
                <p className="text-sm text-ink-muted max-w-2xl">{activeBlueprint.summary}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block px-3 py-1 rounded bg-surface-subtle border border-line font-mono text-xs text-ink-soft">
                  {activeBlueprint.sourceNote}
                </span>
              </div>
            </div>

            {/* Visual Step Pipeline Flow */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-ink-soft block">
                System Data Flow &amp; Responsibilities
              </span>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                {activeBlueprint.nodes.map((node, index) => (
                  <div key={node.id} className="relative flex flex-col justify-between p-4 rounded-xl border border-line bg-surface-subtle/80 hover:border-accent/40 transition-colors space-y-4">
                    {/* Node Header */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-accent px-2 py-0.5 rounded bg-accent-soft">
                          STEP {node.step}
                        </span>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                            node.layer === 'Safety'
                              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                              : node.layer === 'Orchestration'
                              ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20'
                              : 'bg-surface-elevated text-ink-soft border-line'
                          }`}
                        >
                          {node.layer}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-ink leading-tight">{node.title}</h4>
                      <div className="text-xs text-ink-soft font-mono">{node.subtitle}</div>
                    </div>

                    {/* Role & Details */}
                    <div className="space-y-3 pt-2 border-t border-line/60">
                      <p className="text-xs text-ink-muted leading-relaxed">{node.role}</p>
                      <ul className="space-y-1">
                        {node.details.map((detail, idx) => (
                          <li key={idx} className="text-[11px] text-ink-muted flex items-start gap-1.5">
                            <span className="text-accent text-xs font-bold leading-tight">›</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="pt-2 border-t border-line/60 flex flex-wrap gap-1">
                      {node.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] font-mono rounded bg-surface-elevated text-ink-muted border border-line"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Desktop Step Flow Arrow */}
                    {index < activeBlueprint.nodes.length - 1 && (
                      <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                        <div className="w-6 h-6 rounded-full bg-surface-elevated border border-line flex items-center justify-center text-accent shadow-xs">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
