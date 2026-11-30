import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Mail, Terminal } from 'lucide-react';
import { PROFILE, TERMINAL_VIEWS } from '../data/portfolio';

const TAB_KEYS = ['whoami', 'hpe-ops', 'security-lab', 'stack'];

export default function HeroTerminal() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('whoami');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const currentView = TERMINAL_VIEWS[activeTab];

  return (
    <section className="relative pt-12 pb-14 sm:pt-16 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[min(680px,100vw)] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)' }}
      />

      <div className="relative grid items-start gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
        <div className="card-enter min-w-0">
          <div
            className="font-mono-ui mb-5 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <span className="pulse-dot h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
            <span>Data Edge Limited · Baridhara &amp; Motijheel, Dhaka</span>
          </div>

          <h1 className="font-display mb-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
            {PROFILE.name}
          </h1>

          <div className="font-mono-ui mb-4 flex min-h-[1.75rem] items-center text-base sm:text-lg" style={{ color: 'var(--accent)' }}>
            <span>{PROFILE.roles[roleIndex]}</span>
          </div>

          <p className="mb-7 max-w-xl text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="font-mono-ui inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-transform active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
                boxShadow: '0 8px 24px -10px var(--accent-glow)',
              }}
            >
              Explore case studies <ArrowRight size={15} />
            </Link>

            <a
              href={PROFILE.cvUrl}
              download="Md_Nurul_Alam_CV.pdf"
              className="font-mono-ui inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-colors"
              style={{
                borderColor: 'var(--amber)',
                color: 'var(--amber)',
                backgroundColor: 'var(--amber-soft)',
              }}
            >
              <Download size={15} /> Download CV
            </a>

            <Link
              to="/contact"
              className="font-mono-ui inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-colors"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <Mail size={15} /> Contact &amp; Resume
            </Link>
          </div>
        </div>

        <div className="surface-card card-enter min-w-0 overflow-hidden rounded-2xl" style={{ animationDelay: '100ms' }}>
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
            style={{
              backgroundColor: 'var(--surface-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="font-mono-ui ml-2 flex items-center gap-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                <Terminal size={12} /> reaz@data-edge: ~
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Terminal views">
              {TAB_KEYS.map((key) => {
                const selected = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(key)}
                    className="font-mono-ui cursor-pointer rounded-md px-2 py-1 text-[11px] transition-colors"
                    style={{
                      backgroundColor: selected ? 'var(--accent-soft)' : 'transparent',
                      color: selected ? 'var(--accent)' : 'var(--ink-muted)',
                      border: selected ? '1px solid var(--border-strong)' : '1px solid transparent',
                    }}
                  >
                    {key}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="font-mono-ui min-h-[305px] p-5 text-[12.5px] leading-relaxed"
            style={{ backgroundColor: 'var(--surface-inset)', color: 'var(--ink)' }}
          >
            <div className="mb-3 flex items-center gap-2">
              <span style={{ color: 'var(--accent)' }}>$</span>
              <span style={{ color: 'var(--ink)' }}>{currentView.cmd}</span>
            </div>

            <div className="space-y-1.5">
              {currentView.lines.map((line, idx) => {
                let color = 'var(--ink-secondary)';
                let extraClass = '';
                if (line.kind === 'open') color = 'var(--accent)';
                if (line.kind === 'head') {
                  color = 'var(--amber)';
                  extraClass = 'pt-2 font-medium';
                }
                return (
                  <div key={`${activeTab}-${idx}`} className={`whitespace-pre-wrap break-words ${extraClass}`} style={{ color }}>
                    {line.text}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
