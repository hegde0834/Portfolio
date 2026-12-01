import { motion } from 'framer-motion';
import { Award, Briefcase, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { CERTIFICATIONS, JOURNEY_TIMELINE } from '../data/portfolioData';

export default function JourneySection() {
  return (
    <>
      {/* Practical Experience & Project Journey */}
      <section id="experience" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Experience & Journey"
            title="Practical Engineering & Technical Milestones."
            subtitle="Hands-on full-stack builds, machine learning systems, and academic technical leadership."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {JOURNEY_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-accent-primary/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-secondary/15 px-3 py-1 text-xs font-semibold text-accent-secondary">
                      <Briefcase className="h-3.5 w-3.5" />
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-text-secondary">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-text-primary">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-accent-primary mt-0.5">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-slate-700/25">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-bg-secondary px-2.5 py-1 text-[11px] font-medium text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Core Competencies */}
      <section id="certifications" className="py-16 sm:py-20 bg-bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Certifications & Focus"
            title="Verified Technical Competencies."
            subtitle="Core engineering domains demonstrated through academic coursework and deployed projects."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 border border-accent-primary/30 text-accent-secondary">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                    <Sparkles className="h-3 w-3" />
                    {cert.status}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-text-primary">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-text-secondary">
                    {cert.issuer}
                  </p>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
