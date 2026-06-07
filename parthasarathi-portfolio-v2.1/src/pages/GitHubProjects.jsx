import PageShell from "../components/PageShell";
import { ChipList } from "../components/Cards";
import { githubProjects, profile } from "../data/portfolioData";

export default function GitHubProjects() {
  return (
    <PageShell
      kicker="GitHub Projects"
      title="Personal projects separated from company work."
      intro="These cards are designed for recruiters to quickly see your GitHub-style product building, stack and feature ownership."
    >
      <div className="projects-page-grid">
        {githubProjects.map((project, index) => (
          <article className="github-project-card" key={project.name}>
            <div className="project-index">0{index + 1}</div>
            <div className="project-card-head">
              <div>
                <span>{project.category}</span>
                <h3>{project.name}</h3>
              </div>
              <small>{project.status}</small>
            </div>
            <p>{project.summary}</p>
            <ChipList items={project.stack} />
            <ul className="feature-list">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <a href={project.repo} target="_blank" rel="noreferrer" className="project-link">Open GitHub →</a>
          </article>
        ))}
      </div>

      <section className="github-cta-card">
        <div>
          <p className="kicker">Profile Link</p>
          <h2>All project repositories are connected under one GitHub profile.</h2>
        </div>
        <a href={profile.github} target="_blank" rel="noreferrer" className="primary-link">Visit GitHub Profile</a>
      </section>
    </PageShell>
  );
}
