import React, { useState, useEffect } from 'react';
import { Sun, Moon, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface HeaderProps {
  onOpenResumeModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenResumeModal }) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('rks-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('rks-theme', 'light');
    }
  };

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'AI & Systems', href: '#architecture' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Systems', href: '#projects' },
    { label: 'Projects', href: '#showcase' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-surface/90 dark:bg-surface/90 backdrop-blur-md border-b border-line shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-content mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand identity */}
        <a
          href="#overview"
          className="group flex items-center gap-3 font-mono text-sm tracking-tight text-ink hover:text-accent transition-colors"
        >
          <div className="w-9 h-9 rounded-lg bg-surface-elevated border border-line overflow-hidden shadow-sm group-hover:border-accent transition-colors shrink-0">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width={36}
              height={36}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-ink group-hover:text-accent transition-colors text-base leading-tight">
              {PROFILE.name}
            </span>
            <span className="text-xs text-ink-muted font-normal flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {PROFILE.currentCompany}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-ink-muted">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-md hover:text-ink hover:bg-surface-subtle transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle light/dark theme"
            className="p-2 rounded-md border border-line text-ink-muted hover:text-ink hover:bg-surface-subtle transition-colors"
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          <button
            onClick={onOpenResumeModal}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono font-semibold rounded-md bg-accent text-accent-ink hover:bg-accent-hover transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            RESUME / PREVIEW
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-md border border-line text-ink-muted hover:text-ink"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open menu"
            className="p-2 rounded-md border border-line text-ink hover:text-accent"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-line bg-surface-elevated px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-sm font-medium text-ink-muted hover:text-ink hover:bg-surface-subtle"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-line flex items-center justify-between">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResumeModal();
              }}
              className="w-full py-2 px-3 text-xs font-mono font-semibold text-center rounded-md bg-accent text-accent-ink hover:bg-accent-hover flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              VIEW & PRINT RESUME
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
