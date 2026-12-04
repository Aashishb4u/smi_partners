"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "./ui";

type Project = { countries: string[]; contract: string; description: string; tags: string[] };

// Selected assignments. Add rows here; filters are derived from the data.
const PROJECTS: Project[] = [
  {
    countries: ["Australia", "New Zealand"],
    contract: "EU Policy Dialogue and Public Diplomacy in Australia and New Zealand",
    description:
      "Multi-year engagement programme translating EU policy priorities into structured dialogue and public diplomacy across Australia and New Zealand. The work combined policy engagement with outreach to institutional, business, academic, cultural and civil-society counterparts, building durable networks around shared priorities and reinforcing the EU’s visibility, credibility and capacity to sustain relationships across both markets.",
    tags: ["Public diplomacy", "Policy dialogue"],
  },
];

const uniq = (list: string[]) => [...new Set(list)].sort();

export default function Experience() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");
  const [country, setCountry] = useState("");

  const tags = useMemo(() => uniq(PROJECTS.flatMap((p) => p.tags)), []);
  const countries = useMemo(() => uniq(PROJECTS.flatMap((p) => p.countries)), []);
  const rows = PROJECTS.filter((p) => {
    const text = `${p.contract} ${p.description} ${p.countries.join(" ")}`.toLowerCase();
    return (!q || text.includes(q.trim().toLowerCase())) && (!tag || p.tags.includes(tag)) && (!country || p.countries.includes(country));
  });

  return (
    <div className="exp-flow">
      <div className="filters" role="search" style={{ width: "calc(631 * var(--u))", maxWidth: "100%" }}>
        <label className="field">
          <span className="sr-only">Search project</span>
          <input type="search" placeholder="SEARCH PROJECT" value={q} onChange={(e) => setQ(e.target.value)} />
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="6.8" cy="6.8" r="5.6" fill="none" stroke="#a7855e" strokeWidth="1.4" />
            <path d="M11 11l4.2 4.2" stroke="#a7855e" strokeWidth="1.6" />
          </svg>
        </label>
        <label className="field">
          <span className="sr-only">Filter by project tag</span>
          <select value={tag} onChange={(e) => setTag(e.target.value)} className={tag ? "" : "is-default"}>
            <option value="">All project tags</option>
            {tags.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <ChevronDown />
        </label>
        <label className="field">
          <span className="sr-only">Filter by country</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)} className={country ? "" : "is-default"}>
            <option value="">All retrieving countries</option>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <ChevronDown />
        </label>
      </div>

      <table className="ptable">
        <colgroup>
          <col style={{ width: "20.7%" }} />
          <col style={{ width: "32.2%" }} />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Country</th>
            <th scope="col">Contract</th>
            <th scope="col">Contract description</th>
          </tr>
        </thead>
        <tbody aria-live="polite">
          {rows.map((p) => (
            <tr key={p.contract}>
              <td data-label="Country">{p.countries.join("; ")}</td>
              <td data-label="Contract">{p.contract}</td>
              <td data-label="Contract description">{p.description}</td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={3} className="empty">
                No projects match your search.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
