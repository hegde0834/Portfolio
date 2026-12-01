import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github, Star } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectVisual from '../components/ProjectVisual';

const CATEGORIES = ['All', 'AI & ML', 'Full Stack', 'Frontend'];

export default function ProjectsSection({ projects, loading, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTech, setActiveTech] = useState('All');

  const topTechs = useMemo(() => {
    const counts = new Map();
    for (const p of projects) {
      for (const t of p.technologies || []) {
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    return ['All', ...Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([t]) => t)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const techMatch = activeTech === 'All' || (p.technologies || []).includes(activeTech);
      return catMatch && techMatch;
    });
  }, [projects, activeCategory, activeTech]);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected builds & technical work."
          subtitle="Real-world web applications and machine learning projects synced with my GitHub repositories."
        />

        {/* Category & Tech Filters */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-md shadow-accent-primary/20'
                    : 'glass-card text-text-secondary hover:text-text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {topTechs.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setActiveTech(tech)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  activeTech === tech
                    ? 'bg-accent-secondary/20 text-accent-secondary border border-accent-secondary/40'
                    : 'bg-bg-card/60 text-text-secondary hover:text-text-primary border border-transparent'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="glass-card rounded-2xl p-5 animate-pulse">
                <div className="h-44 rounded-xl bg-slate-700/30" />
                <div className="mt-4 h-5 w-3/4 rounded bg-slate-700/30" />
                <div className="mt-3 h-4 w-full rounded bg-slate-700/20" />
                <div className="mt-2 h-4 w-2/3 rounded bg-slate-700/20" />
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center">
            <p className="text-text-secondary">No projects match the selected filters.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setActiveTech('All');
              }}
              className="mt-4 rounded-xl bg-accent-primary px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group glass-card rounded-2xl p-5 flex flex-col justify-between hover:border-accent-primary/50 transition-all"
              >
                <div>
                  <ProjectVisual project={project} heightClass="h-44" />

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent-secondary">
                      {project.category}
                    </span>
                    {typeof project.stars === 'number' && (
                      <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                        <Star className="h-3.5 w-3.5 text-amber-400" />
                        {project.stars}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-text-primary group-hover:text-accent-secondary transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-text-secondary line-clamp-3 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-bg-secondary px-2.5 py-1 text-[11px] font-medium text-text-secondary border border-slate-700/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-700/25 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent-primary/15 px-3 py-1.5 text-xs font-semibold text-accent-primary hover:bg-accent-primary hover:text-white transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Details
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/40 px-3 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary hover:border-accent-primary/50 transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Code
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-accent-secondary/15 px-3 py-1.5 text-xs font-semibold text-accent-secondary hover:bg-accent-secondary hover:text-slate-950 transition-colors ml-auto"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
