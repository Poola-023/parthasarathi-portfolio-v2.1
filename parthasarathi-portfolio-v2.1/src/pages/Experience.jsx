import PageShell from "../components/PageShell";
import { timeline } from "../data/portfolioData";

export default function Experience() {
  return (
    <PageShell
      kicker="Experience"
      title="Work timeline and delivery exposure."
      intro="This page shows both professional enterprise experience and personal full-stack practice separately."
    >
      <div className="timeline-list">
        {timeline.map((item) => (
          <article className="timeline-card" key={`${item.title}-${item.period}`}>
            <div className="timeline-marker" />
            <div className="timeline-head">
              <div>
                <span>{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.company}</p>
              </div>
              <strong>{item.period}</strong>
            </div>
            <ul className="clean-list">
              {item.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
