import { COACHING } from "../content";

export function Coaching() {
  return (
    <section className="section">
      <h2>Coaching</h2>
      <div className="grid grid-2">
        {COACHING.map((item) => (
          <article key={item.team} className="card" style={{ borderTopColor: item.accent }}>
            <p className="card-kicker">{item.years}</p>
            <h3>{item.team}</h3>
            <p className="card-title">{item.role}</p>
            <p className="card-body">{item.summary}</p>
            {item.seasons.length > 0 ? (
              <ul className="seasons">
                {item.seasons.map((season) => (
                  <li key={season.years}>
                    <span className="season-years">{season.years}</span>
                    <span className="record">{season.record ?? "In progress"}</span>
                    {season.notes ? <p className="season-notes">{season.notes}</p> : null}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
