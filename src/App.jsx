import { useEffect, useLayoutEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import NetworkBackground from './components/NetworkBackground';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import SiteFooter from './components/SiteFooter';
import HomePage from './pages/HomePage';
import ExperiencePage from './pages/ExperiencePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import SkillsPage from './pages/SkillsPage';
import ContactPage from './pages/ContactPage';
import { PROJECTS } from './data/portfolio';

const BASE_TITLE = 'Md. Nurul Alam — Junior System Support Engineer & Full-Stack Developer';

const ROUTE_TITLES = {
  '/': BASE_TITLE,
  '/experience': 'Experience & Education — Md. Nurul Alam',
  '/projects': 'Projects & Case Studies — Md. Nurul Alam',
  '/skills': 'Skills & Systems Lab — Md. Nurul Alam',
  '/contact': 'Contact & Resume — Md. Nurul Alam',
};

function RouteObserver() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
  }, [pathname]);

  useEffect(() => {
    if (ROUTE_TITLES[pathname]) {
      document.title = ROUTE_TITLES[pathname];
      return;
    }
    if (pathname.startsWith('/projects/')) {
      const slug = pathname.replace('/projects/', '');
      const match = PROJECTS.find((p) => p.slug === slug);
      document.title = match ? `${match.shortTitle} Case Study — Md. Nurul Alam` : BASE_TITLE;
      return;
    }
    document.title = BASE_TITLE;
  }, [pathname]);

  return null;
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F5F7FA' : '#07090E');
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 460);
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <BrowserRouter>
      <RouteObserver />
      <div className="relative flex min-h-screen flex-col overflow-x-clip">
        <NetworkBackground theme={theme} />
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

        <main className="relative z-10 flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <SiteFooter />

        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="btn-surface fixed right-6 bottom-6 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full shadow-lg"
          >
            <ArrowUp size={18} />
          </button>
        )}
      </div>
    </BrowserRouter>
  );
}
