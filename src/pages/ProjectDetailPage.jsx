import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, FolderTree, Layers, Lock } from 'lucide-react';
import { ProjectVisualHeader } from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { PROJECTS } from '../data/portfolio';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    return (
      <div className="mx-auto max-w-[1140px] px-6 py-24 text-center">
        <h1 className="font-display text-2xl font-bold">Case study not found</h1>
        <Link
          to="/projects"
          className="font-mono-ui mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
        >
          <ArrowLeft size={14} /> Back to all projects
        </Link>
      </div>
    );
  }

  const project = PROJECTS[idx];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div className="mx-auto max-w-[1140px] px-6 pt-10 pb-20">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/projects"
          className="font-mono-ui inline-flex items-center gap-2 text-xs transition-colors hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          <ArrowLeft size={14} /> Back to Projects
        </Link>
        <span className="font-mono-ui text-xs" style={{ color: 'var(--ink-muted)' }}>
          Case Study {idx + 1} / {PROJECTS.length}
        </span>
      </div>

      <Reveal>
        <article className="surface-card overflow-hidden rounded-2xl">
          <ProjectVisualHeader project={project} />

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="font-mono-ui mb-2 flex flex-wrap items-center gap-2 text-xs">
                  <span style={{ color: 'var(--amber)' }}>{project.category}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>·</span>
                  <span style={{ color: 'var(--ink-secondary)' }}>{project.role}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>·</span>
                  <span style={{ color: 'var(--ink-muted)' }}>{project.date}</span>
                </div>
                <h1 className="font-display text-2xl font-bold sm:text-3xl">{project.title}</h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-amber font-mono-ui inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium"
                  >
                    Visit Live Site <ExternalLink size={14} />
                  </a>
                )}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary font-mono-ui inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium"
                  >
                    Open Repository <ExternalLink size={14} />
                  </a>
                ) : (
                  <div
                    className="font-mono-ui inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs"
                    style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-inset)', color: 'var(--ink-secondary)' }}
                  >
                    <Lock size={14} style={{ color: 'var(--amber)' }} /> {project.repoNote}
                  </div>
                )}
              </div>
            </div>

            <p className="mt-4 max-w-3xl text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-ui rounded-md px-2.5 py-1 text-xs"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      </Reveal>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {project.metrics.map((m, mIdx) => (
          <Reveal key={`${project.slug}-${m.label}`} delay={mIdx * 55}>
            <div className="surface-card h-full rounded-xl p-4 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="font-mono-ui text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                {m.label}
              </div>
              <div className="font-display mt-1 text-lg font-semibold" style={{ color: 'var(--accent)' }}>
                {m.value}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="surface-card h-full rounded-2xl p-6 sm:p-7">
          <Reveal>
            <div className="mb-4 flex items-center gap-2.5">
              <Layers size={18} style={{ color: 'var(--amber)' }} />
              <h2 className="font-display text-xl font-semibold">System Architecture &amp; Data Flow</h2>
            </div>
          </Reveal>

          <div className="space-y-3">
            {project.architecture.map((step, sIdx) => (
              <Reveal key={`${project.slug}-${step.stage}`} delay={sIdx * 65}>
                <div className="surface-inset relative flex gap-4 rounded-xl p-4">
                  <span
                    className="font-mono-ui flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    0{sIdx + 1}
                  </span>
                  <div>
                    <div className="font-display text-sm font-semibold">{step.stage}</div>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {step.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-6">
          <Reveal delay={120}>
            <section className="surface-card rounded-2xl p-6">
              <h2 className="font-display text-lg font-semibold">Problem &amp; Engineering Scope</h2>
              <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {project.problem}
              </p>
            </section>
          </Reveal>

          <Reveal delay={160}>
            <section className="surface-card rounded-2xl p-6">
              <h2 className="font-display mb-3 text-lg font-semibold">Key Outcomes</h2>
              <ul className="space-y-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal delay={200}>
            <section className="surface-card rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2">
                <FolderTree size={16} style={{ color: 'var(--amber)' }} />
                <h2 className="font-display text-base font-semibold">Verified Modules</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.modules.map((mod) => (
                  <code
                    key={mod}
                    className="font-mono-ui rounded px-2.5 py-1 text-xs"
                    style={{ backgroundColor: 'var(--surface-inset)', color: 'var(--ink-secondary)' }}
                  >
                    {mod}
                  </code>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      <Reveal delay={80}>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          to={`/projects/${prev.slug}`}
          className="surface-card flex items-center justify-between gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
        >
          <div>
            <div className="font-mono-ui text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              ← Previous Case Study
            </div>
            <div className="font-display mt-1 font-semibold">{prev.shortTitle}</div>
          </div>
          <ArrowLeft size={16} style={{ color: 'var(--accent)' }} />
        </Link>

        <Link
          to={`/projects/${next.slug}`}
          className="surface-card flex items-center justify-between gap-4 rounded-2xl p-5 text-right transition-transform hover:-translate-y-0.5"
        >
          <ArrowRight size={16} style={{ color: 'var(--accent)' }} />
          <div>
            <div className="font-mono-ui text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              Next Case Study →
            </div>
            <div className="font-display mt-1 font-semibold">{next.shortTitle}</div>
          </div>
        </Link>
      </div>
      </Reveal>
    </div>
  );
}
