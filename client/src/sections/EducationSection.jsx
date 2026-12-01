import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24 bg-bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Journey."
          subtitle="Postgraduate and undergraduate computer applications education in Mysuru."
        />

        <div className="relative pl-6 sm:pl-10 border-l-2 border-accent-primary/30 space-y-10">
          {EDUCATION_TIMELINE.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/25">
                <GraduationCap className="h-4 w-4" />
              </div>

              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-accent-primary/15 px-3 py-1 text-xs font-semibold text-accent-primary">
                    {edu.period}
                  </span>
                  <span className="text-xs font-semibold text-accent-secondary">
                    {edu.status}
                  </span>
                </div>

                <h3 className="mt-3 text-xl sm:text-2xl font-bold text-text-primary">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm sm:text-base font-semibold text-text-primary/90">
                  {edu.institution}
                </p>
                <p className="text-xs sm:text-sm text-text-secondary">
                  {edu.affiliation}
                </p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-text-secondary">
                  {edu.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {edu.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-text-secondary"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
