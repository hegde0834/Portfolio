import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, GitFork, Github, Star, X } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl glass-card p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-bg-secondary text-text-secondary hover:text-text-primary transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <ProjectVisual project={project} heightClass="h-44 sm:h-52" />

            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-accent-primary/15 px-3 py-1 text-xs font-semibold text-accent-primary">
                  {project.category}
                </span>
                {typeof project.stars === 'number' && (
                  <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                    <Star className="h-3.5 w-3.5 text-amber-400" />
                    {project.stars}
                  </span>
                )}
                {typeof project.forks === 'number' && (
                  <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                    <GitFork className="h-3.5 w-3.5 text-accent-secondary" />
                    {project.forks}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-bold text-text-primary"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-text-secondary">
                {project.description}
              </p>

              {project.features?.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700/40 bg-bg-secondary px-3 py-1 text-xs font-medium text-text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-700/30 pt-6">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/50 bg-bg-secondary px-5 py-2.5 text-sm font-semibold text-text-primary hover:border-accent-primary transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    View Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-95 transition-opacity"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
