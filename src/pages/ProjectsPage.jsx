import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import IsoScene from '../components/IsoScene';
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
    <div>
      <section className="frame-grid relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="site-container">
          <div className="grid items-center gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:gap-14">
            <Reveal>
              <Eyebrow>Projects &amp; Case Studies</Eyebrow>
              <h1
                className="font-display mt-4 font-semibold tracking-[-0.04em] text-[#f0f7ff]"
                style={{ fontSize: 'clamp(36px, 5.2vw, 68px)', lineHeight: 1.02 }}
              >
                Built for <span className="grad-text-frame">reliability</span>, security, and clarity.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--text-2)' }}>
                Explore {PROJECTS.length} software and systems projects — from medical-supply enterprise ERP software and award-winning network intrusion detection to deep-learning NLP and AI agents.
              </p>
            </Reveal>

            <IsoScene variant="hub" />
          </div>
        </div>
      </section>

      <section className="section-line py-14 pb-24 lg:py-20">
        <div className="site-container">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="segmented-bar" role="group" aria-label="Filter projects by category">
                {PROJECT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    data-active={category === cat}
                    aria-pressed={category === cat}
                    onClick={() => setCategory(cat)}
                    className="segmented-btn"
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="field-input flex items-center gap-2.5 px-3.5 py-2.5 lg:w-80">
                <Search size={15} style={{ color: 'var(--text-3)' }} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by project or technology..."
                  aria-label="Search projects"
                  className="w-full bg-transparent text-sm outline-none"
                  style={{ color: 'var(--text)' }}
                />
              </div>
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <div className="glass py-16 text-center">
              <p className="text-base" style={{ color: 'var(--text-2)' }}>
                No projects match &ldquo;{query}&rdquo; in {category}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="btn-ghost btn-sm mt-5"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project, idx) => (
                <Reveal
                  key={`${category}-${query}-${project.slug}`}
                  delay={(idx % 3) * 65}
                >
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
