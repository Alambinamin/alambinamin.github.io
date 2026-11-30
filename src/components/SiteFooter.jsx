import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t py-10" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto flex max-w-[1140px] flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-display text-base font-semibold">{PROFILE.name}</div>
          <div className="font-mono-ui mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
            {PROFILE.roleTitle} · {PROFILE.company} ({PROFILE.location})
          </div>
        </div>

        <nav aria-label="Footer" className="font-mono-ui flex flex-wrap gap-4 text-xs" style={{ color: 'var(--ink-secondary)' }}>
          <Link to="/" className="hover:underline">Overview</Link>
          <Link to="/experience" className="hover:underline">Experience</Link>
          <Link to="/projects" className="hover:underline">Projects</Link>
          <Link to="/skills" className="hover:underline">Skills</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
        </nav>

        <div className="flex flex-wrap gap-2">
          {PROFILE.socials.slice(0, 3).map((soc) => (
            <a
              key={soc.label}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-ui inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px]"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)', backgroundColor: 'var(--surface)' }}
            >
              {soc.label} <ExternalLink size={10} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
