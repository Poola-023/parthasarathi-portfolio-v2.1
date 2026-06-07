import PageShell from "../components/PageShell";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <PageShell
      kicker="Education"
      title="Electrical engineering education with software engineering career path."
      intro="Education details are shown as a dedicated page for clarity in recruiter screening."
    >
      <div className="education-timeline">
        {education.map((item) => (
          <article className="education-card" key={item.degree}>
            <div className="education-year">{item.year}</div>
            <div>
              <span>{item.type}</span>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              <small>{item.board}</small>
              <p className="education-note">{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
