import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard permission is unavailable
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Amazing Together."
          subtitle="Open to software developer roles, full-stack opportunities, ML internships, and collaborative projects."
        />

        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Direct Email CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-accent-primary/15 blur-3xl"
            />

            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/20 mb-5">
                <Mail className="h-6 w-6" />
              </div>

              <h3 className="text-2xl font-bold text-text-primary">
                Send a Direct Email
              </h3>
              <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
                Have a project idea, internship, or full-time opportunity in mind? Reach out directly via email and I&apos;ll get back to you promptly.
              </p>

              <div className="mt-6 rounded-xl border border-slate-700/35 bg-bg-secondary/70 px-4 py-3 flex items-center justify-between gap-3">
                <span className="font-mono text-sm sm:text-base font-semibold text-accent-secondary truncate">
                  {PERSONAL_INFO.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-bg-card px-3 py-1.5 text-xs font-semibold text-text-primary border border-slate-700/40 hover:border-accent-secondary/60 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Hello%20Akshay%20%E2%80%94%20Portfolio%20Inquiry`}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-primary/25 hover:opacity-95 transition-opacity"
              >
                <Mail className="h-4 w-4" />
                Email {PERSONAL_INFO.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 grid gap-4 sm:grid-cols-2"
          >
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-accent-primary/50 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-text-secondary group-hover:text-accent-secondary transition-colors" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Direct Mail
                </p>
                <p className="mt-1 text-sm font-semibold text-text-primary break-all">
                  {PERSONAL_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-accent-primary/50 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-secondary/15 text-accent-secondary">
                  <Github className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-text-secondary group-hover:text-accent-secondary transition-colors" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  GitHub
                </p>
                <p className="mt-1 text-sm font-semibold text-text-primary">
                  github.com/hegde0834
                </p>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-accent-primary/50 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <Linkedin className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-text-secondary group-hover:text-accent-secondary transition-colors" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  LinkedIn
                </p>
                <p className="mt-1 text-sm font-semibold text-text-primary">
                  Akshay Hegde
                </p>
              </div>
            </a>

            <div className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Location
                </p>
                <p className="mt-1 text-sm font-semibold text-text-primary">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
