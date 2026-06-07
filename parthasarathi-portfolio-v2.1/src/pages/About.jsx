import PageShell from "../components/PageShell";
import { InfoCard } from "../components/Cards";

export default function About() {
  return (
    <PageShell
      kicker="About"
      title="A full-stack developer focused on stable business applications."
      intro="My background combines enterprise production support, backend enhancement, database analysis and modern frontend project building."
    >
      <div className="two-column-grid">
        <InfoCard title="What I do" text="I develop and maintain enterprise web application features across UI, backend and database layers. My strength is understanding a functional issue, tracing logs/data/application flow and delivering a stable fix." />
        <InfoCard title="How I build" text="I prefer clean modules, simple UI, clear REST API contracts and database-driven workflows. I use React for dashboards and Spring Boot/Java for backend-focused project development." />
        <InfoCard title="Career direction" text="I am targeting Java Full Stack, Spring Boot, React JS and backend-heavy roles where production support experience and feature development both matter." />
        <InfoCard title="Domain advantage" text="Healthcare/MMIS experience helps me work with enterprise workflows, strict validation, multiple modules, testing cycles and release discipline." />
      </div>
    </PageShell>
  );
}
