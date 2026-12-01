import {
  Activity,
  BookOpen,
  Bot,
  CalendarHeart,
  Car,
  Hand,
  Sparkles,
} from 'lucide-react';

const THEME_MAP = {
  violet: 'from-violet-600/25 via-indigo-900/40 to-cyan-500/20 border-violet-500/30',
  cyan: 'from-cyan-500/25 via-slate-900/40 to-blue-600/20 border-cyan-400/30',
  amber: 'from-amber-500/25 via-rose-950/30 to-orange-500/20 border-amber-400/30',
  emerald: 'from-emerald-500/25 via-teal-950/40 to-cyan-500/20 border-emerald-400/30',
  indigo: 'from-indigo-500/25 via-slate-900/40 to-purple-600/20 border-indigo-400/30',
  slate: 'from-slate-500/25 via-slate-900/40 to-cyan-600/20 border-slate-400/30',
  rose: 'from-rose-500/25 via-slate-900/40 to-violet-500/20 border-rose-400/30',
};

const ICON_MAP = {
  'isl-prediction': Hand,
  'mysuru-drive': Car,
  'event-booking': CalendarHeart,
  'samanvaya-fest': Sparkles,
  'ai-chatbot': Bot,
  'library-management': BookOpen,
  'diabetes-prediction': Activity,
};

export default function ProjectVisual({ project, heightClass = 'h-48' }) {
  const gradient = THEME_MAP[project.theme] || THEME_MAP.violet;
  const Icon = ICON_MAP[project.id] || Sparkles;

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden rounded-xl bg-gradient-to-br ${gradient} border p-5 flex flex-col justify-between select-none`}
    >
      {/* Subtle geometric grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern opacity-40"
      />

      {/* Top window chrome */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="rounded-full bg-black/30 px-2.5 py-0.5 font-mono text-[11px] text-slate-200 backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      {/* Center visual emblem */}
      <div className="relative z-10 flex items-center gap-4 my-auto">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 border border-white/15 shadow-lg backdrop-blur-md">
          <Icon className="h-7 w-7 text-white" />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-200/90">
            {project.primaryLanguage || project.technologies?.[0]}
          </p>
          <p className="truncate text-base font-bold text-white">
            {project.shortTitle || project.title}
          </p>
        </div>
      </div>

      {/* Bottom mini tech pills */}
      <div className="relative z-10 flex flex-wrap gap-1.5">
        {(project.technologies || []).slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-black/35 px-2 py-0.5 text-[10px] font-medium text-slate-200 backdrop-blur-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
