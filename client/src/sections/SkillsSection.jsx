import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Database,
  Layers,
  Server,
  Wrench,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  frontend: Layers,
  backend: Server,
  languages: Code2,
  database: Database,
  aiml: Brain,
  tools: Wrench,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies I work with."
          subtitle="A focused stack spanning modern frontend interfaces, backend APIs, relational/cloud databases, and computer vision."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group glass-card rounded-2xl p-6 hover:border-accent-primary/45 transition-all"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-md`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={`${skill.name} (${skill.level})`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/35 bg-bg-secondary/80 px-3 py-1.5 text-xs font-semibold text-text-primary group-hover:border-accent-secondary/30 transition-colors"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary" />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
