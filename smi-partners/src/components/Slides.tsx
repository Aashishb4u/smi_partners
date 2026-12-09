import type { CSSProperties, ReactNode } from "react";
import data from "./decor-data.json";
import { Arrow, Decor, Eyebrow, Paths, Place, ScrollBtn, at, fs, type PathData } from "./ui";

const decor = data as unknown as Record<string, PathData[]>;

function Slide({ id, nav, label, children }: { id: string; nav?: string; label: string; children: ReactNode }) {
  return (
    <>
      <span id={id} className="anchor" />
      <section className="section slide" data-nav={nav} aria-label={label}>
        <div className="slide__inner">{children}</div>
      </section>
    </>
  );
}

const STEPS = [
  { x: 663, t: "Assess", d: ["Needs and", "opportunities"] },
  { x: 800, t: "Structure", d: ["Actionable", "initiatives"] },
  { x: 943, t: "Mobilise", d: ["Expertise and", "resources"] },
  { x: 1091, t: "Implement", d: ["Turn plans", "into action", "across markets", "and geographies"] },
  { x: 1232, t: "Outcome", d: [] },
];

const pct = (x: number, y: number) => ({ left: `${(x / 1317) * 100}%`, top: `${(y / 741) * 100}%` }) as CSSProperties;

export function Hero() {
  return (
    <Slide id="top" label="Introduction">
      <div className="stage" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/hero-plate.webp" alt="" fetchPriority="high" />
        <div className="steps">
          {STEPS.map((s) => (
            <div key={s.t} className="step" style={pct(s.x, 246)}>
              <strong>{s.t.toUpperCase()}</strong>
              {s.d.length > 0 && (
                <p>
                  {s.d.map((l) => (
                    <span key={l}>
                      {l} <br />
                    </span>
                  ))}
                </p>
              )}
            </div>
          ))}
          {[725, 877, 1015, 1167].map((x) => (
            <svg key={x} className="chev" style={pct(x, 243)} viewBox="0 0 9 27">
              <path d="M1 1l7 12.5L1 26" fill="none" stroke="#a7855e" strokeWidth="1" />
            </svg>
          ))}
        </div>
      </div>

      <div className="frame">
        <Eyebrow>Ideas. Markets. Impact.</Eyebrow>
        <h1 className="a f lh w5 tight m-hero" style={{ ...at(45, 129), ...fs(107, 102) }}>
          Shape <br />
          Mobilise <br />
          Implement
        </h1>
        <p className="a f lh w5 m-lead" style={{ ...at(48, 458, 560), ...fs(26, 28) }}>
          Turning international needs and opportunities into structured initiatives and practical action.
        </p>
        <p className="a f lh m-body" style={{ ...at(48, 527, 676), ...fs(18, 19) }}>
          We work with private and public organisations pursuing international growth, engagement or other cross-border objectives,
          from opportunity assessment to realisation, government relations, stakeholder navigation and implementation across markets
          and geographies.
        </p>
        <ul className="steps-list" aria-label="How we work">
          {STEPS.map((s) => (
            <li key={s.t}>
              <b>{s.t.toUpperCase()}</b>
              {s.d.join(" ")}
            </li>
          ))}
        </ul>
        <p className="eyebrow f a" style={at(48, 695)}>
          People <span className="gold">|</span> Markets <span className="gold">|</span> Partnerships <span className="gold">|</span> Impact
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="m-only m-band" src="/img/m/hero.webp" alt="" aria-hidden="true" width={1170} height={1092} />
        <div className="a btn-row" style={at(48, 614)}>
          <a className="btn btn--dark" href="#contact" style={{ width: "calc(220 * var(--u))" }}>
            Discuss an initiative <Arrow />
          </a>
          <a className="btn btn--line" href="#approach" style={{ width: "calc(221 * var(--u))" }}>
            Explore our approach
          </a>
        </div>
        <p className="a rx f lh spaced right hero-caption" style={{ ...at(0, 683), "--r": 44, ...fs(9, 12) } as CSSProperties}>
          A more connected, <br />
          opportunity-rich world.
        </p>
        <ScrollBtn to="why" />
      </div>
    </Slide>
  );
}

const CHALLENGES = [
  ["Markets", "Unclear market dynamics, limited local insight and evolving opportunities increase risk and complicate decision-making."],
  ["Regulation", "Complex and shifting regulatory frameworks create uncertainty and can slow or restrict progress."],
  ["Stakeholders", "Multiple stakeholders with different priorities, incentives and levels of influence make alignment more challenging."],
  ["Resources", "Fragmented resources and competing demands can limit focus, speed and impact."],
  ["Partners", "Identifying, assessing and working with the right partners requires time, insight and trusted networks."],
  ["Implementation capacity", "Turning strategy into action is difficult without dedicated capacity, local capability and sustained momentum."],
];

