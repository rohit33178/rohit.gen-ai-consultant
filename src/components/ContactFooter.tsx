import React, { useState } from 'react';
import { PROFILE } from '../data/profile';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Download,
  ArrowUp,
  MapPin,
  Copy,
  Check,
  MessageCircle,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';

interface ContactFooterProps {
  onOpenResumeModal: () => void;
}

const CONSULTATION_TOPICS = [
  'AI Automation & Agent Workflows',
  'Full-Stack / SaaS Development',
  'Backend & Architecture Consulting',
  'No-Code / Lovable MVP Build',
  'Other Business Inquiry',
] as const;

interface FormState {
  name: string;
  company: string;
  contact: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  contact: '',
  topic: CONSULTATION_TOPICS[0],
  message: '',
};

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenResumeModal }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{ url: string; text: string } | null>(null);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyMessageToClipboard = () => {
    if (!submitted) return;
    navigator.clipboard.writeText(submitted.text);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const name = form.name.trim();
    const company = form.company.trim();
    const contact = form.contact.trim();
    const message = form.message.trim();

    if (!name || !contact || !message) {
      setError('Please fill in your name, email or phone number, and project details.');
      return;
    }

    const formattedMessage = [
      '*New Consultation Request*',
      `Name: ${name}`,
      `Company: ${company || 'Not specified'}`,
      `Contact: ${contact}`,
      `Topic: ${form.topic}`,
      '',
      'Project Details:',
      message,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(formattedMessage)}`;

    setSubmitted({ url: whatsappUrl, text: formattedMessage });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setError(null);
    setSubmitted(null);
    setCopiedMessage(false);
  };

  return (
    <footer id="contact" className="pt-16 pb-12 bg-surface-elevated border-t border-line">
      <div className="max-w-content mx-auto px-4 sm:px-6 space-y-12">
        {/* Main CTA & Consultation Form Box */}
        <div className="p-6 sm:p-10 rounded-2xl bg-surface-subtle border border-line space-y-8 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-accent-soft text-accent border border-accent/20">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                AVAILABLE FOR CONSULTING
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                Let’s Connect &amp; Engineer Scalable Systems Together
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Looking for senior full-stack engineering leadership, backend automation architecture, or hands-on AI agent workflows? Fill out the consultation form to send your inquiry straight to WhatsApp.
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
                <a
                  href={`https://wa.me/${PROFILE.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp (+91 9953933178)
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={copyEmailToClipboard}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-accent text-accent-ink hover:bg-accent-hover transition-colors shadow-sm"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedEmail ? 'Email Copied!' : 'Copy Email'}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenResumeModal}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-line bg-surface-elevated text-ink hover:bg-surface-subtle transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-accent" />
                    Resume PDF
                  </button>
                </div>
              </div>
            </div>

            {/* Right Consultation Form */}
            <div className="lg:col-span-7">
              <div className="card-surface p-5 sm:p-7 rounded-xl space-y-5">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <div>
                    <h3 className="text-base font-bold text-ink">Request a Consultation</h3>
                    <p className="text-xs text-ink-soft font-mono mt-0.5">
                      Direct inquiry sent to WhatsApp (+91 9953933178)
                    </p>
                  </div>
                  <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                </div>

                {submitted ? (
                  <div className="space-y-4 py-2">
                    <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
                      <div className="text-sm font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                        <Check className="w-4 h-4 shrink-0" />
                        Ready to send on WhatsApp
                      </div>
                      <p className="text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed">
                        WhatsApp should open in a new tab with your consultation details pre-filled. Tap <strong>Send</strong> in WhatsApp to deliver your message to +91 9953933178.
                      </p>
                    </div>

                    <pre className="p-3.5 rounded-lg bg-surface-subtle border border-line text-xs font-mono text-ink-muted whitespace-pre-wrap break-words leading-relaxed">
                      {submitted.text}
                    </pre>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={submitted.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open WhatsApp Again
                      </a>
                      <button
                        type="button"
                        onClick={copyMessageToClipboard}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border border-line bg-surface-elevated text-ink hover:bg-surface-subtle transition-colors"
                      >
                        {copiedMessage ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-accent" />}
                        {copiedMessage ? 'Copied!' : 'Copy Message'}
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-mono text-ink-soft hover:text-ink transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        New Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="consult-name" className="block text-xs font-mono font-semibold text-ink">
                          Full Name <span className="text-accent">*</span>
                        </label>
                        <input
                          id="consult-name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="e.g. Amit Sharma"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-line bg-surface text-ink placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="consult-company" className="block text-xs font-mono font-semibold text-ink">
                          Company / Business
                        </label>
                        <input
                          id="consult-company"
                          name="company"
                          type="text"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="e.g. Acme Technologies"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-line bg-surface text-ink placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="consult-contact" className="block text-xs font-mono font-semibold text-ink">
                          Email or Phone <span className="text-accent">*</span>
                        </label>
                        <input
                          id="consult-contact"
                          name="contact"
                          type="text"
                          required
                          value={form.contact}
                          onChange={handleChange}
                          placeholder="name@company.com or +91..."
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-line bg-surface text-ink placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="consult-topic" className="block text-xs font-mono font-semibold text-ink">
                          Consultation Topic
                        </label>
                        <select
                          id="consult-topic"
                          name="topic"
                          value={form.topic}
                          onChange={handleChange}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-line bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                        >
                          {CONSULTATION_TOPICS.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="consult-message" className="block text-xs font-mono font-semibold text-ink">
                        Project Details / Goals <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="consult-message"
                        name="message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Briefly describe what you're building, the challenge you want to solve, or your timeline..."
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-line bg-surface text-ink placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors resize-y"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-accent text-accent-ink hover:bg-accent-hover transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Consultation Request via WhatsApp
                    </button>

                    <p className="text-[11px] font-mono text-ink-soft text-center">
                      Opens WhatsApp with your message pre-filled to +91 9953933178.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-line">
            {/* Email */}
            <div className="p-4 rounded-xl border border-line bg-surface-elevated/80 space-y-1">
              <div className="text-xs font-mono text-ink-soft flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-accent" />
                EMAIL ADDRESS
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-xs font-mono font-semibold text-ink hover:text-accent transition-colors block truncate"
              >
                {PROFILE.email}
              </a>
            </div>

            {/* Phones */}
            <div className="p-4 rounded-xl border border-line bg-surface-elevated/80 space-y-1">
              <div className="text-xs font-mono text-ink-soft flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-accent" />
                PHONE CONTACTS
              </div>
              <div className="flex flex-wrap gap-x-3 text-xs font-mono font-semibold text-ink">
                {PROFILE.phones.map((phone) => (
                  <a key={phone.display} href={phone.href} className="hover:text-accent transition-colors">
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>

            {/* Location & Links */}
            <div className="p-4 rounded-xl border border-line bg-surface-elevated/80 space-y-1">
              <div className="text-xs font-mono text-ink-soft flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                LOCATION &amp; PROFILES
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="text-ink font-semibold">{PROFILE.location}</span>
                <a
                  href={PROFILE.socials.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent hover:underline flex items-center gap-1 font-medium"
                >
                  <Github className="w-3 h-3" />
                  GitHub
                </a>
                <a
                  href={PROFILE.socials.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent hover:underline flex items-center gap-1 font-medium"
                >
                  <Linkedin className="w-3 h-3" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-soft border-t border-line pt-6 font-mono">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}. Designed with executive engineering standards.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-ink transition-colors p-1"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5 text-accent" />
          </button>
        </div>
      </div>
    </footer>
  );
};
