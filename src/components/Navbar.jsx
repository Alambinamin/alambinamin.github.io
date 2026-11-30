import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';

const NAV_ROUTES = [
  { to: '/', port: '00', label: 'overview', end: true },
  { to: '/experience', port: '01', label: 'experience' },
  { to: '/projects', port: '02', label: 'projects' },
  { to: '/skills', port: '03', label: 'skills' },
  { to: '/contact', port: '04', label: 'contact' },
];

export default function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(100, Math.round((y / maxScroll) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-3 z-50 px-4 sm:px-6">
        <div
          className={`relative mx-auto flex max-w-[1140px] items-center justify-between overflow-hidden rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-all duration-200 sm:px-5 ${
            scrolled ? 'shadow-xl shadow-black/25' : ''
          }`}
          style={{
            backgroundColor: 'color-mix(in srgb, var(--surface) 84%, transparent)',
            borderColor: scrolled ? 'var(--border-strong)' : 'var(--border-subtle)',
          }}
        >
          <NavLink to="/" className="font-mono-ui text-sm font-semibold tracking-tight" style={{ color: 'var(--accent)' }}>
            reaz<span style={{ color: 'var(--ink-muted)' }}>@</span>data-edge
            <span style={{ color: 'var(--ink-muted)' }}>:~$</span>
          </NavLink>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_ROUTES.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="font-mono-ui relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition-colors"
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent)' : 'var(--ink-secondary)',
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                })}
              >
                <span className="text-[10px]" style={{ color: 'var(--amber)' }}>
                  {item.port}
                </span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open quick jump command palette"
              className="font-mono-ui hidden cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] transition-colors sm:inline-flex"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--surface-elevated)',
              }}
            >
              <Command size={12} />
              <span>Quick Jump</span>
              <kbd
                className="rounded px-1.5 py-0.5 text-[10px]"
                style={{ backgroundColor: 'var(--surface-inset)', color: 'var(--ink-muted)' }}
              >
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              aria-pressed={theme === 'light'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition-colors"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--surface-elevated)',
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border md:hidden"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink)',
                backgroundColor: 'var(--surface-elevated)',
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] transition-[width] duration-150"
            style={{ width: `${progress}%`, backgroundColor: 'var(--accent)' }}
          />
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-5 backdrop-blur-xl md:hidden"
          style={{ backgroundColor: 'color-mix(in srgb, var(--canvas) 95%, transparent)' }}
        >
          {NAV_ROUTES.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="font-mono-ui flex items-center gap-2.5 text-lg transition-colors"
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent)' : 'var(--ink)',
              })}
            >
              <span className="text-sm" style={{ color: 'var(--amber)' }}>
                {item.port}
              </span>
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenPalette();
            }}
            className="font-mono-ui mt-2 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-xs"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
          >
            <Command size={14} /> Quick Jump
          </button>
        </div>
      )}
    </>
  );
}
