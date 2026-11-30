import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio';

export default function ProjectsPage() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <div className="mx-auto max-w-[1140px] px-6 pt-12 pb-20">
      <Reveal>
        <div className="mb-8">
          <span className="font-mono-ui text-xs uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
            02 · Engineering Dossiers
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
            Projects &amp; Technical Case Studies
          </h1>
          <p className="mt-2 max-w-2xl text-base" style={{ color: 'var(--ink-secondary)' }}>
            Detailed breakdowns covering enterprise ERP architecture, real-time network intrusion detection, deep learning NLP pipelines, AI agents, and full-stack web apps.
          </p>
        </div>
      </Reveal>

      <Reveal delay={60}>
        <div className="surface-card mb-8 flex flex-col justify-between gap-4 rounded-2xl p-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className="font-mono-ui cursor-pointer rounded-xl border px-3 py-1.5 text-xs transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-inset)',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div
            className="flex items-center gap-2 rounded-xl border px-3 py-2 lg:w-72"
            style={{ backgroundColor: 'var(--surface-inset)', borderColor: 'var(--border-subtle)' }}
          >
            <Search size={14} style={{ color: 'var(--ink-muted)' }} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stack or project..."
              aria-label="Search projects"
              className="w-full bg-transparent text-xs outline-none"
              style={{ color: 'var(--ink)' }}
            />
          </div>
        </div>
      </Reveal>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-2xl py-16 text-center">
          <p className="font-mono-ui text-sm" style={{ color: 'var(--ink-muted)' }}>
            No projects match &ldquo;{query}&rdquo; in {category}.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <div
              key={`${category}-${project.slug}`}
              className="card-enter"
              style={{ animationDelay: `${idx * 55}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
