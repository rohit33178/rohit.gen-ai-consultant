import React from 'react';
import { Mail, Github, Linkedin, ShieldCheck, ArrowRight, Bot, Server, Cpu } from 'lucide-react';
import { PROFILE, IMPACT_METRICS } from '../data/profile';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  return (
    <section id="overview" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-line">
      {/* Background architectural grid line visual */}
      <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />

      <div className="max-w-content mx-auto px-4 sm:px-6 relative z-10 space-y-8">
        {/* Main Hero Row: Persona/Copy + Key Impact Aligned */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Main Hero Persona & Copy */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {/* Status & Credential Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-accent-soft text-accent border border-accent/20">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  Senior Consultant @ Deloitte
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-ink-muted bg-surface-subtle border border-line">
                  <Cpu className="w-3.5 h-3.5 text-accent" />
                  13+ Years Experience
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-ink-muted bg-surface-subtle border border-line">
                  <Bot className="w-3.5 h-3.5 text-indigo-500" />
                  OpenAI SDK · RAG · MCP
                </span>
              </div>

              {/* Main Headline with Portrait */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
                <div className="shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl p-1 bg-surface-elevated border border-line shadow-sm ring-1 ring-accent/15">
                    <img
                      src={PROFILE.avatar}
                      alt={`${PROFILE.name} — ${PROFILE.role}`}
                      width={128}
                      height={128}
                      className="w-full h-full rounded-xl object-cover object-top"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink font-sans">
                    {PROFILE.name}
                  </h1>
                  <p className="text-lg sm:text-xl md:text-2xl font-semibold text-accent leading-snug">
                    {PROFILE.role} <span className="text-ink-soft font-normal">| {PROFILE.secondaryRole}</span>
                  </p>
                </div>
              </div>

              {/* Summary */}
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-3xl">
                {PROFILE.summary}
              </p>

              {/* Quick CTAs & Contacts */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-accent text-accent-ink hover:bg-accent-hover transition-colors shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                  Get in Touch
                </a>

                <button
                  onClick={onOpenResumeModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border border-line text-ink bg-surface-elevated hover:bg-surface-subtle hover:border-line-strong transition-colors"
                >
                  Inspect Resume PDF
                  <ArrowRight className="w-4 h-4 text-accent" />
                </button>

                <div className="flex items-center gap-2 ml-1">
                  <a
                    href={PROFILE.socials.github.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub Profile"
                    className="p-2.5 rounded-lg border border-line text-ink-muted hover:text-ink hover:bg-surface-subtle transition-colors"
                    title="GitHub profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-2.5 rounded-lg border border-line text-ink-muted hover:text-ink hover:bg-surface-subtle transition-colors"
                    title="LinkedIn profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Engineering Principles */}
            <div className="pt-5 border-t border-line">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-ink-soft block mb-3">
                Architectural Operating Model
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PROFILE.engineeringPrinciples.map((principle) => (
                  <div
                    key={principle.title}
                    className="p-3.5 rounded-lg border border-line bg-surface-elevated/70 flex flex-col gap-1.5 h-full"
                  >
                    <div className="text-xs font-semibold text-ink flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" />
                      {principle.title}
                    </div>
                    <p className="text-xs text-ink-muted leading-normal">{principle.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Key Impact Highlights (aligned to full Hero height) */}
          <div className="lg:col-span-4 flex">
            <div className="card-surface p-5 rounded-xl flex flex-col justify-between w-full gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-line shrink-0">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-ink-soft">
                  Key Impact Highlights
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-soft text-accent border border-accent/20">
                  MEASURED
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-between gap-3">
                {IMPACT_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex-1 p-3.5 rounded-lg bg-surface-subtle border border-line/60 flex items-center gap-3"
                  >
                    <span className="text-xl font-bold font-mono tabular-nums text-accent w-20 shrink-0 leading-none">
                      {metric.value}
                    </span>
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-xs font-semibold text-ink leading-snug">{metric.label}</div>
                      <div className="text-xs text-ink-muted leading-snug">{metric.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Core Architecture Strip Below Hero */}
        <div className="p-5 sm:p-6 rounded-xl border border-line bg-surface-subtle/80 font-mono">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-line text-xs">
            <span className="flex items-center gap-2 font-bold uppercase tracking-wider text-ink">
              <Server className="w-4 h-4 text-accent" />
              Core Architecture
            </span>
            <span className="text-ink-soft">Node · Nest · React · AI</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-lg bg-surface-elevated border border-line space-y-1">
              <span className="text-[11px] uppercase tracking-wider text-ink-soft block">Backend</span>
              <span className="text-xs font-semibold text-ink block leading-relaxed">
                Node.js, NestJS, PostgreSQL, MongoDB
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-surface-elevated border border-line space-y-1">
              <span className="text-[11px] uppercase tracking-wider text-ink-soft block">Frontend</span>
              <span className="text-xs font-semibold text-ink block leading-relaxed">
                React.js, Next.js, TypeScript, SSE
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-surface-elevated border border-line space-y-1">
              <span className="text-[11px] uppercase tracking-wider text-ink-soft block">AI Workflows</span>
              <span className="text-xs font-semibold text-ink block leading-relaxed">
                OpenAI SDK, RAG, MCP, Claude Code
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-surface-elevated border border-line space-y-1">
              <span className="text-[11px] uppercase tracking-wider text-ink-soft block">Queues &amp; Async</span>
              <span className="text-xs font-semibold text-ink block leading-relaxed">
                BullMQ, Redis, n8n, Zapier
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
