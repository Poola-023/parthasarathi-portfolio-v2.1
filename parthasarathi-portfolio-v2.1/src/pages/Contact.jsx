import PageShell from "../components/PageShell";
import { profile } from "../data/portfolioData";

export default function Contact() {
  const contactActions = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "Call", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { label: "LinkedIn", value: "Open Profile", href: profile.linkedin, external: true },
    { label: "GitHub", value: "Open Profile", href: profile.github, external: true },
    { label: "Resume", value: "Download PDF CV", href: profile.resume, download: true, full: true },
  ];

  return (
    <PageShell
      kicker="Contact"
      title="Let’s discuss Java Full Stack, Spring Boot or React roles."
      intro="The contact page gives recruiters direct actions for email, call, LinkedIn, GitHub and resume download."
    >
      <div className="contact-layout">
        <article className="contact-card large-contact">
          <h3>{profile.name}</h3>
          <p>{profile.headline}</p>

          <div className="contact-actions-grid">
            {contactActions.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={item.full ? "contact-action-full" : ""}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                download={item.download || undefined}
              >
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </a>
            ))}
          </div>
        </article>

        <aside className="availability-card">
          <span className="status-dot" />
          <h3>Availability</h3>
          <p>{profile.notice}</p>
          <p>{profile.location}</p>
          <p>Target: Java Full Stack / Spring Boot / React JS roles</p>
        </aside>
      </div>
    </PageShell>
  );
}
