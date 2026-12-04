import { Award, Briefcase, GraduationCap, MapPin, Server } from 'lucide-react';
import Reveal from '../components/Reveal';
import { EDUCATION, EXPERIENCE, LEADERSHIP_AND_CERTS } from '../data/portfolio';

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-[1140px] px-6 pt-12 pb-20">
      <Reveal>
        <div className="mb-10">
          <span className="font-mono-ui text-xs uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
            01 · Career &amp; Credentials
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
            Enterprise Systems, IT Support &amp; Education
          </h1>
          <p className="mt-2 max-w-2xl text-base" style={{ color: 'var(--ink-secondary)' }}>
            Production engineering across corporate and banking data centers, customer endpoint operations, academic foundations, and community leadership.
          </p>
        </div>
      </Reveal>

      <div className="space-y-6">
        {EXPERIENCE.map((job, idx) => (
          <Reveal key={job.company} delay={idx * 90}>
            <article
              className="surface-card rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8"
              style={{ borderColor: job.current ? 'var(--border-strong)' : 'var(--border-subtle)' }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-6" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: job.current ? 'var(--accent-soft)' : 'var(--amber-soft)',
                      color: job.current ? 'var(--accent)' : 'var(--amber)',
                    }}
                  >
                    {job.current ? <Server size={22} /> : <Briefcase size={22} />}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-display text-xl font-bold sm:text-2xl">{job.role}</h2>
                      {job.current && (
                        <span
                          className="font-mono-ui inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                        >
                          <span className="pulse-dot h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                          Current Role
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-base font-medium" style={{ color: 'var(--accent)' }}>
                      {job.company}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                      <MapPin size={12} /> {job.location}
                    </div>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="font-mono-ui text-sm font-semibold" style={{ color: 'var(--amber)' }}>
                    {job.period}
                  </div>
                  <div className="font-mono-ui mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {job.scope}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {job.pillars.map((pillar) => (
                  <div key={pillar.title} className="surface-inset h-full rounded-xl p-4">
                    <h3 className="font-display text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {job.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-ui rounded-md border px-2.5 py-1 text-xs"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--surface-elevated)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={100}>
        <section className="surface-card mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-start gap-4">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <GraduationCap size={20} />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold">{EDUCATION.degree}</h2>
                <div className="mt-0.5 text-sm font-medium" style={{ color: 'var(--ink-secondary)' }}>
                  {EDUCATION.institution} · {EDUCATION.location}
                </div>
              </div>
            </div>
            <span className="font-mono-ui text-sm font-medium" style={{ color: 'var(--amber)' }}>
              {EDUCATION.period}
            </span>
          </div>

          <div className="mt-5">
            <div className="font-mono-ui mb-3 text-xs uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Relevant Coursework
            </div>
            <div className="flex flex-wrap gap-2">
              {EDUCATION.coursework.map((course) => (
                <span
                  key={course}
                  className="font-mono-ui rounded-lg px-3 py-1.5 text-xs"
                  style={{ backgroundColor: 'var(--surface-inset)', color: 'var(--ink-secondary)' }}
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <section className="mt-10">
        <Reveal>
          <h2 className="font-display mb-5 text-2xl font-semibold">Leadership &amp; Certifications</h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {LEADERSHIP_AND_CERTS.map((item, idx) => (
            <Reveal key={item.org} delay={idx * 70}>
              <article className="surface-card flex h-full flex-col gap-2.5 rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-ui inline-flex items-center gap-1.5 rounded px-2.5 py-0.5 text-[11px]"
                    style={{ backgroundColor: 'var(--amber-soft)', color: 'var(--amber)' }}
                  >
                    <Award size={12} /> {item.type}
                  </span>
                  <span className="font-mono-ui text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {item.period}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold">{item.org}</h3>
                <div className="text-sm italic" style={{ color: 'var(--accent)' }}>
                  {item.role}
                </div>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {item.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
