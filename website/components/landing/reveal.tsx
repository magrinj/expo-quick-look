'use client';
import { useEffect, useRef, type ReactNode } from 'react';

// Marks the block with data-in once it scrolls into view; CSS does the rest (global.css).
export function Reveal({ as: Tag = 'div', className, children }: { as?: 'div' | 'section' | 'footer'; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.in = '';
        io.disconnect();
      },
      // The root reaches far above the viewport, so a block skipped by a jump still reveals.
      { threshold: 0.15, rootMargin: '100000px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref as never} data-reveal="" className={className}>
      {children}
    </Tag>
  );
}
