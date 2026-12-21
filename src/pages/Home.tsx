import { COACHING, INTRO, JOBS, PROJECTS } from "../content";

export function Home() {
  return (
    <>
      <section className="section">
        <h2>Grab a beer and stay a while</h2>
        <p className="lede">{INTRO}</p>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Career</h2>
          <a className="more" href="#/resume">
            Full resume
          </a>
        </div>
        <div className="grid">
          {JOBS.map((job) => (
            <article key={job.company} className="card" style={{ borderTopColor: job.accent }}>
              <p className="card-kicker">{job.dates}</p>
              <h3>{job.company}</h3>
              <p className="card-title">{job.title}</p>
              <p className="card-body">{job.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Coaching</h2>
          <a className="more" href="#/coaching">
            Every season
          </a>
        </div>
        <div className="grid grid-2">
          {COACHING.map((item) => (
            <article key={item.team} className="card" style={{ borderTopColor: item.accent }}>
              <p className="card-kicker">{item.years}</p>
              <h3>{item.team}</h3>
              <p className="card-title">{item.role}</p>
              <p className="card-body">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Projects</h2>
        <div className="grid">
          {PROJECTS.map((project) => (
            <a key={project.name} className="card card-link" href={project.url}>
              <p className="card-kicker">{new URL(project.url).hostname.replace(/^www\./, "")}</p>
              <h3>{project.name}</h3>
              <p className="card-body">{project.summary}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