export function Why() {
  return (
    <Slide id="why" label="Why this matters">
      <div className="stage" aria-hidden="true">
        <Place src="/img/why-band.webp" x={0} y={480} w={1317} />
      </div>
      <div className="frame">
        <Eyebrow>Insight. Perspective. Progress</Eyebrow>
        <p className="a f kicker" style={at(47, 119)}>
          Why this matters
        </p>
        <h2 className="a f lh w5 tight m-m" style={{ ...at(47, 139), ...fs(59.7, 66) }}>
          The gap between need and action
        </h2>
        <p className="a f lh m-body" style={{ ...at(48, 220, 795), ...fs(18, 19) }}>
          Organisations operating internationally, or considering international expansion, often face significant uncertainty. They must
          navigate complex and changing environments with fragmented resources, regulatory constraints, multiple stakeholders and limited
          implementation capacity.
        </p>
        <ul className="a cols6" style={at(40, 330.5, 1255)}>
          {CHALLENGES.map(([t, d]) => (
            <li key={t}>
              <h3 className="f" style={{ marginBottom: "calc(19 * var(--u))", maxWidth: t.length > 14 ? "calc(150 * var(--u))" : undefined, marginInline: "auto" }}>
                {t}
              </h3>
              <p className="f">{d}</p>
            </li>
          ))}
        </ul>
        <div className="a rule" style={{ ...at(870, 525, 400), "--rm": 17 } as CSSProperties}>
          <h3 className="f lh w7" style={{ ...fs(19, 21), marginTop: "calc(2 * var(--u))" }}>
            SMI operates where needs and opportunities must be turned into practical action.
          </h3>
          <p className="f lh" style={{ ...fs(18, 19), marginTop: "calc(12 * var(--u))" }}>
            We work with organisations to navigate complexity, bring the right people and perspectives together, and turn ambition into
            meaningful, real-world progress across markets and geographies.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="m-only m-band" src="/img/m/why.webp" alt="" aria-hidden="true" width={1170} height={408} />
        <ScrollBtn to="values" />
      </div>
    </Slide>
  );
}

const VALUES = [
  ["Integrity", "We act honestly, exercise sound judgement, protect confidential information and uphold the highest professional standards."],
  ["Delivering Value", "We focus on results that matter to our clients, delivering high-quality work on time and with disciplined use of resources."],
  ["Collaboration", "We work cooperatively with clients, partners and experts, recognising that complementary perspectives and capabilities produce stronger outcomes."],
  ["Reliability", "We honour our commitments, communicate clearly and build lasting business relationships founded on trust, discretion and consistency."],
];

export function Values() {
  return (
    <Slide id="values" label="Values">
      <div className="stage" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/values-plate.webp" alt="" loading="lazy" />
      </div>
      <div className="frame">
        <h2 className="a cx f lh w5 tight center m-l" style={{ ...at(658.5, 115), ...fs(83, 91) }}>
          Values
        </h2>
        <p className="a cx f kicker center" style={{ ...at(658.5, 206), marginRight: "-0.22em" }}>
          How we work
        </p>
        <Place src="/img/values-divider.png" x={497.4} y={235.6} w={320.7} className="hide-m" />
        <ul className="a values4" style={at(52, 312, 1218)}>
          {VALUES.map(([t, d]) => (
            <li key={t}>
              <h3 className="f">{t}</h3>
              <p className="f">{d}</p>
            </li>
          ))}
        </ul>
        <div className="a" style={at(548, 528, 220)}>
          <a className="btn btn--dark" href="#contact" style={{ width: "100%" }}>
            Discuss an initiative <Arrow />
          </a>
        </div>
      </div>
    </Slide>
  );
}

const FLOW = [
  { x: 112.5, t: ["Need /", "Opportunity"], d: "A defining challenge or opportunity to create value.", w: 125 },
  { x: 314.5, t: ["Understand", "the context"], d: "We analyse the broader landscape, stakeholders and dynamics.", w: 112 },
  { x: 532, t: ["Shape the", "response"], d: "We structure a practical response, defining objectives, resources and the pathway to implementation.", w: 172 },
  { x: 763.5, t: ["Mobilise expertise", "and resources"], d: "We mobilise the right expertise, partners and resources.", w: 135 },
  { x: 991.5, t: ["Implement"], d: "We translate plans into action, supporting delivery and adaptation along the way.", w: 140 },
  { x: 1186.5, t: ["Outcome"], d: "Practical results aligned with agreed objectives and intended outcomes.", w: 116 },
];

export function Approach() {
  return (
    <Slide id="approach" nav="approach" label="Our approach">
      <div className="stage" aria-hidden="true">
        <Place src="/img/approach-band.webp" x={0} y={520} w={1317} />
      </div>
      <div className="frame">
        <Decor className="decor hide-m">
          <Paths items={decor.approach} />
        </Decor>
        <Eyebrow>Our approach</Eyebrow>
        <h2 className="a f lh w5 tight m-m" style={{ ...at(47, 118), ...fs(66.9, 73.6) }}>
          How we move from need to action
        </h2>
        <ol className="a flow6" style={at(0, 279, 1317)}>
          {FLOW.map((s) => (
            <li key={s.t[0]} style={{ left: `calc(${s.x} * var(--u))`, width: `calc(${s.w + 30} * var(--u))` }}>
              <h3 className="f" style={{ minHeight: "calc(38.8 * var(--u))" }}>
                {s.t.map((l, i) => (
                  <span key={l}>
                    {i > 0 && <br />}
                    {l}{" "}
                  </span>
                ))}
              </h3>
              <p className="f" style={{ maxWidth: `calc(${s.w + 2} * var(--u))`, marginInline: "auto" }}>
                {s.d}
              </p>
            </li>
          ))}
        </ol>
        <div className="a rule" style={{ ...at(50, 454, 410), "--rm": 20 } as CSSProperties}>
          <p className="f lh" style={fs(18, 19)}>
            SMI follows an integrated value chain from assessment to implementation and intended outcomes, combining contextual understanding,
            structured action, mobilisation of the right resources and practical implementation.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="m-only m-band" src="/img/m/approach.webp" alt="" aria-hidden="true" width={1170} height={348} />
        <p className="a rx f lh spaced right hero-caption" style={{ ...at(0, 679), "--r": 45, ...fs(9, 12) } as CSSProperties}>
          From insight <br />
          to impact
        </p>
        <ScrollBtn to="knowledge" />
      </div>
    </Slide>
  );
}
