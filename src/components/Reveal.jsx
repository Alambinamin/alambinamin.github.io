import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    let io = null;
    let raf1 = 0;
    let raf2 = 0;

    // Wait two frames so the browser paints the initial offset state before revealing
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        io = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) return;
            if (entry.isIntersecting) {
              setShown(true);
            } else if (entry.boundingClientRect.top > window.innerHeight * 0.9) {
              // Reset only when scrolled back above the element so scrolling down floats it in again
              setShown(false);
            }
          },
          { threshold: 0.08, rootMargin: '0px 0px -48px 0px' }
        );
        io.observe(el);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-item min-w-0 ${shown ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: shown ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}
