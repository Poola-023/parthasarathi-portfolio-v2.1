import { profile, stats, strengths } from "../data/portfolioData";
import { StatCard, ChipList } from "../components/Cards";

export default function Home({ navigate }) {
  return (
    <section className="home-page">
      <div className="hero-grid">
        <div className="hero-copy-block">
          <p className="kicker">Java • Spring Boot • React JS • SQL</p>
          <h1>
            Building reliable enterprise applications with clean backend logic and useful UI.
          </h1>
          <p>
            I am {profile.name}, a Java Full Stack Developer with enterprise healthcare/MMIS experience and hands-on project practice in Spring Boot, REST APIs, React JS and SQL-based applications.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" type="button" onClick={() => navigate("/github-projects")}>View GitHub Projects</button>
            <button className="secondary-btn" type="button" onClick={() => navigate("/current-company")}>Current Company</button>
          </div>
        </div>

        <aside className="profile-console">
          <div className="console-top"><span /><span /><span /></div>
          <div className="console-body">
            <p><em>developer.name</em> = "{profile.name}"</p>
            <p><em>developer.role</em> = "{profile.role}"</p>
            <p><em>developer.location</em> = "{profile.location}"</p>
            <p><em>developer.focus</em> = "Backend + UI + SQL"</p>
            <p><em>developer.domain</em> = "Healthcare MMIS"</p>
          </div>
          <div className="console-strip">Available with {profile.notice}</div>
        </aside>
      </div>

      <div className="stats-grid">
        {stats.map((item) => <StatCard key={item.label} {...item} />)}
      </div>

      <section className="snapshot-card">
        <div>
          <p className="kicker">Quick Profile</p>
          <h2>Enterprise developer profile with practical GitHub projects.</h2>
        </div>
        <ChipList items={strengths} />
      </section>
    </section>
  );
}
