import { useState } from 'react';
import { CheckCircle2, Trophy } from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import IsoScene from '../components/IsoScene';
import Reveal from '../components/Reveal';
import { ACHIEVEMENTS, LANGUAGES, SKILL_DOMAINS } from '../data/portfolio';

export default function SkillsPage() {
  const [activeDomain, setActiveDomain] = useState('all');

  const domains =
    activeDomain === 'all' ? SKILL_DOMAINS : SKILL_DOMAINS.filter((d) => d.id === activeDomain);

  return (
    <div>
      <section className="frame-grid relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="site-container">
          <div className="grid items-center gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:gap-14">
            <Reveal>
              <Eyebrow>Technical Capabilities</Eyebrow>
              <h1
                className="font-display mt-4 font-semibold tracking-[-0.04em] text-[#f0f7ff]"
                style={{ fontSize: 'clamp(36px, 5.2vw, 68px)', lineHeight: 1.02 }}
              >
                Practical tooling &amp; <span className="grad-text-frame">problem solving</span>.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--text-2)' }}>
                Hands-on skills spanning HPE Enterprise data center hardware, network security analysis, TypeScript/Python full-stack development, and 1,000+ solved algorithmic problems.
              </p>
            </Reveal>

            <IsoScene variant="build" />
          </div>
        </div>
      </section>

      <section className="section-line py-14 lg:py-20">
        <div className="site-container">
          <Reveal>
            <div className="segmented-bar mb-10" role="group" aria-label="Filter skill domain">
              <button
                type="button"
                data-active={activeDomain === 'all'}
                aria-pressed={activeDomain === 'all'}
                onClick={() => setActiveDomain('all')}
                className="segmented-btn"
              >
                All Domains
              </button>
              {SKILL_DOMAINS.map((dom) => (
                <button
                  key={dom.id}
                  type="button"
                  data-active={activeDomain === dom.id}
                  aria-pressed={activeDomain === dom.id}
                  onClick={() => setActiveDomain(dom.id)}
                  className="segmented-btn"
                >
                  {dom.name}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {domains.map((domain, idx) => (
              <Reveal key={`${activeDomain}-${domain.id}`} delay={(idx % 2) * 70}>
                <section className="glass flex h-full flex-col p-6 sm:p-7">
                  <h2 className="font-display text-xl font-semibold text-[#f0f7ff]">
                    {domain.name}
                  </h2>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-3)' }}>
                    {domain.tagline}
                  </p>

                  <div className="mt-5 space-y-3">
                    {domain.items.map((item) => (
                      <div key={item.name} className="chip-card p-4">
                        <div className="font-display text-sm font-semibold" style={{ color: 'var(--cyan)' }}>
                          {item.name}
                        </div>
                        <div className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                          {item.context}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-line py-16 pb-24 lg:py-20">
        <div className="site-container">
          <Reveal>
            <Eyebrow>Competitive Programming &amp; Honors</Eyebrow>
            <h2 className="font-display mt-3 mb-8 text-2xl font-semibold text-[#f0f7ff] sm:text-3xl">
              Algorithmic Track Record &amp; Academic Recognition
            </h2>
          </Reveal>

          <Reveal delay={60}>
            <div className="glass mb-6 overflow-hidden">
              <div
                className="grid grid-cols-2 gap-6 border-b p-6 sm:grid-cols-4 sm:p-8"
                style={{ borderColor: 'var(--line)', backgroundColor: 'rgba(14, 27, 61, 0.5)' }}
              >
                {ACHIEVEMENTS.stats.map((st) => (
                  <div key={st.label}>
                    <div className="font-display text-2xl font-semibold text-[#f0f7ff] sm:text-3xl">
                      {st.value}
                    </div>
                    <div className="mt-1 text-xs font-medium uppercase tracking-[0.08em]" style={{ color: 'var(--cyan)' }}>
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              <ul className="space-y-3 p-6 text-[15px] sm:p-8" style={{ color: 'var(--text-2)' }}>
                {ACHIEVEMENTS.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" style={{ color: 'var(--cyan)' }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <Reveal delay={100}>
              <div className="glass-feature flex h-full items-start gap-4 p-6 sm:p-7">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border"
                  style={{
                    borderColor: 'rgba(0, 198, 255, 0.45)',
                    backgroundColor: 'rgba(0, 198, 255, 0.12)',
                    color: 'var(--cyan)',
                  }}
                >
                  <Trophy size={19} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="badge-cyan">{ACHIEVEMENTS.award.badge}</span>
                    <span className="text-xs" style={{ color: 'var(--text-2)' }}>
                      {ACHIEVEMENTS.award.course}
                    </span>
                  </div>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-[#f0f7ff]">
                    &ldquo;{ACHIEVEMENTS.award.quote}&rdquo;
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="glass flex h-full flex-col justify-center gap-5 p-6 sm:p-7">
                <div className="font-display text-sm font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--cyan)' }}>
                  Spoken Languages
                </div>
                {LANGUAGES.map((lang) => (
                  <div key={lang.name}>
                    <div className="mb-1.5 flex items-baseline justify-between">
                      <span className="font-display text-sm font-semibold text-[#f0f7ff]">{lang.name}</span>
                      <span className="text-xs" style={{ color: 'var(--text-3)' }}>
                        {lang.level}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-2)' }}>
                      <div className="h-full rounded-full bg-[#00c6ff]" style={{ width: `${lang.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
