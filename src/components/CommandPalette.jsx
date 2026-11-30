import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, FolderGit2, Search, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

const PAGE_ENTRIES = [
  { group: 'Pages', label: 'Overview (Home)', path: '/', meta: 'Executive summary & live terminal' },
  { group: 'Pages', label: 'Experience & Education', path: '/experience', meta: 'Data Edge Ltd, PC Tech, IIUC, Certs' },
  { group: 'Pages', label: 'Projects & Case Studies', path: '/projects', meta: '9 engineering dossiers' },
  { group: 'Pages', label: 'Skills & Systems Lab', path: '/skills', meta: 'Tech stack, SecOps & CP stats' },
  { group: 'Pages', label: 'Contact & Resume', path: '/contact', meta: 'Direct email, CV preview & PDF' },
];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const items = useMemo(() => {
    const projectEntries = PROJECTS.map((p) => ({
      group: 'Case Studies',
      label: p.title,
      path: `/projects/${p.slug}`,
      meta: p.tags.slice(0, 3).join(' · '),
    }));
    const all = [...PAGE_ENTRIES, ...projectEntries];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) => item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  const go = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Jump Command Palette"
      className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-24 backdrop-blur-sm"
      style={{ backgroundColor: 'rgba(4, 6, 10, 0.72)' }}
      onClick={onClose}
    >
      <div
        className="surface-card w-full max-w-xl overflow-hidden rounded-2xl"
        style={{ borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-elevated)' }}
        >
          <Search size={16} style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page or project (e.g. Mipro ERP, NIDS, Experience)..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="cursor-pointer rounded p-1"
            style={{ color: 'var(--ink-muted)' }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="font-mono-ui py-8 text-center text-xs" style={{ color: 'var(--ink-muted)' }}>
              No matching routes or projects.
            </div>
          ) : (
            items.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-white/5"
              >
                <div className="flex items-center gap-3">
                  <span style={{ color: item.group === 'Pages' ? 'var(--amber)' : 'var(--accent)' }}>
                    {item.group === 'Pages' ? <Compass size={15} /> : <FolderGit2 size={15} />}
                  </span>
                  <div>
                    <div className="text-sm font-medium" style={{ color: 'var(--ink)' }}>
                      {item.label}
                    </div>
                    <div className="font-mono-ui text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {item.meta}
                    </div>
                  </div>
                </div>
                <ArrowRight size={14} style={{ color: 'var(--ink-muted)' }} />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
