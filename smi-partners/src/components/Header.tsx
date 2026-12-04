"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "approach", label: "Approach" },
  { href: "client-groups", label: "Client Groups" },
  { href: "experience", label: "Experience" },
  { href: "network", label: "Network" },
  { href: "blog", label: "Blog" },
  { href: "contact", label: "Contact" },
];

export default function Header() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(scrollY < 8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Sections carry data-nav. Stacked slides overlap, so the last one crossing the middle line wins.
    const sections = [...document.querySelectorAll<HTMLElement>("[data-nav]")];
    const visible = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target as HTMLElement) : visible.delete(e.target as HTMLElement)));
        const top = sections.filter((s) => visible.has(s)).pop();
        setActive(top?.dataset.nav || null);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header${atTop && !open ? " header--top" : ""}`}>
      <div className="header__in">
        <a className="logo" href="#top" aria-label="SMI Partners, back to top">
          <b>SMI</b> <span>PARTNERS</span>
        </a>
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 12h18M3 17h18"} stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <nav id="site-nav" className={`nav${open ? " is-open" : ""}`} aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={`#${l.href}`} aria-current={active === l.href ? "true" : undefined} onClick={() => setOpen(false)}>
              {l.label.toUpperCase()}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
