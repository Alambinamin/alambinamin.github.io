import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Cpu, Download, GraduationCap, Server, Shield } from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import HeroGlobe from '../components/HeroGlobe';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_DOMAINS } from '../data/portfolio';

const PILLAR_ICONS = {
  enterprise: Server,
  security: Shield,
  fullstack: Code2,
};

export default function HomePage() {
  const flagshipProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div>
      {/* 1. Editorial Hero + Interactive Pixel-Dot Globe */}
      <section className="frame-grid relative flex min-h-[min(92svh,880px)] items-center overflow-hidden pt-28 pb-20">
        <HeroGlobe />

        <div className="site-container relative z-10">
          <div className="max-w-[780px]">
            <Eyebrow>Systems Engineer &amp; Full-Stack Developer</Eyebrow>

            <h1
              className="font-display mt-5 font-semibold tracking-[-0.045em] text-[#f0f7ff]"
              style={{ fontSize: 'clamp(38px, 5.6vw, 80px)', lineHeight: 1.0 }}
            >
              <span className="grad-text-frame">Reliable</span> systems.
              <br />
              Modern software.
            </h1>

            <p
              className="mt-6 max-w-[54ch] text-lg leading-[1.68] sm:text-[19px]"
              style={{ color: 'var(--text-2)' }}
            >
              Hi, I&rsquo;m <strong className="font-semibold text-[#f0f7ff]">{PROFILE.name}</strong> — a{' '}
              {PROFILE.roleTitle} at <strong className="font-semibold text-[#f0f7ff]">{PROFILE.company}</strong> in Dhaka.
              I deploy and maintain HPE Enterprise infrastructure for corporate and banking data centers, and build
              network defense tools and full-stack web platforms.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link to="/projects" className="btn-primary">
                Explore projects <ArrowRight size={16} className="arrow-move" />
              </Link>
              <Link to="/contact" className="btn-ghost">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who I Am + 4-Metric Hairline Strip */}
      <section className="section-line py-20 lg:py-28">
        <div className="site-container">
          <Reveal>
            <Eyebrow>Who I Am</Eyebrow>
            <h2
              className="font-display mt-4 max-w-4xl font-semibold tracking-[-0.035em]"
              style={{ fontSize: 'clamp(30px, 4.2vw, 52px)', lineHeight: 1.08 }}
            >
              Enterprise data center operations.{' '}
              <span className="grad-text-frame">Grounded in real-world software.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[330px_1fr] lg:gap-16">
            <Reveal>
              <div className="glass p-5">
                <div className="overflow-hidden rounded-[6px] border" style={{ borderColor: 'var(--line)' }}>
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="aspect-[4/4.2] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display text-base font-semibold text-[#f0f7ff]">{PROFILE.name}</div>
                    <div className="mt-0.5 text-xs" style={{ color: 'var(--text-2)' }}>
                      {PROFILE.roleTitle}
                    </div>
                  </div>
                  <span className="badge-live shrink-0">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#3ddc97]" />
                    Active
                  </span>
                </div>
                <div className="mt-3 border-t pt-3 text-xs" style={{ borderColor: 'var(--line)', color: 'var(--text-3)' }}>
                  {PROFILE.company} · Baridhara &amp; Motijheel, Dhaka
                </div>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <div className="min-w-0">
                <div className="space-y-4 text-[16.5px] leading-[1.75]" style={{ color: 'var(--text-2)' }}>
                  <p>{PROFILE.aboutParagraphs[0]}</p>
                  <p>{PROFILE.aboutParagraphs[1]}</p>
                </div>

                <div
                  className="my-8 grid grid-cols-2 gap-6 border-y py-6 sm:grid-cols-4"
                  style={{ borderColor: 'var(--line)' }}
                >
                  {PROFILE.overviewMetrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-2xl font-semibold text-[#f0f7ff] sm:text-[28px]">
                        {m.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold" style={{ color: 'var(--cyan)' }}>
                        {m.label}
                      </div>
                      <div className="mt-0.5 text-xs" style={{ color: 'var(--text-3)' }}>
                        {m.detail}
                      </div>
                    </div>
                  ))}
                </div>

                <Link to="/experience" className="link-arrow">
                  Read full career &amp; academic background <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. What I Do — 3 Core Pillars */}
      <section className="section-line py-20 lg:py-28">
        <div className="site-container">
          <Reveal>
            <div className="mb-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <Eyebrow>Core Expertise</Eyebrow>
                <h2
                  className="font-display mt-3 font-semibold tracking-[-0.035em]"
                  style={{ fontSize: 'clamp(30px, 4vw, 50px)', lineHeight: 1.08 }}
                >
                  Three disciplines working as one framework.
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <p className="mb-3 max-w-md text-base leading-relaxed" style={{ color: 'var(--text-2)' }}>
                  From physical HPE server racks in banking data centers to packet-level network defense and full-stack TypeScript web platforms.
                </p>
                <Link to="/skills" className="link-arrow">
                  Explore all technical skills <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {PROFILE.corePillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id] || Server;
              return (
                <Reveal key={pillar.id} delay={idx * 70}>
                  <article className="glass glass-hover flex h-full flex-col gap-4 p-7">
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-[6px] border"
                        style={{
                          borderColor: 'rgba(0, 198, 255, 0.35)',
                          backgroundColor: 'rgba(0, 198, 255, 0.08)',
                          color: 'var(--cyan)',
                          boxShadow: '0 0 18px rgba(0, 198, 255, 0.18)',
                        }}
                      >
                        <Icon size={20} />
                      </div>
                      <span
                        className="font-display text-xs font-semibold tracking-[0.12em]"
                        style={{ color: 'var(--text-3)' }}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#f0f7ff]">
                      {pillar.title}
                    </h3>

                    <p className="text-[15px] leading-relaxed" style={{ color: 'var(--text-2)' }}>
                      {pillar.summary}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                      {pillar.highlights.map((h) => (
                        <span key={h} className="tag-chip">
                          {h}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Engineering Projects */}
      <section className="section-line py-20 lg:py-28">
        <div className="site-container">
          <Reveal>
            <div className="mb-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <Eyebrow>Featured Work</Eyebrow>
                <h2
                  className="font-display mt-3 font-semibold tracking-[-0.035em]"
                  style={{ fontSize: 'clamp(30px, 4vw, 50px)', lineHeight: 1.08 }}
                >
                  Selected software &amp; security case studies.
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <p className="mb-3 max-w-md text-base leading-relaxed" style={{ color: 'var(--text-2)' }}>
                  Clear step-by-step breakdowns of enterprise ERP systems, award-winning intrusion detection, and live web platforms.
                </p>
                <Link to="/projects" className="link-arrow">
                  Browse all {PROJECTS.length} projects <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {flagshipProjects.map((project, idx) => (
              <Reveal
                key={project.slug}
                delay={idx * 75}
                className={idx === 0 ? 'md:col-span-2' : ''}
              >
                <ProjectCard project={project} featuredWide={idx === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Career & Education Snapshot */}
      <section className="section-line py-20 lg:py-28">
        <div className="site-container">
          <Reveal>
            <div className="mb-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <Eyebrow>Career &amp; Education</Eyebrow>
                <h2
                  className="font-display mt-3 font-semibold tracking-[-0.035em]"
                  style={{ fontSize: 'clamp(30px, 4vw, 50px)', lineHeight: 1.08 }}
                >
                  Where I&rsquo;ve worked and studied.
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <p className="mb-3 max-w-md text-base leading-relaxed" style={{ color: 'var(--text-2)' }}>
                  Hands-on field engineering across corporate and banking data centers, customer IT operations, and CSE foundations.
                </p>
                <Link to="/experience" className="link-arrow">
                  Full experience &amp; certifications <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            {EXPERIENCE.map((job, idx) => (
              <Reveal key={job.company} delay={idx * 70}>
                <Link
                  to="/experience"
                  className="glass glass-hover group flex flex-col justify-between gap-5 p-6 sm:p-7 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="font-display text-xs font-semibold uppercase tracking-[0.12em]"
                        style={{ color: 'var(--cyan)' }}
                      >
                        {job.company}
                      </span>
                      <span style={{ color: 'var(--text-3)' }}>·</span>
                      <span className="text-xs" style={{ color: 'var(--text-3)' }}>
                        {job.period}
                      </span>
                      {job.current && (
                        <span className="badge-live">
                          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#3ddc97]" />
                          Current Role
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-2 text-xl font-semibold text-[#f0f7ff] transition-colors group-hover:text-[#00c6ff] sm:text-2xl">
                      {job.role}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                      {job.pillars[0].detail}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                    {job.tools.slice(0, 3).map((tool) => (
                      <span key={tool} className="tag-chip">
                        {tool}
                      </span>
                    ))}
                    <span
                      className="ml-1 flex h-9 w-9 items-center justify-center rounded-[4px] border transition-colors group-hover:border-[#00c6ff] group-hover:text-[#00c6ff]"
                      style={{ borderColor: 'var(--line-2)', color: 'var(--text-2)' }}
                    >
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}

            <Reveal delay={140}>
              <Link
                to="/experience"
                className="glass glass-hover group flex flex-col justify-between gap-5 p-6 sm:p-7 lg:flex-row lg:items-center"
              >
                <div className="min-w-0 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="font-display inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em]"
                      style={{ color: 'var(--cyan)' }}
                    >
                      <GraduationCap size={14} /> Education
                    </span>
                    <span style={{ color: 'var(--text-3)' }}>·</span>
                    <span className="text-xs" style={{ color: 'var(--text-3)' }}>
                      {EDUCATION.period}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-semibold text-[#f0f7ff] transition-colors group-hover:text-[#00c6ff] sm:text-2xl">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-1.5 text-sm" style={{ color: 'var(--text-2)' }}>
                    {EDUCATION.institution} · {EDUCATION.location}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                  {EDUCATION.coursework.slice(0, 3).map((c) => (
                    <span key={c} className="tag-chip">
                      {c}
                    </span>
                  ))}
                  <span
                    className="ml-1 flex h-9 w-9 items-center justify-center rounded-[4px] border transition-colors group-hover:border-[#00c6ff] group-hover:text-[#00c6ff]"
                    style={{ borderColor: 'var(--line-2)', color: 'var(--text-2)' }}
                  >
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Technical Stack Circuit Board */}
      <section className="section-line py-20 lg:py-28">
        <div className="site-container">
          <Reveal>
            <div className="mb-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <Eyebrow>Technical Stack</Eyebrow>
                <h2
                  className="font-display mt-3 font-semibold tracking-[-0.035em]"
                  style={{ fontSize: 'clamp(30px, 4vw, 50px)', lineHeight: 1.08 }}
                >
                  Tools behind every deployment.
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <p className="mb-3 max-w-md text-base leading-relaxed" style={{ color: 'var(--text-2)' }}>
                  Practical technologies used daily across server rooms, security labs, relational databases, and web frontends.
                </p>
                <Link to="/skills" className="link-arrow">
                  View full stack &amp; contest awards <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="circuit-board p-5 sm:p-8">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {SKILL_DOMAINS.map((dom) => (
                  <div key={dom.id} className="chip-card flex flex-col p-6">
                    <div className="flex items-center justify-between">
                      <Cpu size={17} style={{ color: 'var(--cyan)' }} />
                      <span className="text-xs font-medium" style={{ color: 'var(--text-3)' }}>
                        {dom.items.length} core areas
                      </span>
                    </div>
                    <h3 className="font-display mt-4 text-lg font-semibold text-[#f0f7ff]">
                      {dom.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-3)' }}>
                      {dom.tagline}
                    </p>
                    <ul className="mt-5 space-y-2 border-t pt-4 text-xs" style={{ borderColor: 'var(--line)', color: 'var(--text-2)' }}>
                      {dom.items.map((item) => (
                        <li key={item.name} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 bg-[#00c6ff]" />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Bottom Ambient Glow CTA Banner */}
      <section className="pt-6 pb-24">
        <div className="site-container">
          <Reveal>
            <div className="glass relative overflow-hidden px-6 py-16 text-center sm:px-14 sm:py-20">
              <div
                aria-hidden="true"
                className="cta-glow pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[min(640px,90vw)] -translate-x-1/2 rounded-full"
              />
              <div className="relative z-10 mx-auto max-w-2xl">
                <Eyebrow className="justify-center">Work Together</Eyebrow>
                <h2
                  className="font-display mt-4 font-semibold tracking-[-0.035em] text-[#f0f7ff]"
                  style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.08 }}
                >
                  Ready to support or build mission-critical systems.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed" style={{ color: 'var(--text-2)' }}>
                  Reach out directly for enterprise systems engineering, security collaboration, or full-stack software roles —{' '}
                  <a href={`mailto:${PROFILE.corporateEmail}`} className="text-[#00c6ff] hover:underline">
                    {PROFILE.corporateEmail}
                  </a>{' '}
                  ·{' '}
                  <a href={`tel:${PROFILE.phone}`} className="text-[#f0f7ff] hover:underline">
                    {PROFILE.phone}
                  </a>
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <Link to="/contact" className="btn-primary">
                    Contact &amp; Resume <ArrowRight size={16} className="arrow-move" />
                  </Link>
                  <a
                    href={PROFILE.cvUrl}
                    download="Md_Nurul_Alam_CV.pdf"
                    className="btn-ghost"
                  >
                    <Download size={16} /> Download CV (PDF)
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
