import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Download, Mail, Terminal } from 'lucide-react';
import { PROFILE, TERMINAL_VIEWS } from '../data/portfolio';

const TAB_KEYS = ['whoami', 'hpe-ops', 'security-lab', 'stack'];

export default function HeroTerminal() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('whoami');
  const [cmdInput, setCmdInput] = useState('');
  const [cmdReply, setCmdReply] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const currentView = TERMINAL_VIEWS[activeTab];

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const raw = cmdInput.trim().toLowerCase();
    setCmdInput('');
    if (!raw) return;

    if (raw === 'clear') {
      setCmdReply(null);
      return;
    }
    if (TAB_KEYS.includes(raw)) {
      setActiveTab(raw);
      setCmdReply(`Switched view -> ${raw}`);
      return;
    }
    const routeMap = {
      experience: '/experience',
      projects: '/projects',
      skills: '/skills',
      contact: '/contact',
      mipro: '/projects/mipro-erp',
      nids: '/projects/nids',
      sfh: '/projects/service-for-humanity',
    };
    if (routeMap[raw]) {
      navigate(routeMap[raw]);
      return;
    }
    if (raw === 'cv') {
      window.open(PROFILE.cvUrl, '_blank', 'noopener,noreferrer');
      setCmdReply('Opened Reaz_CV.pdf');
      return;
    }
    if (raw === 'help') {
      setCmdReply('Commands: whoami, hpe-ops, stack, projects, mipro, nids, experience, skills, contact, cv, clear');
      return;
    }
    setCmdReply(`Unknown command "${raw}". Type "help" for available commands.`);
  };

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
              className="btn-primary font-mono-ui inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium"
            >
              Explore case studies <ArrowRight size={15} />
            </Link>

            <a
              href={PROFILE.cvUrl}
              download="Md_Nurul_Alam_CV.pdf"
              className="btn-amber font-mono-ui inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium"
            >
              <Download size={15} /> Download CV
            </a>

            <Link
              to="/contact"
              className="btn-surface font-mono-ui inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium"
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
                    onClick={() => {
                      setActiveTab(key);
                      setCmdReply(null);
                    }}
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
            className="font-mono-ui flex min-h-[315px] flex-col justify-between p-5 text-[12.5px] leading-relaxed"
            style={{ backgroundColor: 'var(--surface-inset)', color: 'var(--ink)' }}
          >
            <div>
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
                  if (line.to) {
                    return (
                      <div key={`${activeTab}-${idx}`}>
                        <Link
                          to={line.to}
                          className="inline-block whitespace-pre-wrap break-words underline-offset-4 hover:underline"
                          style={{ color }}
                        >
                          {line.text}
                        </Link>
                      </div>
                    );
                  }
                  return (
                    <div key={`${activeTab}-${idx}`} className={`whitespace-pre-wrap break-words ${extraClass}`} style={{ color }}>
                      {line.text}
                    </div>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleTerminalSubmit}
              className="mt-4 border-t pt-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              {cmdReply && (
                <div className="mb-2 text-[11.5px]" style={{ color: 'var(--amber)' }}>
                  {cmdReply}
                </div>
              )}
              <label className="flex items-center gap-2">
                <span style={{ color: 'var(--accent)' }}>$</span>
                <input
                  type="text"
                  value={cmdInput}
                  onChange={(e) => setCmdInput(e.target.value)}
                  placeholder="type 'help', 'mipro', 'projects', or 'cv'..."
                  aria-label="Interactive terminal command input"
                  className="w-full bg-transparent text-xs outline-none"
                  style={{ color: 'var(--ink)' }}
                />
              </label>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
