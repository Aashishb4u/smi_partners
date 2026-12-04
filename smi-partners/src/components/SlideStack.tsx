"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Slide-based parallax for the opening sections.
 * Each .slide is position: sticky, so the next one scrolls up over it like a page sliding into view.
 * --cover (0..1) tells the covered slide how far the next one has risen; CSS uses it to ease the
 * outgoing slide back and dim it slightly. Native scrolling is kept: no scroll hijacking.
 */
export default function SlideStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slides = [...ref.current!.querySelectorAll<HTMLElement>(":scope > .slide")];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    // A slide taller than the viewport (small screens) pins once its bottom reaches the viewport bottom.
    const layout = () => slides.forEach((s) => (s.style.top = `${Math.min(0, innerHeight - s.offsetHeight)}px`));

    const update = () => {
      frame = 0;
      slides.forEach((s, i) => {
        const next = slides[i + 1];
        let p = 0;
        if (next && !reduce.matches) p = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / innerHeight));
        s.style.setProperty("--cover", p.toFixed(4));
      });
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    const onResize = () => {
      layout();
      onScroll();
    };

    onResize();
    const ro = new ResizeObserver(onResize);
    slides.forEach((s) => ro.observe(s));
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={ref} className="stack">
      {children}
    </div>
  );
}
