import type { CSSProperties, ReactNode } from "react";
import data from "./decor-data.json";
import ContactForm from "./ContactForm";
import Experience from "./Experience";
import { Arrow, Decor, Eyebrow, Paths, Place, ScrollBtn, at, fs, type PathData } from "./ui";

const decor = data as unknown as Record<string, PathData[]> & { clientIcons: PathData[][] };

/** `slide` joins the section to the SlideStack (same markup as the opening slides). */
function Section({ id, nav, label, h, slide, children }: { id: string; nav?: string; label: string; h?: number; slide?: boolean; children: ReactNode }) {
  const frame = (
    <div className="frame" style={h ? ({ "--h": h } as CSSProperties) : undefined}>
      {children}
    </div>
  );
  if (slide)
    return (
      <>
        <span id={id} className="anchor" />
        <section className="section slide" data-nav={nav} aria-label={label}>
          <div className="slide__inner">{frame}</div>
        </section>
      </>
    );
  return (
    <section id={id} className="section" data-nav={nav} aria-label={label}>
      {frame}
    </section>
  );
}

/** iw: icon width on desktop, mw: on mobile (the mobile design draws different icons). */
type Area = { icon: string; iw: number; mw: number; label: string };
const DIMENSIONS: { x: number; title: string; desc: string; ml: number; areas: Area[]; caption: string }[] = [
  {
    x: 49.5,
    title: "Opportunity dimension",
    desc: "Developing opportunities, improving competitiveness and structuring practical routes to growth and market access.",
    ml: 43.5,
    areas: [
      { icon: "trade", iw: 25, mw: 21, label: "Trade" },
      { icon: "investment", iw: 33, mw: 28, label: "Investment" },
      { icon: "economic", iw: 21, mw: 21, label: "Economic development" },
    ],
    caption: "Ideas to opportunities",
  },
  {
    x: 465.5,
    title: "Operating environment dimension",
    desc: "Understanding and navigating the market, policy and institutional environments that shape business decisions and implementation.",
    ml: 33.5,
    areas: [
      { icon: "markets", iw: 25, mw: 22, label: "Markets" },
      { icon: "policy", iw: 30, mw: 21, label: "Policy & regulation" },
      { icon: "risk", iw: 29, mw: 25, label: "Risk, stakeholders and opportunities" },
    ],
    caption: "Insights to navigate",
  },
  {
    x: 877,
    title: "Relationship dimension",
    desc: "Building trusted connections between businesses, governments and societies to advance shared interests.",
    ml: 40,
    areas: [
      { icon: "public", iw: 26, mw: 23, label: "Public diplomacy" },
      { icon: "corporate", iw: 27, mw: 23, label: "Corporate diplomacy" },
    ],
    caption: "Connect to progress",
  },
];

