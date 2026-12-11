import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Code2, Globe, Lock, Smartphone } from 'lucide-react';

function SchematicArtwork({ type }) {
  if (type === 'ode') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 360 120"
        className="pointer-events-none absolute right-3 bottom-3 h-24 w-56 opacity-90"
      >
        <path d="M12 104 H345 M12 16 V104" stroke="#dce5fa" strokeOpacity="0.18" strokeWidth="1" fill="none" />
        <path
          d="M12 96 Q 110 88, 190 54 T 340 16"
          stroke="#00c6ff"
          strokeWidth="2.2"
          fill="none"
        />
        <path
          d="M12 96 L 92 84 L 172 62 L 252 38 L 340 22"
          stroke="#8296c6"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          fill="none"
        />
        <circle cx="92" cy="84" r="3" fill="#f0f7ff" />
        <circle cx="172" cy="62" r="3" fill="#f0f7ff" />
        <circle cx="252" cy="38" r="3" fill="#f0f7ff" />
        <text x="228" y="96" fill="#b4c4e6" fontSize="9.5" fontFamily="ui-monospace, monospace">
          RK4 vs Euler (h=0.1)
        </text>
      </svg>
    );
  }

  if (type === 'notes') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 bottom-4 hidden w-44 flex-col gap-1.5 rounded-[6px] border p-2.5 sm:flex"
        style={{ backgroundColor: 'rgba(11, 22, 54, 0.88)', borderColor: 'var(--line-2)' }}
      >
        <div className="flex items-center justify-between text-[10px] font-semibold" style={{ color: 'var(--cyan)' }}>
          <span>✓ Email Verified</span>
          <span>SYNC</span>
        </div>
        <div className="h-2 w-28 rounded-full" style={{ backgroundColor: 'var(--line-2)' }} />
        <div className="h-1.5 w-20 rounded-full" style={{ backgroundColor: 'var(--line)' }} />
      </div>
    );
  }

  return null;
}

export function ProjectVisualHeader({ project, compact = false }) {
  const hClass = compact ? 'h-48' : 'h-64 sm:h-72';

  if (project.image) {
    const isContain = project.imageFit === 'contain';
    return (
      <div
        className={`relative ${hClass} w-full overflow-hidden border-b`}
        style={{
          borderColor: 'var(--line)',
          backgroundColor: isContain ? '#ffffff' : 'var(--bg-2)',
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
            isContain ? 'object-contain p-5' : 'object-cover'
          }`}
        />
        {!isContain && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, transparent 55%, rgba(11, 22, 54, 0.55) 100%)',
            }}
          />
        )}
      </div>
    );
  }

  let Icon = Code2;
  if (project.accentTheme === 'indigo') Icon = Smartphone;
  else if (project.accentTheme === 'teal') Icon = Globe;

  return (
    <div
      className={`frame-grid relative flex ${hClass} w-full flex-col justify-between overflow-hidden border-b p-5`}
      style={{
        background: 'linear-gradient(145deg, #142653 0%, #0e1b3d 58%, rgba(63, 24, 181, 0.36) 100%)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="tag-chip text-xs" style={{ color: 'var(--cyan)' }}>
          <Icon size={13} />
          {project.category}
        </span>
        <span className="inline-flex items-center gap-1 text-xs" style={{ color: 'var(--text-3)' }}>
          {!project.repoUrl && <Lock size={11} />}
          {project.visibility}
        </span>
      </div>

      <SchematicArtwork type={project.schematic} />

      <div className="relative z-10 max-w-[70%]">
        <div className="font-display text-xl font-semibold text-[#f0f7ff]">
          {project.shortTitle}
        </div>
        <div className="mt-1 text-xs" style={{ color: 'var(--text-2)' }}>
          {project.tags.slice(0, 3).join(' · ')}
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, featuredWide = false }) {
  const isAward = project.visibility?.toLowerCase().includes('award');

  return (
    <article
      className={`group flex h-full overflow-hidden ${
        featuredWide
          ? 'glass-feature glass-feature-hover flex-col lg:grid lg:grid-cols-[0.95fr_1.05fr]'
          : 'glass glass-hover flex-col'
      }`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className={`block ${featuredWide ? 'lg:border-r lg:border-b-0' : ''}`}
        style={{ borderColor: 'var(--line)' }}
      >
        {featuredWide && project.image ? (
          <div
            className="relative h-56 w-full overflow-hidden border-b lg:h-full lg:min-h-[290px] lg:border-b-0"
            style={{
              borderColor: 'var(--line)',
              backgroundColor: project.imageFit === 'contain' ? '#ffffff' : 'var(--bg-2)',
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                project.imageFit === 'contain' ? 'object-contain p-7' : 'object-cover'
              }`}
            />
          </div>
        ) : (
          <ProjectVisualHeader project={project} compact />
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3.5 p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="font-display text-[11.5px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: 'var(--cyan)' }}
          >
            {project.category}
          </span>

          {project.liveUrl ? (
            <span className="badge-live">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#3ddc97]" />
              Live
            </span>
          ) : isAward ? (
            <span className="badge-cyan">Best Project</span>
          ) : (
            <span className="text-xs" style={{ color: 'var(--text-3)' }}>
              {project.date}
            </span>
          )}
        </div>

        <Link to={`/projects/${project.slug}`}>
          <h3
            className={`font-display font-semibold leading-snug text-[#f0f7ff] transition-colors group-hover:text-[#00c6ff] ${
              featuredWide ? 'text-xl sm:text-2xl' : 'text-lg sm:text-[19px]'
            }`}
          >
            {project.title}
          </h3>
        </Link>

        <p className="text-[15px] leading-relaxed" style={{ color: 'var(--text-2)' }}>
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.slice(0, featuredWide ? 6 : 4).map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>

        <div
          className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4"
          style={{ borderColor: 'var(--line)' }}
        >
          {featuredWide ? (
            <Link to={`/projects/${project.slug}`} className="btn-primary btn-sm">
              Read case study <ArrowRight size={14} className="arrow-move" />
            </Link>
          ) : (
            <Link to={`/projects/${project.slug}`} className="link-arrow text-sm">
              Read case study <ArrowRight size={15} />
            </Link>
          )}

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#00c6ff]"
                style={{ color: 'var(--text)' }}
              >
                Live Site <ArrowUpRight size={13} />
              </a>
            )}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#f0f7ff]"
                style={{ color: 'var(--text-3)' }}
              >
                GitHub <ArrowUpRight size={13} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1" style={{ color: 'var(--text-3)' }}>
                <Lock size={12} /> Private Repo
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
