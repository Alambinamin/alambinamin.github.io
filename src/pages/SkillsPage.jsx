import { useState } from 'react';
import { Trophy } from 'lucide-react';
import Reveal from '../components/Reveal';
import { ACHIEVEMENTS, LANGUAGES, SKILL_DOMAINS } from '../data/portfolio';

export default function SkillsPage() {
  const [activeDomain, setActiveDomain] = useState('all');

  const domains =
    activeDomain === 'all' ? SKILL_DOMAINS : SKILL_DOMAINS.filter((d) => d.id === activeDomain);

  return (
    <div className="mx-auto max-w-[1140px] px-6 pt-12 pb-20">
      <Reveal>
        <div className="mb-8">
          <span className="font-mono-ui text-xs uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
            03 · Capabilities &amp; Systems Lab
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
            Technical Stack &amp; Competitive Programming
          </h1>
          <p className="mt-2 max-w-2xl text-base" style={{ color: 'var(--ink-secondary)' }}>
            Applied tooling across enterprise HPE infrastructure, packet-level security defense, full-stack TypeScript/Python systems, and algorithmic problem solving.
          </p>
        </div>
      </Reveal>

      <Reveal delay={50}>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter skill domain">
          <button
            type="button"
            onClick={() => setActiveDomain('all')}
            aria-pressed={activeDomain === 'all'}
            className="font-mono-ui cursor-pointer rounded-xl border px-3.5 py-2 text-xs transition-colors"
            style={{
              borderColor: activeDomain === 'all' ? 'var(--accent)' : 'var(--border-subtle)',
              backgroundColor: activeDomain === 'all' ? 'var(--accent-soft)' : 'var(--surface)',
              color: activeDomain === 'all' ? 'var(--accent)' : 'var(--ink-secondary)',
            }}
          >
            All Domains
          </button>
          {SKILL_DOMAINS.map((dom) => {
            const active = activeDomain === dom.id;
            return (
              <button
                key={dom.id}
                type="button"
                onClick={() => setActiveDomain(dom.id)}
                aria-pressed={active}
                className="font-mono-ui cursor-pointer rounded-xl border px-3.5 py-2 text-xs transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {dom.name}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {domains.map((domain, idx) => (
          <Reveal key={`${activeDomain}-${domain.id}`} delay={(idx % 2) * 80}>
            <section className="surface-card flex h-full flex-col rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5">
              <h2 className="font-display text-xl font-semibold">{domain.name}</h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-muted)' }}>
                {domain.tagline}
              </p>

              <div className="mt-5 space-y-3">
                {domain.items.map((item) => (
                  <div key={item.name} className="surface-inset rounded-xl p-3.5">
                    <div className="font-mono-ui text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                      {item.name}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {item.context}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      <section className="mt-14">
        <Reveal>
          <h2 className="font-display mb-5 text-2xl font-semibold">Competitive Programming &amp; Recognition</h2>
        </Reveal>

        <Reveal delay={70}>
          <div className="surface-card mb-6 overflow-hidden rounded-2xl">
            <div
              className="font-mono-ui border-b px-5 py-3 text-xs"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-muted)',
              }}
            >
              $ cat ~/competitive_programming/summary.log
            </div>

            <div className="grid grid-cols-2 divide-x divide-y sm:grid-cols-4 sm:divide-y-0" style={{ borderColor: 'var(--border-subtle)' }}>
              {ACHIEVEMENTS.stats.map((st) => (
                <div key={st.label} className="p-5" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="font-display font-mono-ui text-2xl font-bold sm:text-3xl" style={{ color: 'var(--accent)' }}>
                    {st.value}
                  </div>
                  <div className="font-mono-ui mt-1 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

            <ul className="space-y-2 border-t p-5 text-sm" style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}>
              {ACHIEVEMENTS.bullets.map((b, i) => (
                <li key={i} className="relative pl-5">
                  <span className="absolute left-0" style={{ color: 'var(--accent)' }}>
                    ✓
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal delay={110}>
            <div className="surface-card flex h-full items-start gap-4 rounded-2xl p-6">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'var(--amber-soft)', color: 'var(--amber)' }}
              >
                <Trophy size={18} />
              </div>
              <div>
                <blockquote className="text-[15px] italic leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  &ldquo;{ACHIEVEMENTS.award.quote}&rdquo;
                </blockquote>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span
                    className="font-mono-ui rounded px-2.5 py-1 text-xs font-medium"
                    style={{ backgroundColor: 'var(--amber-soft)', color: 'var(--amber)' }}
                  >
                    {ACHIEVEMENTS.award.badge}
                  </span>
                  <span className="font-mono-ui text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {ACHIEVEMENTS.award.course}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="surface-card flex h-full flex-col justify-center gap-4 rounded-2xl p-6">
              {LANGUAGES.map((lang) => (
                <div key={lang.name}>
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="font-display text-sm font-semibold">{lang.name}</span>
                    <span className="font-mono-ui text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {lang.level}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--surface-inset)' }}>
                    <div className="h-full rounded-full" style={{ width: `${lang.pct}%`, backgroundColor: 'var(--accent)' }} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
