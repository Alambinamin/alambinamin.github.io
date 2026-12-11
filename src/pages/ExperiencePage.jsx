import { Award, Briefcase, GraduationCap, MapPin, Server } from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import IsoScene from '../components/IsoScene';
import Reveal from '../components/Reveal';
import { EDUCATION, EXPERIENCE, LEADERSHIP_AND_CERTS } from '../data/portfolio';

export default function ExperiencePage() {
  return (
    <div>
      <section className="frame-grid relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="site-container">
          <div className="grid items-center gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:gap-14">
            <Reveal>
              <Eyebrow>Career &amp; Credentials</Eyebrow>
              <h1
                className="font-display mt-4 font-semibold tracking-[-0.04em] text-[#f0f7ff]"
                style={{ fontSize: 'clamp(36px, 5.2vw, 68px)', lineHeight: 1.02 }}
              >
                Enterprise infrastructure, <span className="grad-text-frame">IT operations</span>, and education.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--text-2)' }}>
                Hands-on field engineering across corporate and banking data centers in Dhaka, customer endpoint operations, academic training, and community leadership.
              </p>
            </Reveal>

            <IsoScene variant="climb" />
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="section-line py-16 lg:py-20">
        <div className="site-container space-y-6">
          {EXPERIENCE.map((job, idx) => (
            <Reveal key={job.company} delay={idx * 80}>
              <article className={job.current ? 'glass-feature p-6 sm:p-9' : 'glass p-6 sm:p-9'}>
                <div
                  className="flex flex-wrap items-start justify-between gap-4 border-b pb-6"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] border"
                      style={{
                        borderColor: 'rgba(0, 198, 255, 0.35)',
                        backgroundColor: 'rgba(0, 198, 255, 0.09)',
                        color: 'var(--cyan)',
                      }}
                    >
                      {job.current ? <Server size={22} /> : <Briefcase size={22} />}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-display text-xl font-semibold text-[#f0f7ff] sm:text-2xl">
                          {job.role}
                        </h2>
                        {job.current && (
                          <span className="badge-live">
                            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#3ddc97]" />
                            Current Role
                          </span>
                        )}
                      </div>

                      <div className="mt-1 text-base font-medium" style={{ color: 'var(--cyan)' }}>
                        {job.company}
                      </div>

                      <div className="mt-1 flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-2)' }}>
                        <MapPin size={13} /> {job.location}
                      </div>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="font-display text-sm font-semibold text-[#f0f7ff]">
                      {job.period}
                    </div>
                    <div className="mt-1 text-xs" style={{ color: 'var(--text-2)' }}>
                      {job.scope}
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {job.pillars.map((pillar) => (
                    <div key={pillar.title} className="chip-card h-full p-5">
                      <h3 className="font-display text-sm font-semibold text-[#f0f7ff]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tools.map((tool) => (
                    <span key={tool} className="tag-chip">
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="section-line py-16 lg:py-20">
        <div className="site-container">
          <Reveal>
            <Eyebrow>Education</Eyebrow>
            <h2 className="font-display mt-3 mb-8 text-2xl font-semibold text-[#f0f7ff] sm:text-3xl">
              Academic Foundation
            </h2>
          </Reveal>

          <Reveal delay={60}>
            <div className="glass p-6 sm:p-8">
              <div
                className="flex flex-wrap items-start justify-between gap-4 border-b pb-5"
                style={{ borderColor: 'var(--line)' }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border"
                    style={{
                      borderColor: 'rgba(0, 198, 255, 0.35)',
                      backgroundColor: 'rgba(0, 198, 255, 0.08)',
                      color: 'var(--cyan)',
                    }}
                  >
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#f0f7ff]">
                      {EDUCATION.degree}
                    </h3>
                    <div className="mt-1 text-sm" style={{ color: 'var(--text-2)' }}>
                      {EDUCATION.institution} · {EDUCATION.location}
                    </div>
                  </div>
                </div>

                <span className="badge-cyan">{EDUCATION.period}</span>
              </div>

              <div className="mt-5">
                <div
                  className="font-display mb-3 text-xs font-semibold uppercase tracking-[0.12em]"
                  style={{ color: 'var(--text-3)' }}
                >
                  Core Coursework
                </div>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((course) => (
                    <span key={course} className="tag-chip">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leadership & Certifications */}
      <section className="section-line py-16 pb-24 lg:py-20">
        <div className="site-container">
          <Reveal>
            <Eyebrow>Leadership &amp; Certifications</Eyebrow>
            <h2 className="font-display mt-3 mb-8 text-2xl font-semibold text-[#f0f7ff] sm:text-3xl">
              Community Initiatives &amp; Specialized Training
            </h2>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {LEADERSHIP_AND_CERTS.map((item, idx) => (
              <Reveal key={item.org} delay={idx * 65}>
                <article className="glass glass-hover flex h-full flex-col gap-3 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge-cyan">
                      <Award size={12} /> {item.type}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--text-3)' }}>
                      {item.period}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#f0f7ff]">
                    {item.org}
                  </h3>
                  <div className="text-sm font-medium" style={{ color: 'var(--cyan)' }}>
                    {item.role}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                    {item.desc}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
