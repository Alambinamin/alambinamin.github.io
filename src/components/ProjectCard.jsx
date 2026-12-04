import { Link } from 'react-router-dom';
import { ArrowRight, Code2, ExternalLink, Globe, Lock, Smartphone } from 'lucide-react';

function SchematicArtwork({ type }) {
  if (type === 'ode') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 360 120"
        className="pointer-events-none absolute right-3 bottom-3 h-24 w-56 opacity-80"
      >
        <path d="M12 104 H345 M12 16 V104" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" fill="none" />
        <path
          d="M12 96 Q 110 88, 190 54 T 340 16"
          stroke="#4eeac8"
          strokeWidth="2.2"
          fill="none"
        />
        <path
          d="M12 96 L 92 84 L 172 62 L 252 38 L 340 22"
          stroke="#f5a623"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          fill="none"
        />
        <circle cx="92" cy="84" r="3" fill="#f5a623" />
        <circle cx="172" cy="62" r="3" fill="#f5a623" />
        <circle cx="252" cy="38" r="3" fill="#f5a623" />
        <text x="235" y="96" fill="currentColor" fillOpacity="0.65" fontSize="9" fontFamily="monospace">
          RK4 vs Euler (h=0.1)
        </text>
      </svg>
    );
  }

  if (type === 'notes') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 bottom-4 hidden w-44 flex-col gap-1.5 rounded-xl border p-2.5 opacity-90 sm:flex"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center justify-between text-[9px] font-mono-ui" style={{ color: '#6366f1' }}>
          <span>✓ Email Verified</span>
          <span>SYNC</span>
        </div>
        <div className="h-2 w-28 rounded-full" style={{ backgroundColor: 'var(--border-subtle)' }} />
        <div className="h-1.5 w-20 rounded-full" style={{ backgroundColor: 'var(--border-subtle)' }} />
      </div>
    );
  }

  return null;
}

export function ProjectVisualHeader({ project, compact = false }) {
  const hClass = compact ? 'h-48' : 'h-60';

  if (project.image) {
    const isContain = project.imageFit === 'contain';
    return (
      <div
        className={`relative ${hClass} w-full overflow-hidden border-b`}
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: isContain ? '#ffffff' : 'var(--surface-inset)',
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
            isContain ? 'object-contain p-4' : 'object-cover'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10"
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
        color: 'var(--ink-secondary)',
      }}
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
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

      <SchematicArtwork type={project.schematic} />

      <div className="relative z-10 max-w-[68%]">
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

export default function ProjectCard({ project, featuredWide = false }) {
  return (
    <article
      className={`surface-card group flex h-full overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1 ${
        featuredWide ? 'flex-col lg:grid lg:grid-cols-[0.95fr_1.05fr]' : 'flex-col'
      }`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className={`block ${featuredWide ? 'lg:border-r lg:border-b-0' : ''}`}
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        {featuredWide && project.image ? (
          <div
            className="relative h-52 w-full overflow-hidden border-b lg:h-full lg:min-h-[260px] lg:border-b-0"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: project.imageFit === 'contain' ? '#ffffff' : 'var(--surface-inset)',
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                project.imageFit === 'contain' ? 'object-contain p-6' : 'object-cover'
              }`}
            />
          </div>
        ) : (
          <ProjectVisualHeader project={project} compact />
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/projects/${project.slug}`} className="hover:underline">
            <h3 className={`font-display font-semibold leading-snug ${featuredWide ? 'text-xl' : 'text-lg'}`}>
              {project.title}
            </h3>
          </Link>
          <span className="font-mono-ui shrink-0 text-xs" style={{ color: 'var(--ink-muted)' }}>
            {project.date}
          </span>
        </div>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, featuredWide ? 6 : 5).map((tag) => (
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
            className="btn-primary font-mono-ui inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium"
          >
            Case Study <ArrowRight size={13} />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-amber font-mono-ui inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium"
            >
              Live Site <ExternalLink size={12} />
            </a>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-surface font-mono-ui inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs"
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
