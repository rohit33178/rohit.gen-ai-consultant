import React from 'react';
import { SELECTED_SYSTEMS } from '../data/systems';
import { Code2, Building } from 'lucide-react';

export const FeaturedProjects: React.FC = () => {
  return (
    <section id="projects" className="py-16 md:py-24 border-b border-line">
      <div className="max-w-content mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-soft text-accent border border-accent/20">
            <Code2 className="w-3.5 h-3.5 text-accent" />
            FEATURED SYSTEMS &amp; IMPLEMENTATIONS
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Key Architecture &amp; System Deliverables
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            High-impact systems built across enterprise consulting, SaaS platforms, micro-SaaS automations, and AI agent research architectures.
          </p>
        </div>

        {/* System Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SELECTED_SYSTEMS.map((system) => (
            <div
              key={system.id}
              className="card-surface p-6 rounded-xl flex flex-col justify-between space-y-5 hover:border-accent/40 transition-all group"
            >
              <div className="space-y-3">
                {/* System Category & Impact */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-subtle text-ink-soft uppercase font-bold border border-line">
                    {system.category}
                  </span>
                  {system.impact && (
                    <span className="text-xs font-mono font-bold text-accent px-2 py-0.5 rounded bg-accent-soft">
                      {system.impact}
                    </span>
                  )}
                </div>

                {/* Title & Context */}
                <div className="space-y-1">
                  <h3 className="font-bold text-base text-ink group-hover:text-accent transition-colors leading-snug">
                    {system.title}
                  </h3>
                  <div className="text-xs font-mono text-ink-soft flex items-center gap-1">
                    <Building className="w-3.5 h-3.5 text-accent shrink-0" />
                    {system.context}
                  </div>
                </div>

                <p className="text-xs text-ink-muted leading-relaxed">{system.description}</p>

                {/* Highlights */}
                <div className="space-y-1.5 pt-2 border-t border-line/60">
                  {system.highlights.map((item, idx) => (
                    <div key={idx} className="text-xs text-ink-muted flex items-start gap-1.5">
                      <span className="text-accent text-xs font-bold leading-tight">›</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-3 border-t border-line/60 flex flex-wrap gap-1.5">
                {system.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-surface-subtle text-ink-muted border border-line"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
