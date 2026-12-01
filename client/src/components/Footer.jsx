import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/40 bg-bg-secondary/70 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          <div>
            <a href="#home" className="text-xl font-extrabold tracking-tight text-text-primary">
              AKSHAY<span className="text-accent-secondary">.</span>
            </a>
            <p className="mt-2 max-w-xs text-sm text-text-secondary">
              Full Stack Developer &amp; MCA Student at NIE Mysuru building modern web applications and intelligent ML solutions.
            </p>
          </div>

          <nav aria-label="Footer Quick Links" className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-text-secondary hover:text-accent-secondary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:justify-end">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/40 bg-bg-card text-text-secondary hover:text-text-primary hover:border-accent-primary/60 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/40 bg-bg-card text-text-secondary hover:text-text-primary hover:border-accent-primary/60 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/40 bg-bg-card text-text-secondary hover:text-text-primary hover:border-accent-primary/60 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-secondary hover:bg-accent-primary hover:text-white transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800/30 pt-6 text-xs text-text-secondary">
          <p>&copy; {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.</p>
          <p>{PERSONAL_INFO.email} &middot; {PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
