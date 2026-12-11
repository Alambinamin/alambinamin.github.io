import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ROUTES = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

export function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className="h-7 w-7 shrink-0"
      style={{ filter: 'drop-shadow(0 0 10px rgba(0, 198, 255, 0.35))' }}
    >
      <rect x="2" y="2" width="15" height="15" fill="#f0f7ff" />
      <rect x="20" y="2" width="6" height="6" fill="#00c6ff" />
      <rect x="20" y="11" width="6" height="6" fill="#3158b8" />
      <rect x="2" y="20" width="6" height="6" fill="#00c6ff" />
      <rect x="11" y="20" width="15" height="6" fill="#f0f7ff" fillOpacity="0.88" />
    </svg>
  );
}

export default function Navbar() {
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

  const activeSurface = scrolled || menuOpen;

  return (
    <>
      <header className="fixed top-4 right-0 left-0 z-50">
        <div className="site-container">
          <div
            className="relative flex h-16 items-center justify-between overflow-hidden rounded-[8px] border px-4 transition-all duration-200 sm:px-6"
            style={{
              backgroundColor: activeSurface ? 'rgba(11, 22, 54, 0.80)' : 'transparent',
              borderColor: activeSurface ? 'var(--line)' : 'transparent',
              backdropFilter: activeSurface ? 'blur(20px) saturate(160%)' : 'none',
              boxShadow: activeSurface ? '0 8px 32px rgba(0, 0, 0, 0.32)' : 'none',
            }}
          >
            <NavLink to="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              <BrandMark />
              <span className="font-display whitespace-nowrap text-sm font-bold tracking-[0.04em] text-[#f0f7ff] sm:text-[15px]">
                MD. NURUL ALAM
              </span>
            </NavLink>

            <nav aria-label="Primary" className="hidden items-center gap-1.5 md:flex">
              {NAV_ROUTES.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.end}>
                  {({ isActive }) => (
                    <span data-active={isActive} className="nav-link-item">
                      {item.label}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.cvUrl}
                download="Md_Nurul_Alam_CV.pdf"
                className="nav-cta hidden sm:inline-flex"
              >
                <Download size={14} />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border transition-colors md:hidden"
                style={{
                  borderColor: 'var(--line-2)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text)',
                }}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>

            {scrolled && progress > 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] transition-[width] duration-150"
                style={{ width: `${progress}%`, backgroundColor: 'var(--cyan)' }}
              />
            )}
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col justify-between px-6 pt-28 pb-10 backdrop-blur-xl md:hidden"
          style={{ backgroundColor: 'rgba(11, 22, 54, 0.96)' }}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {NAV_ROUTES.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="font-display rounded-[6px] border-b py-3.5 text-xl font-semibold transition-colors"
                style={({ isActive }) => ({
                  borderColor: 'var(--line)',
                  color: isActive ? 'var(--cyan)' : 'var(--text)',
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="space-y-3">
            <a
              href={PROFILE.cvUrl}
              download="Md_Nurul_Alam_CV.pdf"
              className="btn-primary w-full"
            >
              <Download size={16} /> Download CV (PDF)
            </a>
            <div className="text-center text-xs" style={{ color: 'var(--text-3)' }}>
              {PROFILE.corporateEmail} · {PROFILE.phone}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
