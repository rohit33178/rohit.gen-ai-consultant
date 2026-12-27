import React from 'react';
import { PROFILE, CERTIFICATIONS, EDUCATION } from '../data/profile';
import { EXPERIENCE } from '../data/experience';
import { SKILL_GROUPS } from '../data/skills';
import { AI_HANDS_ON_HIGHLIGHTS } from '../data/architecture';
import { X, Printer, Mail, Phone } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 no-print">
      <div className="relative w-full max-w-4xl bg-surface-elevated rounded-2xl border border-line shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-line bg-surface-subtle shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-accent text-accent-ink uppercase">
              EXECUTIVE RESUME VIEW
            </span>
            <span className="text-xs text-ink-muted hidden sm:inline">
              Exact match to source document with printable formatting
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-ink hover:bg-accent-hover text-xs font-mono font-semibold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              PRINT / SAVE AS PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-line text-ink-muted hover:text-ink hover:bg-surface transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume Sheet */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-6 text-ink bg-white dark:bg-slate-950 font-sans text-sm leading-relaxed">
          {/* Resume Printable Header */}
          <div className="text-center space-y-2 border-b border-slate-200 dark:border-slate-800 pb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 uppercase">
              {PROFILE.name}
            </h1>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {PROFILE.role} | {PROFILE.secondaryRole}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-teal-600" />
                {PROFILE.email}
              </span>
              <span>|</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3 text-teal-600" />
                {PROFILE.phones.map((p) => p.display).join(' / ')}
              </span>
              <span>|</span>
              <span>{PROFILE.location}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-4 text-xs text-teal-700 dark:text-teal-400 font-mono pt-1">
              <a href={PROFILE.socials.linkedin.url} target="_blank" rel="noreferrer" className="hover:underline">
                {PROFILE.socials.linkedin.handle}
              </a>
              <span>|</span>
              <a href={PROFILE.socials.github.url} target="_blank" rel="noreferrer" className="hover:underline">
                {PROFILE.socials.github.handle}
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 border-b border-teal-200 dark:border-teal-900 pb-1">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {PROFILE.summary}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 border-b border-teal-200 dark:border-teal-900 pb-1">
              TECHNICAL SKILLS
            </h2>
            <div className="space-y-1.5 text-xs">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <span className="sm:col-span-3 font-semibold text-slate-900 dark:text-slate-200">
                    {group.title}:
                  </span>
                  <span className="sm:col-span-9 text-slate-700 dark:text-slate-300">
                    {group.items.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 border-b border-teal-200 dark:border-teal-900 pb-1">
              PROFESSIONAL EXPERIENCE
            </h2>

            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100">
                  <span>
                    {exp.company} <span className="font-normal text-slate-600 dark:text-slate-400">| {exp.role}</span>
                  </span>
                  <span className="font-mono text-xs text-teal-700 dark:text-teal-400 font-medium">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* AI Experience & Hands-On Work */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 border-b border-teal-200 dark:border-teal-900 pb-1">
              AI EXPERIENCE &amp; HANDS-ON WORK
            </h2>
            <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
              {AI_HANDS_ON_HIGHLIGHTS.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1.5">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 border-b border-teal-200 dark:border-teal-900 pb-1">
                EDUCATION
              </h2>
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="text-xs text-slate-700 dark:text-slate-300">
                  <div className="font-bold text-slate-900 dark:text-slate-100">{edu.degree}</div>
                  <div>
                    {edu.institution}, {edu.location} | <span className="font-mono">{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 border-b border-teal-200 dark:border-teal-900 pb-1">
                CERTIFICATIONS &amp; WORKSHOPS
              </h2>
              <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {CERTIFICATIONS.map((cert, idx) => (
                  <li key={idx}>{cert.title}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
