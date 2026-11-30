import { Link } from 'react-router-dom';
import { ArrowRight, Code2, ExternalLink, Globe, Lock, Smartphone } from 'lucide-react';

export function ProjectVisualHeader({ project, compact = false }) {
  const hClass = compact ? 'h-44' : 'h-56';

  if (project.image) {
    return (
      <div className={`relative ${hClass} w-full overflow-hidden border-b`} style={{ borderColor: 'var(--border-subtle)' }}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
        />
      </div>
    );
  }

  let Icon = Code2;
  let tint = 'var(--accent-soft)';
  let badgeColor = 'var(--accent)';
  if (project.accentTheme === 'amber') {
    tint = 'var(--amber-soft)';
    badgeColor = 'var(--amber)';
  } else if (project.accentTheme === 'indigo') {
    Icon = Smartphone;
    tint = 'rgba(99, 102, 241, 0.14)';
    badgeColor = '#6366f1';
  } else if (project.accentTheme === 'teal') {
    Icon = Globe;
  }

  return (
    <div
      className={`tech-grid relative flex ${hClass} w-full flex-col justify-between overflow-hidden border-b p-5`}
      style={{
        backgroundColor: 'var(--surface-inset)',
        backgroundImage: `radial-gradient(circle at 14% 20%, ${tint}, transparent 68%)`,
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono-ui inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px]"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface)', color: badgeColor }}
        >
          <Icon size={13} />
          {project.category}
        </span>
        <span className="font-mono-ui inline-flex items-center gap-1 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
          {!project.repoUrl && <Lock size={11} />}
          {project.visibility}
        </span>
      </div>
      <div>
        <div className="font-display text-xl font-semibold" style={{ color: 'var(--ink)' }}>
          {project.shortTitle}
        </div>
        <div className="font-mono-ui mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
          {project.tags.slice(0, 4).join(' · ')}
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden rounded-xl transition-transform duration-200 hover:-translate-y-1">
      <Link to={`/projects/${project.slug}`} className="block">
        <ProjectVisualHeader project={project} compact />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/projects/${project.slug}`} className="hover:underline">
            <h3 className="font-display text-lg font-semibold leading-snug">{project.title}</h3>
          </Link>
          <span className="font-mono-ui shrink-0 text-xs" style={{ color: 'var(--ink-muted)' }}>
            {project.date}
          </span>
        </div>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="font-mono-ui rounded px-2 py-0.5 text-[11px]"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-3">
          <Link
            to={`/projects/${project.slug}`}
            className="font-mono-ui inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            Case Study <ArrowRight size={13} />
          </Link>

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-ui inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs transition-colors"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--surface-inset)',
              }}
            >
              GitHub <ExternalLink size={12} />
            </a>
          ) : (
            <span
              className="font-mono-ui inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-muted)',
                backgroundColor: 'var(--surface-inset)',
              }}
            >
              <Lock size={12} /> Private Repo
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
