import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Server, Shield } from 'lucide-react';
import HeroTerminal from '../components/HeroTerminal';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { EXPERIENCE, PROFILE, PROJECTS } from '../data/portfolio';

const PILLAR_ICONS = {
  enterprise: Server,
  security: Shield,
  fullstack: Code2,
};

export default function HomePage() {
  const flagshipProjects = PROJECTS.filter((p) => p.featured);
  const currentJob = EXPERIENCE[0];

  return (
    <div className="mx-auto max-w-[1140px] px-6 pb-20">
      <HeroTerminal />

      <Reveal>
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {PROFILE.overviewMetrics.map((m) => (
            <div key={m.label} className="surface-card rounded-2xl p-5">
              <div className="font-display font-mono-ui text-2xl font-bold sm:text-3xl" style={{ color: 'var(--accent)' }}>
                {m.value}
              </div>
              <div className="font-mono-ui mt-1 text-[11px] font-medium" style={{ color: 'var(--amber)' }}>
                {m.label}
              </div>
              <div className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                {m.detail}
              </div>
            </div>
          ))}
        </section>
      </Reveal>

      <section className="border-t pt-16 mt-14" style={{ borderColor: 'var(--border-subtle)' }}>
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-ui text-xs uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
                Core Domains
              </span>
              <h2 className="font-display mt-1 text-2xl font-semibold sm:text-3xl">
                Infrastructure reliability meets software engineering.
              </h2>
            </div>
            <Link to="/skills" className="font-mono-ui inline-flex items-center gap-1.5 text-xs" style={{ color: 'var(--accent)' }}>
              Full competency matrix <ArrowRight size={13} />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {PROFILE.corePillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id] || Server;
            return (
              <Reveal key={pillar.id} delay={idx * 80}>
                <article className="surface-card flex h-full flex-col gap-4 rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="font-mono-ui text-[11px]" style={{ color: 'var(--amber)' }}>
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {pillar.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {pillar.highlights.map((h) => (
                      <span
                        key={h}
                        className="font-mono-ui rounded px-2 py-0.5 text-[11px]"
                        style={{ backgroundColor: 'var(--surface-inset)', color: 'var(--ink-muted)' }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-t pt-16 mt-16" style={{ borderColor: 'var(--border-subtle)' }}>
        <Reveal>
          <div className="mb-8 grid items-center gap-8 lg:grid-cols-[200px_1.2fr_0.9fr]">
            <div className="flex flex-col items-center gap-3">
              <div
                className="float-slow h-40 w-40 overflow-hidden rounded-full border-2 p-1"
                style={{ borderColor: 'var(--accent)', boxShadow: '0 0 28px var(--accent-glow)' }}
              >
                <img src={PROFILE.avatarUrl} alt={PROFILE.name} className="h-full w-full rounded-full object-cover" />
              </div>
              <span className="font-mono-ui text-xs" style={{ color: 'var(--ink-muted)' }}>
                {PROFILE.location}
              </span>
            </div>

            <div className="space-y-3.5 min-w-0 text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              <span className="font-mono-ui text-xs uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
                Profile &amp; Current Role
              </span>
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="surface-card min-w-0 rounded-2xl p-5">
              {PROFILE.facts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`flex items-baseline justify-between gap-3 py-2.5 text-sm ${
                    idx !== PROFILE.facts.length - 1 ? 'border-b border-dashed' : ''
                  }`}
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="font-mono-ui text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {fact.label}
                  </span>
                  <span
                    className="min-w-0 break-words text-right text-[13px] font-medium"
                    style={{ color: fact.accent ? 'var(--accent)' : 'var(--ink)' }}
                  >
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-t pt-16 mt-14" style={{ borderColor: 'var(--border-subtle)' }}>
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono-ui text-xs uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
                Flagship Work
              </span>
              <h2 className="font-display mt-1 text-2xl font-semibold sm:text-3xl">
                Featured Engineering Case Studies
              </h2>
            </div>
            <Link to="/projects" className="font-mono-ui inline-flex items-center gap-1.5 text-xs" style={{ color: 'var(--accent)' }}>
              Browse all {PROJECTS.length} projects <ArrowRight size={13} />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {flagshipProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal delay={80}>
        <section
          className="surface-card mt-16 flex flex-col justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <div>
            <span className="font-mono-ui text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Current Assignment · {currentJob.period}
            </span>
            <h3 className="font-display mt-1 text-xl font-semibold">
              {currentJob.role} @ {currentJob.company}
            </h3>
            <p className="mt-1 max-w-2xl text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {currentJob.scope} — {currentJob.location}.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/experience"
              className="font-mono-ui inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-medium"
              style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-elevated)', color: 'var(--ink)' }}
            >
              Career Dossier <ArrowRight size={13} />
            </Link>
            <Link
              to="/contact"
              className="font-mono-ui inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-medium"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              View Resume &amp; Contact
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
