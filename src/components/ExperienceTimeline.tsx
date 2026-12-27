import React from 'react';
import { EXPERIENCE } from '../data/experience';
import { Briefcase, Calendar, ChevronRight, Building2 } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-24 border-b border-line">
      <div className="max-w-content mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-soft text-accent border border-accent/20">
            <Briefcase className="w-3.5 h-3.5 text-accent" />
            PROFESSIONAL TIMELINE
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            13+ Years of Full-Stack &amp; Enterprise Solution Engineering
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Proven track record leading backend automation, micro-SaaS creation, EdTech systems, and enterprise cloud solutions across Deloitte, First Principles, and technology organizations.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8 relative">
          {/* Vertical Connecting Axis */}
          <div className="hidden md:block absolute left-8 top-6 bottom-6 w-0.5 bg-line" />

          {EXPERIENCE.map((exp) => (
            <div
              key={exp.id}
              className={`relative grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8 rounded-xl card-surface transition-all ${
                exp.current ? 'border-accent/40 shadow-sm' : ''
              }`}
            >
              {/* Timeline marker for desktop */}
              <div className="hidden md:flex absolute -left-3 top-8 w-6 h-6 rounded-full bg-surface-elevated border-2 border-accent items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-accent" />
              </div>

              {/* Left Column: Organization & Period */}
              <div className="md:col-span-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-accent-soft text-accent border border-accent/20 flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" />
                    {exp.period}
                  </span>
                  {exp.current && (
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                      PRESENT
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-ink leading-snug">{exp.company}</h3>
                  <p className="text-sm font-semibold text-accent leading-tight">{exp.role}</p>
                  {exp.division && (
                    <p className="text-xs font-mono text-ink-soft flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-accent shrink-0" />
                      {exp.division}
                    </p>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{exp.summary}</p>
              </div>

              {/* Right Column: Highlights & Stack */}
              <div className="md:col-span-8 space-y-5 border-t md:border-t-0 md:border-l border-line pt-4 md:pt-0 md:pl-6">
                <div className="space-y-2.5">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-ink-soft block">
                    Key Accomplishments &amp; Deliverables
                  </span>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-ink-muted flex items-start gap-2.5 leading-relaxed">
                        <ChevronRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sub-companies if earlier roles */}
                {exp.subCompanies && exp.subCompanies.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-line/60">
                    <span className="text-[11px] font-mono text-ink-soft block">
                      Organizations Served (2013–2021):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.subCompanies.map((name) => (
                        <span
                          key={name}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-subtle text-ink-muted border border-line"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Stack Chips */}
                <div className="pt-3 border-t border-line/60 space-y-2">
                  <span className="text-[11px] font-mono font-semibold text-ink-soft block">
                    Technologies Delivered:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-surface-subtle text-ink font-medium border border-line"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
