import PageShell from "../components/PageShell";
import { ChipList } from "../components/Cards";
import { skillGroups } from "../data/portfolioData";

export default function Skills() {
  return (
    <PageShell
      kicker="Skills"
      title="Skill matrix separated by real work areas."
      intro="This page keeps backend, frontend, database, tools, domain and delivery skills clearly separated for recruiters."
    >
      <div className="skills-page-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-card-head">
              <span>{group.icon}</span>
              <div>
                <h3>{group.title}</h3>
                <small>{group.level}</small>
              </div>
            </div>
            <p>{group.summary}</p>
            <ChipList items={group.items} />
          </article>
        ))}
      </div>
    </PageShell>
  );
}
