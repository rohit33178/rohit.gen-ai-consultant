import React from 'react';
import {
  Sparkles,
  ExternalLink,
  Github,
  Users,
  BookOpen,
  Layers,
  Gamepad2,
  GitBranch,
  ArrowUpRight,
} from 'lucide-react';
import { PRODUCT_SHOWCASE, PUBLIC_GITHUB_REPOS, ShowcaseProduct } from '../data/products';
import { PROFILE } from '../data/profile';

const iconMap: Record<ShowcaseProduct['icon'], React.ReactNode> = {
  users: <Users className="w-5 h-5 text-accent" />,
  book: <BookOpen className="w-5 h-5 text-accent" />,
  layers: <Layers className="w-5 h-5 text-accent" />,
  gamepad: <Gamepad2 className="w-5 h-5 text-accent" />,
};

export const ProductShowcase: React.FC = () => {
  return (
    <section id="showcase" className="py-16 md:py-24 border-b border-line bg-surface-subtle/30">
      <div className="max-w-content mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-soft text-accent border border-accent/20">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              PRODUCTS &amp; NO-CODE BUILDS
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Live Products, Lovable Builds &amp; GitHub Showcase
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Self-products and interactive apps shipped rapidly using Lovable (no-code), SaaS work built with First Principles, and selected public repositories from GitHub.
            </p>
          </div>

          <a
            href={`${PROFILE.socials.github.url}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-semibold rounded-lg border border-line bg-surface-elevated text-ink hover:border-accent hover:text-accent transition-colors self-start md:self-auto shrink-0"
          >
            <Github className="w-4 h-4" />
            github.com/rohit33178
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 4 Featured Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCT_SHOWCASE.map((product) => (
            <div
              key={product.id}
              className="card-surface p-6 rounded-xl flex flex-col justify-between space-y-5 hover:border-accent/40 transition-all group"
            >
              <div className="space-y-4">
                {/* Top Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-lg bg-accent-soft border border-accent/20 flex items-center justify-center shrink-0">
                      {iconMap[product.icon]}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-ink group-hover:text-accent transition-colors leading-tight">
                        {product.name}
                      </h3>
                      {product.domain ? (
                        <span className="text-xs font-mono text-ink-soft">{product.domain}</span>
                      ) : (
                        <span className="text-xs font-mono text-ink-soft">{product.tagline}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-surface-subtle text-ink-soft border border-line">
                      {product.badge}
                    </span>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-accent-soft text-accent border border-accent/20">
                      {product.buildType}
                    </span>
                  </div>
                </div>

                {/* Tagline & Description */}
                <div className="space-y-1.5">
                  {product.domain && (
                    <p className="text-xs font-medium text-accent">{product.tagline}</p>
                  )}
                  <p className="text-sm text-ink-muted leading-relaxed">{product.description}</p>
                </div>
              </div>

              {/* Footer: Tags + Action Link */}
              <div className="pt-4 border-t border-line/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-subtle text-ink-muted border border-line"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {product.url ? (
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-accent hover:text-accent-hover transition-colors shrink-0"
                  >
                    Visit Site
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-soft shrink-0">
                    <Sparkles className="w-3 h-3 text-accent" />
                    Lovable Project
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Public GitHub Repositories Strip */}
        <div className="space-y-5 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-accent" />
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-ink">
                Selected Public Repositories (@rohit33178)
              </h3>
            </div>
            <a
              href={`${PROFILE.socials.github.url}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono text-accent hover:underline flex items-center gap-1"
            >
              Browse all public repos
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PUBLIC_GITHUB_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-xl border border-line bg-surface-elevated hover:border-accent/50 transition-all flex flex-col justify-between space-y-2.5 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-ink group-hover:text-accent transition-colors truncate">
                      {repo.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-ink-soft group-hover:text-accent shrink-0 transition-colors" />
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed">{repo.description}</p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-ink-soft pt-1">
                  <span>{repo.language ?? 'AI / Consulting'}</span>
                  <span>{repo.updated}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
