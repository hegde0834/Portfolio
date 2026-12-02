import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function HeroSection({ profile }) {
  const avatarUrl = profile?.avatar_url;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-accent-primary/20 blur-[120px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-accent-secondary/15 blur-[130px] animate-pulse-glow"
      />

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-secondary/30 bg-accent-secondary/10 px-3.5 py-1.5 text-xs font-semibold text-accent-secondary mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PERSONAL_INFO.availabilityBadge}
            </div>

            <p className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-accent-secondary">
              HELLO, I&apos;M
            </p>

            <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.1]">
              {PERSONAL_INFO.displayName}
            </h1>

            <p className="mt-4 text-base sm:text-lg font-semibold gradient-text">
              {PERSONAL_INFO.headline}
            </p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mt-5 max-w-2xl text-base sm:text-lg text-text-secondary leading-relaxed"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-primary/25 hover:opacity-95 transition-all"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/50 bg-bg-card/80 px-6 py-3.5 text-sm font-semibold text-text-primary hover:border-accent-primary/60 transition-colors"
              >
                <Download className="h-4 w-4 text-accent-secondary" />
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/40 bg-bg-secondary/80 px-4 py-2 text-xs font-medium text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/40 bg-bg-secondary/80 px-4 py-2 text-xs font-medium text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/40 bg-bg-secondary/80 px-4 py-2 text-xs font-medium text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
              >
                <Mail className="h-4 w-4" />
                {PERSONAL_INFO.email}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Developer Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
              {/* Glowing Rotating Rings */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-dashed border-accent-primary/35 animate-spin-slow"
              />
              <div
                aria-hidden="true"
                className="absolute inset-10 rounded-full border border-accent-secondary/25"
              />
              <div
                aria-hidden="true"
                className="absolute inset-12 rounded-full bg-gradient-to-tr from-accent-primary/25 via-transparent to-accent-secondary/25 blur-2xl"
              />

              {/* Central Glass Profile Card */}
              <div className="relative z-10 flex flex-col items-center justify-center rounded-3xl glass-card p-6 sm:p-8 shadow-2xl border border-white/10 text-center w-64 sm:w-72">
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full overflow-hidden border-2 border-accent-secondary/60 ring-4 ring-accent-primary/20 shadow-lg bg-gradient-to-br from-accent-primary/30 to-accent-secondary/30 flex items-center justify-center">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={PERSONAL_INFO.displayName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl font-extrabold gradient-text">AH</span>
                  )}
                </div>

                <h2 className="mt-4 text-lg font-bold text-text-primary">
                  {PERSONAL_INFO.displayName}
                </h2>
                <p className="text-xs font-mono text-accent-secondary mt-1">
                  @hegde0834 &middot; Mysuru
                </p>

                <div className="mt-4 w-full rounded-xl bg-bg-primary/70 border border-slate-700/30 px-3 py-2 text-left font-mono text-[11px] text-text-secondary">
                  <span className="text-accent-primary">const</span>{' '}
                  <span className="text-accent-secondary">focus</span> ={' '}
                  <span className="text-emerald-400">&quot;Full Stack &amp; AI&quot;</span>;
                </div>
              </div>

              {/* Floating Tech Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-6 left-2 sm:left-0 z-20 flex items-center gap-2 rounded-xl glass-card px-3 py-2 shadow-lg"
              >
                <Code2 className="h-4 w-4 text-accent-secondary" />
                <span className="text-xs font-semibold text-text-primary">React &amp; Node</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-8 left-0 z-20 flex items-center gap-2 rounded-xl glass-card px-3 py-2 shadow-lg"
              >
                <Cpu className="h-4 w-4 text-accent-primary" />
                <span className="text-xs font-semibold text-text-primary">AI / ML</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-12 right-0 z-20 flex items-center gap-2 rounded-xl glass-card px-3 py-2 shadow-lg"
              >
                <Terminal className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-semibold text-text-primary">Python</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-6 right-2 sm:right-0 z-20 flex items-center gap-2 rounded-xl glass-card px-3 py-2 shadow-lg"
              >
                <Database className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-semibold text-text-primary">MySQL &amp; Firebase</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
