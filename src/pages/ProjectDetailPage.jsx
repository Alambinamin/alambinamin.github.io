import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, FolderTree, Layers, Lock } from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import IsoScene from '../components/IsoScene';
import { ProjectVisualHeader } from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { PROJECTS } from '../data/portfolio';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    return (
      <div className="site-container pt-40 pb-28 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#f0f7ff]">Project case study not found</h1>
        <p className="mt-3 text-base" style={{ color: 'var(--text-2)' }}>
          The project link may have moved. Browse the full directory below.
        </p>
        <Link to="/projects" className="btn-primary mt-7">
          <ArrowLeft size={15} /> Back to all projects
        </Link>
      </div>
    );
  }

  const project = PROJECTS[idx];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div>
      {/* Subpage Hero */}
      <section className="frame-grid relative overflow-hidden pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="site-container">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <Link to="/projects" className="link-arrow text-sm">
              <ArrowLeft size={15} /> All Projects
            </Link>
            <span className="text-xs font-medium" style={{ color: 'var(--text-3)' }}>
              Case Study {idx + 1} of {PROJECTS.length}
            </span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow>{project.category}</Eyebrow>
                {project.liveUrl && (
                  <span className="badge-live">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#3ddc97]" />
                    Live Platform
                  </span>
                )}
              </div>

              <h1
                className="font-display mt-4 font-semibold tracking-[-0.038em] text-[#f0f7ff]"
                style={{ fontSize: 'clamp(30px, 4.4vw, 56px)', lineHeight: 1.05 }}
              >
                {project.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm" style={{ color: 'var(--text-3)' }}>
                <span>{project.role}</span>
                <span>·</span>
                <span>{project.date}</span>
                <span>·</span>
                <span>{project.visibility}</span>
              </div>

              <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--text-2)' }}>
                {project.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Visit Live Site <ArrowUpRight size={16} />
                  </a>
                )}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={project.liveUrl ? 'btn-ghost' : 'btn-primary'}
                  >
                    View on GitHub <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <div className="glass inline-flex items-center gap-2 px-4 py-3 text-xs font-medium" style={{ color: 'var(--text-2)' }}>
                    <Lock size={14} style={{ color: 'var(--cyan)' }} />
                    <span>{project.repoNote}</span>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            <IsoScene variant="join" />
          </div>
        </div>
      </section>

      {/* Banner & 4-Metric Strip */}
      <section className="section-line py-14 lg:py-16">
        <div className="site-container">
          <Reveal>
            <div className="glass overflow-hidden">
              <ProjectVisualHeader project={project} />
              <div
                className="grid grid-cols-2 gap-6 p-6 sm:grid-cols-4 sm:p-7"
                style={{ backgroundColor: 'rgba(14, 27, 61, 0.55)' }}
              >
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-xs font-medium uppercase tracking-[0.1em]" style={{ color: 'var(--text-3)' }}>
                      {m.label}
                    </div>
                    <div className="font-display mt-1 text-lg font-semibold text-[#f0f7ff] sm:text-xl">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Detailed Engineering Breakdown */}
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <section className="glass p-6 sm:p-8">
              <Reveal>
                <div className="mb-6 flex items-center gap-2.5">
                  <Layers size={19} style={{ color: 'var(--cyan)' }} />
                  <h2 className="font-display text-xl font-semibold text-[#f0f7ff]">
                    How It Works — System Architecture
                  </h2>
                </div>
              </Reveal>

              <div className="space-y-3.5">
                {project.architecture.map((step, sIdx) => (
                  <Reveal key={`${project.slug}-${step.stage}`} delay={sIdx * 60}>
                    <div className="chip-card flex gap-4 p-4 sm:p-5">
                      <span
                        className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border text-xs font-semibold"
                        style={{
                          borderColor: 'rgba(0, 198, 255, 0.38)',
                          backgroundColor: 'rgba(0, 198, 255, 0.08)',
                          color: 'var(--cyan)',
                        }}
                      >
                        0{sIdx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#f0f7ff]">
                          {step.stage}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <div className="flex flex-col gap-6">
              <Reveal delay={80}>
                <section className="glass p-6 sm:p-7">
                  <h2 className="font-display text-lg font-semibold text-[#f0f7ff]">
                    The Challenge
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--text-2)' }}>
                    {project.problem}
                  </p>
                </section>
              </Reveal>

              <Reveal delay={120}>
                <section className="glass p-6 sm:p-7">
                  <h2 className="font-display mb-3.5 text-lg font-semibold text-[#f0f7ff]">
                    Key Outcomes
                  </h2>
                  <ul className="space-y-3 text-[15px] leading-relaxed" style={{ color: 'var(--text-2)' }}>
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0" style={{ color: 'var(--cyan)' }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal delay={160}>
                <section className="glass p-6 sm:p-7">
                  <div className="mb-3.5 flex items-center gap-2">
                    <FolderTree size={16} style={{ color: 'var(--cyan)' }} />
                    <h2 className="font-display text-base font-semibold text-[#f0f7ff]">
                      Key Project Modules
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.modules.map((mod) => (
                      <code
                        key={mod}
                        className="font-code rounded-[4px] border px-2.5 py-1 text-xs"
                        style={{
                          borderColor: 'var(--line)',
                          backgroundColor: 'var(--bg-2)',
                          color: 'var(--text-2)',
                        }}
                      >
                        {mod}
                      </code>
                    ))}
                  </div>
                </section>
              </Reveal>
            </div>
          </div>

          {/* Previous / Next Navigation */}
          <Reveal delay={80}>
            <div className="mt-12 grid gap-4 pb-8 sm:grid-cols-2">
              <Link
                to={`/projects/${prev.slug}`}
                className="glass glass-hover group flex items-center justify-between gap-4 p-6"
              >
                <div>
                  <div className="text-xs font-medium" style={{ color: 'var(--text-3)' }}>
                    ← Previous Case Study
                  </div>
                  <div className="font-display mt-1 text-lg font-semibold text-[#f0f7ff] transition-colors group-hover:text-[#00c6ff]">
                    {prev.shortTitle}
                  </div>
                </div>
                <ArrowLeft size={17} style={{ color: 'var(--cyan)' }} />
              </Link>

              <Link
                to={`/projects/${next.slug}`}
                className="glass glass-hover group flex items-center justify-between gap-4 p-6 text-right"
              >
                <ArrowRight size={17} style={{ color: 'var(--cyan)' }} />
                <div>
                  <div className="text-xs font-medium" style={{ color: 'var(--text-3)' }}>
                    Next Case Study →
                  </div>
                  <div className="font-display mt-1 text-lg font-semibold text-[#f0f7ff] transition-colors group-hover:text-[#00c6ff]">
                    {next.shortTitle}
                  </div>
                </div>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
