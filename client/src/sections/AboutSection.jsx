import { motion } from 'framer-motion';
import { BrainCircuit, Code, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function AboutSection({ profile, projectsCount }) {
  const stats = [
    {
      label: 'Public GitHub Repos',
      value: profile?.public_repos ?? 8,
      icon: Code,
    },
    {
      label: 'Featured Projects',
      value: projectsCount || 6,
      icon: BrainCircuit,
    },
    {
      label: 'Current Degree',
      value: 'MCA (2025–27)',
      icon: GraduationCap,
    },
    {
      label: 'Location',
      value: 'Mysuru, India',
      icon: MapPin,
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 bg-bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Turning logic into clean software & intelligent systems."
          subtitle="MCA candidate at NIE Mysuru with a passion for full-stack web engineering and applied machine learning."
        />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5 text-base leading-relaxed text-text-secondary"
          >
            <p className="text-lg font-medium text-text-primary">
              {PERSONAL_INFO.aboutIntro}
            </p>
            {PERSONAL_INFO.aboutDetails.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="glass-card rounded-2xl p-5 hover:border-accent-primary/40 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-secondary mb-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-text-primary">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-text-secondary">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
