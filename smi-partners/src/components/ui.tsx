import type { CSSProperties, ReactNode } from "react";

/** Position on the 1317 x 741 pt design page. Values are PDF points. */
export const at = (x: number, y: number, w?: number, extra?: CSSProperties) =>
  ({ "--x": x, "--y": y, "--w": w, ...extra }) as CSSProperties;

/** Font size / line height in PDF points (use with className "f" / "lh"). */
export const fs = (size: number, lh?: number) => ({ "--fs": size, "--lh": lh }) as CSSProperties;

export type PathData = { d: string; fill?: string | null; stroke?: string | null; w?: number; dash?: string };

export function Paths({ items }: { items: PathData[] }) {
  return items.map((p, i) => (
    <path
      key={i}
      d={p.d}
      fill={p.fill ?? "none"}
      stroke={p.stroke ?? undefined}
      strokeWidth={p.w}
      strokeDasharray={p.dash}
      strokeLinecap={p.dash ? "round" : undefined}
    />
  ));
}

/** SVG decor layer in page coordinates. */
export function Decor({ children, h = 741, className = "decor" }: { children: ReactNode; h?: number; className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 1317 ${h}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {children}
    </svg>
  );
}

/**
 * Image placed at its PDF rect (x, y, width) inside a frame or stage.
 * `bleed` (the file's width / height) stretches it to the viewport's right edge, and to the left edge when x is 0,
 * on screens wider than the frame; the height stays put and the extra width is cropped from top and bottom.
 */
export function Place({ src, x, y, w, h = 741, className = "", alt = "", bleed }: { src: string; x: number; y: number; w: number; h?: number; className?: string; alt?: string; bleed?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`place ${bleed ? (x ? "bleed bleed--r" : "bleed") : ""} ${className}`}
      src={src}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading="lazy"
      decoding="async"
      style={{ ...at(x, y, w), "--h": h, "--ar": bleed } as CSSProperties}
    />
  );
}

export function Eyebrow({ children, y = 98 }: { children: ReactNode; y?: number }) {
  return (
    <p className="eyebrow f a" style={at(48, y - 1)}>
      {children}
    </p>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 16 12" aria-hidden="true">
      <path d="M0 6h14M9 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export function ScrollBtn({ to }: { to: string }) {
  return (
    <a className="scroll-btn" href={`#${to}`} aria-label="Scroll to next section">
      <svg viewBox="0 0 20 12" aria-hidden="true">
        <path d="M2 2l8 7 8-7" fill="none" stroke="#f4f1ee" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

export function ChevronDown() {
  return (
    <svg viewBox="0 0 16 10" aria-hidden="true">
      <path d="M1 1l7 7 7-7" fill="none" stroke="#a7855e" strokeWidth="1.6" />
    </svg>
  );
}
