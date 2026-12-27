import React, { useState } from 'react';
import { SKILL_GROUPS, SKILL_FILTERS, SkillDomainId } from '../data/skills';
import { EDUCATION, CERTIFICATIONS } from '../data/profile';
import { Wrench, CheckCircle2, GraduationCap, Award, Search } from 'lucide-react';

export const SkillsMatrix: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<SkillDomainId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGroups = SKILL_GROUPS.filter((group) => {
    const matchesDomain = selectedDomain === 'all' || group.id === selectedDomain;
    const matchesSearch =
      searchQuery.trim() === '' ||
      group.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.items.some((item) => item.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDomain && matchesSearch;
  });

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-line bg-surface-subtle/40">
      <div className="max-w-content mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-soft text-accent border border-accent/20">
            <Wrench className="w-3.5 h-3.5 text-accent" />
            TECHNICAL CAPABILITIES
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Core Skill Domains &amp; Technology Stack
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Full-stack engineering expertise across modern frontend frameworks, scalable backend microservices, relational/document/vector databases, and AI agent frameworks.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-line pb-4">
          {/* Domain Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {SKILL_FILTERS.map((filter) => {
              const isActive = selectedDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  onClick={() => setSelectedDomain(filter.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                    isActive
                      ? 'bg-accent text-accent-ink shadow-sm'
                      : 'bg-surface-elevated text-ink-muted hover:text-ink border border-line'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-ink-soft absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search skill (e.g. NestJS, RAG)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs font-mono rounded-lg border border-line bg-surface-elevated text-ink placeholder:text-ink-soft focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className="card-surface p-6 rounded-xl space-y-4 hover:border-accent/40 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-ink">{group.title}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent-soft text-accent uppercase font-bold">
                    {group.id}
                  </span>
                </div>
                <p className="text-xs text-ink-muted">{group.subtitle}</p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-line/60">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-medium bg-surface-subtle text-ink border border-line hover:border-accent/30 transition-colors"
                  >
                    <CheckCircle2 className="w-3 h-3 text-accent shrink-0" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Certifications Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-line">
          {/* Education Card */}
          <div className="card-surface p-6 rounded-xl space-y-4">
            <div className="flex items-center gap-2 text-ink border-b border-line pb-3">
              <GraduationCap className="w-5 h-5 text-accent" />
              <h3 className="font-bold text-base">Education</h3>
            </div>
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-ink">{edu.degree}</span>
                  <span className="text-xs font-mono text-accent font-semibold px-2 py-0.5 rounded bg-accent-soft">
                    {edu.year}
                  </span>
                </div>
                <div className="text-xs text-ink-muted">{edu.institution}</div>
                <div className="text-xs text-ink-soft">{edu.location}</div>
              </div>
            ))}
          </div>

          {/* Certifications Card */}
          <div className="card-surface p-6 rounded-xl space-y-4">
            <div className="flex items-center gap-2 text-ink border-b border-line pb-3">
              <Award className="w-5 h-5 text-accent" />
              <h3 className="font-bold text-base">Certifications &amp; Workshops</h3>
            </div>
            <div className="space-y-3">
              {CERTIFICATIONS.map((cert, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-surface-subtle border border-line space-y-0.5">
                  <div className="text-xs font-bold text-ink">{cert.title}</div>
                  <div className="text-xs text-ink-muted">{cert.focus}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
