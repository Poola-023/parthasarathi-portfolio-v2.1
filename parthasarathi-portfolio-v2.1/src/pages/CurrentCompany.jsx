import PageShell from "../components/PageShell";
import { ChipList, InfoCard } from "../components/Cards";
import { currentCompany } from "../data/portfolioData";

export default function CurrentCompany() {
  return (
    <PageShell
      kicker="Present Company"
      title={`${currentCompany.role} at ${currentCompany.company}`}
      intro="This page is separated from GitHub projects, so recruiters can clearly understand professional client experience."
    >
      <div className="company-layout">
        <article className="company-hero-card">
          <div className="company-meta-grid">
            <div><span>Company</span><strong>{currentCompany.company}</strong></div>
            <div><span>Role</span><strong>{currentCompany.role}</strong></div>
            <div><span>Location</span><strong>{currentCompany.location}</strong></div>
            <div><span>Duration</span><strong>{currentCompany.duration}</strong></div>
          </div>
          <div className="company-project-box">
            <p className="kicker">Current Client Project</p>
            <h2>{currentCompany.project}</h2>
            <p>{currentCompany.clientType}</p>
          </div>
        </article>

        <InfoCard title="Healthcare Modules">
          <ChipList items={currentCompany.modules} />
        </InfoCard>

        <InfoCard title="Current Project Environment">
          <ChipList items={currentCompany.environment} />
        </InfoCard>

        <article className="wide-card">
          <h3>Professional Responsibilities</h3>
          <ul className="clean-list">
            {currentCompany.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      </div>
    </PageShell>
  );
}
