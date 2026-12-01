import { motion } from 'framer-motion';
import {
  Calendar,
  ExternalLink,
  FolderGit2,
  GitFork,
  Github,
  Star,
  Users,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';

const LANG_COLORS = {
  JavaScript: 'bg-amber-400',
  TypeScript: 'bg-blue-400',
  Python: 'bg-emerald-400',
  HTML: 'bg-orange-400',
  CSS: 'bg-sky-400',
  PHP: 'bg-indigo-400',
};

function formatDate(iso) {
  if (!iso) return 'N/A';
  return new Date(iso).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function GitHubSection({ profile, githubData, loading }) {
  const repos = githubData?.repositories || [];
  const languages = githubData?.languages || [];

  return (
    <section id="github" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Open Source & Code"
          title="GitHub Activity & Repositories."
          subtitle="Live profile metrics, language distribution, and recently updated public repositories from @hegde0834."
        />

        {loading ? (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 glass-card rounded-2xl p-6 h-72 animate-pulse" />
            <div className="lg:col-span-8 glass-card rounded-2xl p-6 h-72 animate-pulse" />
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Profile & Languages Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4 glass-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4">
                  {profile?.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.login}
                      className="h-16 w-16 rounded-2xl border border-accent-secondary/40 object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-primary/20">
                      <Github className="h-8 w-8 text-accent-secondary" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-bold text-text-primary">
                      {profile?.name || PERSONAL_INFO.displayName}
                    </h3>
                    <p className="font-mono text-xs text-accent-secondary">
                      @{profile?.login || PERSONAL_INFO.githubUsername}
                    </p>
                  </div>
                </div>

                {profile?.bio && (
                  <p className="mt-4 text-sm text-text-secondary leading-relaxed">
                    {profile.bio}
                  </p>
                )}

                <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-bg-secondary/80 p-3 border border-slate-700/30">
                    <FolderGit2 className="mx-auto h-4 w-4 text-accent-secondary mb-1" />
                    <div className="text-base font-bold text-text-primary">
                      {profile?.public_repos ?? repos.length}
                    </div>
                    <div className="text-[11px] text-text-secondary">Repos</div>
                  </div>
                  <div className="rounded-xl bg-bg-secondary/80 p-3 border border-slate-700/30">
                    <Users className="mx-auto h-4 w-4 text-accent-primary mb-1" />
                    <div className="text-base font-bold text-text-primary">
                      {profile?.followers ?? 0}
                    </div>
                    <div className="text-[11px] text-text-secondary">Followers</div>
                  </div>
                  <div className="rounded-xl bg-bg-secondary/80 p-3 border border-slate-700/30">
                    <Star className="mx-auto h-4 w-4 text-amber-400 mb-1" />
                    <div className="text-base font-bold text-text-primary">
                      {githubData?.totalStars ?? 0}
                    </div>
                    <div className="text-[11px] text-text-secondary">Stars</div>
                  </div>
                </div>

                {/* Language Breakdown */}
                {languages.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
                      Most-Used Languages
                    </h4>
                    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-bg-secondary">
                      {languages.map((lang) => (
                        <div
                          key={lang.language}
                          style={{ width: `${lang.percentage}%` }}
                          className={LANG_COLORS[lang.language] || 'bg-accent-primary'}
                          title={`${lang.language}: ${lang.percentage}%`}
                        />
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                      {languages.map((lang) => (
                        <div key={lang.language} className="flex items-center gap-1.5 text-xs">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${
                              LANG_COLORS[lang.language] || 'bg-accent-primary'
                            }`}
                          />
                          <span className="font-medium text-text-primary">{lang.language}</span>
                          <span className="text-text-secondary">{lang.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <a
                href={profile?.html_url || PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/50 bg-bg-secondary py-2.5 text-sm font-semibold text-text-primary hover:border-accent-primary transition-colors"
              >
                <Github className="h-4 w-4" />
                View Full GitHub Profile
              </a>
            </motion.div>

            {/* Recent Repositories Grid */}
            <div className="lg:col-span-8 grid gap-4 sm:grid-cols-2">
              {repos.slice(0, 6).map((repo, idx) => (
                <motion.a
                  key={repo.id || repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="group glass-card rounded-2xl p-5 flex flex-col justify-between hover:border-accent-secondary/50 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-sm sm:text-base text-text-primary group-hover:text-accent-secondary transition-colors break-all">
                        {repo.name}
                      </h4>
                      <ExternalLink className="h-4 w-4 shrink-0 text-text-secondary group-hover:text-accent-secondary" />
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-text-secondary line-clamp-2 leading-relaxed">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-700/25 text-xs text-text-secondary">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5 font-medium text-text-primary">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              LANG_COLORS[repo.language] || 'bg-accent-primary'
                            }`}
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-amber-400" />
                        {repo.stargazers_count ?? 0}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5" />
                        {repo.forks_count ?? 0}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px]">
                      <Calendar className="h-3 w-3" />
                      {formatDate(repo.updated_at)}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
