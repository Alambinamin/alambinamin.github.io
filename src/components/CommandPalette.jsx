import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, FolderGit2, Search, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

const PAGE_ENTRIES = [
  { group: 'Pages', label: 'Home Overview', path: '/', meta: 'Full story, featured work & career summary' },
  { group: 'Pages', label: 'Projects & Case Studies', path: '/projects', meta: 'Browse all 9 software & security systems' },
  { group: 'Pages', label: 'Experience & Education', path: '/experience', meta: 'Data Edge Limited, PC Tech, IIUC & certifications' },
  { group: 'Pages', label: 'Skills & Awards', path: '/skills', meta: 'Technical stack, competitive programming & honors' },
  { group: 'Pages', label: 'Contact & Resume', path: '/contact', meta: 'Direct email, phone, message form & CV' },
];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const prevFocusRef = useRef(null);
  const didNavigateRef = useRef(false);
  const navigate = useNavigate();

  const items = useMemo(() => {
    const projectEntries = PROJECTS.map((p) => ({
      group: 'Projects',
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

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    didNavigateRef.current = false;
    prevFocusRef.current = document.activeElement;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 10);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      const prevEl = prevFocusRef.current;
      if (!didNavigateRef.current && prevEl && typeof prevEl.focus === 'function') {
        setTimeout(() => prevEl.focus(), 0);
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector('[data-active="true"]');
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const go = (path) => {
    didNavigateRef.current = true;
    onClose();
    navigate(path);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (items.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = items[activeIndex];
      if (target) go(target.path);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Search"
      className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-20 backdrop-blur-md sm:pt-24"
      style={{ backgroundColor: 'rgba(6, 12, 30, 0.76)' }}
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-[8px] border shadow-2xl"
        style={{
          backgroundColor: 'rgba(11, 22, 54, 0.97)',
          borderColor: 'var(--line-2)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-2)' }}
        >
          <Search size={16} style={{ color: 'var(--cyan)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages or projects..."
            aria-activedescendant={items[activeIndex] ? `cmd-item-${activeIndex}` : undefined}
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--text)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick search"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] border transition-colors hover:border-[#00c6ff]"
            style={{ borderColor: 'var(--line-2)', color: 'var(--text-2)' }}
          >
            <X size={14} />
          </button>
        </div>

        <div ref={listRef} role="listbox" className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="py-8 text-center text-sm" style={{ color: 'var(--text-3)' }}>
              No matching pages or projects found.
            </div>
          ) : (
            items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.path}
                  id={`cmd-item-${idx}`}
                  role="option"
                  aria-selected={active}
                  data-active={active}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => go(item.path)}
                  className="palette-row flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span style={{ color: 'var(--cyan)' }}>
                      {item.group === 'Pages' ? <Compass size={15} /> : <FolderGit2 size={15} />}
                    </span>
                    <div>
                      <div className="text-sm font-medium" style={{ color: active ? 'var(--cyan)' : 'var(--text)' }}>
                        {item.label}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--text-3)' }}>
                        {item.meta}
                      </div>
                    </div>
                  </div>
                  <ArrowRight size={14} style={{ color: active ? 'var(--cyan)' : 'var(--text-3)' }} />
                </button>
              );
            })
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2 text-xs"
          style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-2)', color: 'var(--text-3)' }}
        >
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
          <span>{items.length} results</span>
        </div>
      </div>
    </div>
  );
}
