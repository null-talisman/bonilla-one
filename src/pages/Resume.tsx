import type { CSSProperties } from "react";
import { CERTIFICATIONS, EDUCATION, JOBS, SUMMARY, type Credential } from "../content";

function accent(color: string): CSSProperties {
  return { "--accent": color } as CSSProperties;
}

function Credentials({ title, items, color }: { title: string; items: Credential[]; color: string }) {
  return (
    <section className="card" style={accent(color)}>
      <h2>{title}</h2>
      {items.map((item) => (
        <div key={item.name} className="credential">
          <h3>{item.name}</h3>
          <p className="card-body">{item.detail}</p>
          <p className="card-kicker">{item.dates}</p>
        </div>
      ))}
    </section>
  );
}

export function Resume() {
  return (
    <>
      <section className="section">
        <h2>Summary</h2>
        <p className="lede">{SUMMARY}</p>
      </section>

      <section className="section">
        <h2>Experience</h2>
        <div className="stack">
          {JOBS.map((job) => (
            <article key={job.company} className="card" style={accent(job.accent)}>
              <p className="card-kicker">{job.dates}</p>
              <h3>{job.title}</h3>
              <p className="card-title">{job.company}</p>
              <ul className="highlights">
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <div className="grid grid-2 section">
        <Credentials title="Education" items={EDUCATION} color="#2e9e4f" />
        <Credentials title="Certifications" items={CERTIFICATIONS} color="#3d7be0" />
      </div>
    </>
  );
}