export function Knowledge() {
  return (
    <Section slide id="knowledge" nav="approach" label="Knowledge areas">
      <Decor className="decor hide-m">
        <Paths items={decor.knowledge} />
      </Decor>
      <Eyebrow>Our expertise</Eyebrow>
      <h2 className="a f lh w5 tight m-ka" style={{ ...at(47, 111), ...fs(66.9, 73.6) }}>
        Knowledge Areas
      </h2>
      <div className="m-row">
        <p className="a f kicker" style={at(47, 197)}>
          Three integrated dimensions
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="m-only m-arrow" src="/img/m/ka-arrow.webp" alt="" aria-hidden="true" width={498} height={159} />
        <p className="a f lh" style={{ ...at(876, 156, 245), ...fs(18, 19) }}>
          A connected perspective on the forces that shape business, societies and international relationships.
        </p>
      </div>
      <div className="dims">
        {DIMENSIONS.map((d, i) => (
          <article key={d.title} className="dim" style={{ left: `calc(${d.x} * var(--u))`, width: "calc(391 * var(--u))" }}>
            <div className="dim__body" style={{ top: "calc(-4.6 * var(--u))" }}>
              <h3 className="f" style={{ minHeight: "calc(62 * var(--u))", maxWidth: "calc(330 * var(--u))" }}>
                {d.title}
              </h3>
              <p className="f dim__desc" style={{ marginTop: "calc(9 * var(--u))", maxWidth: "calc(345 * var(--u))" }}>
                {d.desc}
              </p>
              <ul className="areas" style={{ marginTop: "calc(10 * var(--u))", marginLeft: `calc(${d.ml} * var(--u))`, maxWidth: "calc(240 * var(--u))" }}>
                {d.areas.map((a) => (
                  <li key={a.label}>
                    { }
                    <picture>
                      <source media="(max-width: 1099px)" srcSet={`/img/m/icon-${a.icon}.png`} />
                      <img src={`/img/icon-${a.icon}.png`} alt="" style={{ "--iw": a.iw, "--mw": a.mw } as CSSProperties} />
                    </picture>
                    <span>{a.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dim__card">
              { }
              <picture>
                <source media="(max-width: 1099px)" srcSet={`/img/m/card-${i + 1}.webp`} />
                <img src={`/img/card-${i + 1}.webp`} alt="" loading="lazy" />
              </picture>
              <p className="f spaced">{d.caption}</p>
            </div>
          </article>
        ))}
      </div>
      <ScrollBtn to="expertise" />
    </Section>
  );
}

const EXPERTISE = [
  {
    x: 50,
    gap: 19,
    title: "Opportunity dimension",
    desc: "Developing opportunities, improving competitiveness and structuring practical routes to growth and market access.",
    items: [
      ["Trade", "Identifying export opportunities, assessing market-access conditions, tariff and non-tariff barriers, building business linkages and structuring routes into target markets."],
      ["Investment", "Identifying and assessing opportunities, shaping investment propositions, identifying partners and investors, and structuring routes towards implementation."],
      ["Economic Development", "Working on competitiveness, productive sectors, value chains, entrepreneurship, tourism, agribusiness, the digital economy and other routes to economic growth."],
    ],
  },
  {
    x: 466,
    gap: 13,
    title: "Operating environment dimension",
    desc: "Understanding and navigating the market, policy and institutional environments that shape business decisions and implementation.",
    items: [
      ["Market and business environment analysis", "Understanding commercial conditions, operating realities, competitive dynamics and local business environments."],
      ["Policy and regulatory analysis", "Assessing policy, regulation, licensing, standards, trade facilitation measures and other conditions that enable or constrain implementation."],
      ["Risk, stakeholder and opportunity analysis", "Mapping public and private stakeholders, assessing political, regulatory, institutional and market risks, and identifying the conditions and opportunities that determine feasibility and implementation pathways."],
    ],
  },
  {
    x: 878,
    gap: 19,
    title: "Relationship dimension",
    desc: "Building trusted connections between businesses, governments and societies to advance shared interests.",
    items: [
      ["Public Diplomacy", "Translating policy priorities into engagement with target audiences through cultural, business, academic and other channels, supported by appropriate communication and visibility actions."],
      ["Corporate Diplomacy", "Working with companies and investors to map stakeholders, build relationships, engage regulators and interest groups, manage reputation-sensitive outreach and navigate complex markets and sensitive issues."],
    ],
  },
];

export function Expertise() {
  return (
    <Section slide id="expertise" nav="approach" label="How the three dimensions translate into our work">
      <Place src="/img/expertise-bg.webp" x={0} y={92} w={1317} bleed={3950 / 1946} className="hide-m" />
      <Eyebrow>Our expertise</Eyebrow>
      <h2 className="a f lh w5 tight m-ka" style={{ ...at(47, 111), ...fs(66.9, 73.6) }}>
        Knowledge Areas
      </h2>
      <div className="m-row">
        <p className="a f lh w5" style={{ ...at(48, 195), ...fs(26, 28) }}>
          How the three dimensions translate into our work.
        </p>
        <p className="a f lh quote" style={{ ...at(877, 131, 330), ...fs(18, 19) }}>
          Turning integrated expertise into practical action across markets, institutions and stakeholder environments.
        </p>
      </div>
      <div className="xcards">
        {EXPERTISE.map((c) => (
          <article key={c.title} className="xcard" style={{ left: `calc(${c.x} * var(--u))`, width: "calc(390 * var(--u))" }}>
            <div className="xcard__in" style={{ paddingTop: "calc(12.4 * var(--u))" }}>
              <h3 className="f">{c.title}</h3>
              <p>{c.desc}</p>
              <dl>
                {c.items.map(([t, d]) => (
                  <div key={t}>
                    <dt style={{ marginTop: `calc(${c.gap} * var(--u))` }}>{t}</dt>
                    <dd>{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
      <p className="a cx f spaced w7 center x-caption" style={{ ...at(658, 690), "--fs": 9, color: "#f6f6f5", whiteSpace: "nowrap" } as CSSProperties}>
        Connected expertise – practical application
      </p>
    </Section>
  );
}

const CLIENTS = [
  {
    x: 92,
    t: ["Companies &", "Business Groups"],
    d: "We support forward-looking companies and business groups to navigate international expansion or stakeholder-sensitive activities.",
    items: ["Market entry", "Competitor benchmarking", "Stakeholder engagement", "Corporate diplomacy"],
  },
  {
    x: 390,
    t: ["Investors &", "Private Capital"],
    d: "We work with investors to assess opportunities across markets.",
    items: ["Sector and market intelligence", "Opportunity assessment", "Feasibility assessment", "Partner identification"],
  },
  {
    x: 689,
    t: ["Governments &", "Public Agencies"],
    d: "We advise governments and public institutions to turn policy or institutional priorities into practical initiatives.",
    items: ["Engagement strategies", "Operational programmes", "Investment and export promotion actions", "Public diplomacy platforms"],
  },
  {
    x: 987,
    t: ["Foundations &", "Philanthropies"],
    d: "We partner with foundations and philanthropies to translate priorities and needs into practical programmes and measurable results.",
    items: ["Needs assessment", "Concept and programme design", "Ecosystem and partner development", "Implementation and impact measurement"],
  },
];
const ICON_BOX = [
  [91, 101],
  [389, 97],
  [688, 95],
  [986, 99],
];

export function Clients() {
  return (
    <Section id="client-groups" nav="client-groups" label="Who we work with">
      <Place src="/img/clients-band.webp" x={0} y={630} w={1317} bleed={3950 / 332} className="hide-m" />
      <h2 className="a cx f lh w5 tight center m-l" style={{ ...at(658.5, 110.4), ...fs(72.1, 79.3), whiteSpace: "nowrap" }}>
        Who we work with
      </h2>
      <p className="a cx f lh center" style={{ ...at(658.5, 194.6, 640), ...fs(24, 26) }}>
        Different actors. Similar challenges. <br />
        Our client groups may be different, but their needs often converge.
      </p>
      <ul className="clients4">
        {CLIENTS.map((c, i) => (
          <li key={c.t[0]} className="reveal" style={{ left: `calc(${c.x} * var(--u))`, top: "calc(287 * var(--u))", transitionDelay: `${i * 0.1}s` }}>
            <svg className="hide-m" viewBox={`${ICON_BOX[i][0]} 287 ${ICON_BOX[i][1]} 37`} style={{ height: "calc(37 * var(--u))" }} aria-hidden="true">
              <Paths items={decor.clientIcons[i]} />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="m-only m-icon" src={`/img/m/client-${i + 1}.webp`} alt="" aria-hidden="true" style={{ "--ih": [37, 37, 35, 33.7][i] } as CSSProperties} />
            <h3 className="f" style={{ marginTop: "calc(16.8 * var(--u))" }}>
              {c.t[0]} <br />
              {c.t[1]}
            </h3>
            <p className="f desc" style={{ maxWidth: "calc(236 * var(--u))", height: "calc(91.4 * var(--u))" }}>
              {c.d}
            </p>
            <hr style={{ marginBottom: "calc(2.8 * var(--u))" }} />
            <ul className="ticks" style={{ maxWidth: "calc(240 * var(--u))" }}>
              {c.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="m-only m-band" src="/img/m/clients.webp" alt="" aria-hidden="true" width={1170} height={93} loading="lazy" />
    </Section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="section" data-nav="experience" aria-label="Experience">
      <div className="frame" style={{ height: "auto", minHeight: "calc(741 * var(--u))" }}>
        <Place src="/img/world-map.webp" x={538} y={161} w={727} className="hide-m" alt="World map highlighting the countries where SMI Partners’ senior team has worked" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="m-only m-map" src="/img/m/world-map.webp" alt="World map highlighting the countries where SMI Partners’ senior team has worked" width={1170} height={590} loading="lazy" />
        <h2 className="a f lh w5 tight m-xl" style={{ ...at(47, 162), ...fs(66.9, 65) }}>
          Global experience <br />
          Local insight
        </h2>
        <p className="a f lh m-body" style={{ ...at(48, 313, 345), ...fs(18, 19) }}>
          Our senior team has advised clients in some of the world’s most complex and dynamic markets, bringing a deep understanding of
          local contexts and a global perspective.
        </p>
        <hr className="a" style={{ ...at(49, 430, 631), margin: 0, border: 0, borderTop: "0.4px solid #a7855e" }} />
        <p className="a f lh m-body" style={{ ...at(48, 468, 530), ...fs(18, 19) }}>
          The assignments below are selected examples of work in which members of SMI Partners’ senior team have been involved.
        </p>
        <Experience />
      </div>
    </section>
  );
}

export function Network() {
  return (
    <Section id="network" nav="network" label="Network">
      <Place src="/img/network-bg.webp" x={40} y={115} w={1277} bleed={3830 / 1878} className="hide-m" />
      <h2 className="a f lh w5 tight m-l" style={{ ...at(47, 177.3, 480), ...fs(52.5, 46) }}>
        We mobilise the right expertise and resources for every assignment
      </h2>
      <div className="a m-body" style={at(48, 336, 500)}>
        <p className="f lh" style={fs(18, 19)}>
          Our international network of senior advisers, industry experts and trusted partners allows us to mobilise specialised expertise
          and practical support according to the needs of each project.
        </p>
        <p className="f lh" style={{ ...fs(18, 19), marginTop: "calc(19 * var(--u))" }}>
          If you are a technical expert, industry specialist, project manager or senior consultant interested in international assignments,
          we invite you to register your interest and explore opportunities to work with us.
        </p>
      </div>
      <div className="a" style={at(48, 516, 219)}>
        <a className="btn btn--dark" href="#contact" style={{ width: "100%", letterSpacing: "0.1em" }}>
          Register your interest <Arrow />
        </a>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="m-only m-band" src="/img/m/network.webp" alt="" aria-hidden="true" width={1170} height={638} loading="lazy" />
    </Section>
  );
}

export function Blog() {
  return (
    <section id="blog" className="section" data-nav="blog" aria-label="Blog">
      <div className="posts">
        {Array.from({ length: 9 }, (_, i) => (
          <article key={i} className="post reveal" style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
            <div className="post__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/blog-${i + 1}.webp`} alt="" loading="lazy" />
            </div>
            <h3>Lorem ipsum dolor sit amet consectetur adipiscing elit</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ligula lectus, placerat ut auctor eget, cursus ut lectus.</p>
            <a className="more" href="#blog" aria-label="Read more: Lorem ipsum dolor sit amet consectetur adipiscing elit">
              read more
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <Section id="contact" nav="contact" label="Contact">
      <Place src="/img/contact-mountains.webp" x={0} y={432} w={1317} bleed={3511 / 823} className="hide-m" />
      <h2 className="a f lh w5 tight m-contact" style={{ ...at(45, 137), ...fs(101, 92) }}>
        Discuss <br />
        an initiative
      </h2>
      <p className="a f lh m-lead" style={{ ...at(48, 339, 455), ...fs(26, 28) }}>
        We welcome the opportunity to learn more about your priorities and explore how SMI Partners can support your objectives.
      </p>
      <p className="m-only m-note">
        Please note that SMI Partners is not a law firm or a licensed investment advisor. When a client project requires legal counsel or
        regulated financial services, we partner directly with licensed firms in the relevant jurisdiction to ensure seamless support.
      </p>
      <div className="a" style={at(725, 173, 529.6)}>
        <ContactForm />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="m-only m-band" src="/img/m/contact.webp" alt="" aria-hidden="true" width={1170} height={294} loading="lazy" />
    </Section>
  );
}

