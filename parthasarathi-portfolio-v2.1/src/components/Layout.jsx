import { useEffect, useState } from "react";
import { navigation, profile } from "../data/portfolioData";

export function AppLink({ href, children, className = "", onNavigate }) {
  const handleClick = (event) => {
    if (href.startsWith("/")) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <a href={href} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}

export default function Layout({ children, currentRoute, path, navigate }) {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  return (
    <div className="app-shell">
      <div className="bg-grid" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand-card">
          <button className="mobile-close" type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button>
          <div className="brand-logo">PP</div>
          <div>
            <p>{profile.name}</p>
            <span>{profile.role}</span>
          </div>
        </div>

        <nav className="side-nav" aria-label="Portfolio pages">
          {navigation.map((item) => (
            <AppLink
              key={item.path}
              href={item.path}
              onNavigate={navigate}
              className={path === item.path ? "active" : ""}
            >
              <span>{item.label}</span>
            </AppLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="status-dot" />
          <p>Open to Java Full Stack roles</p>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="menu-button" type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            ☰
          </button>
          <div className="route-title">
            <span>{currentRoute?.label || "Portfolio"}</span>
            <strong>Developer Portfolio V2.1</strong>
          </div>
          <div className="top-actions">
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))}
              aria-label="Toggle dark and light mode"
            >
              <span>{theme === "dark" ? "☀️" : "🌙"}</span>
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <a className="resume-button" href={profile.resume} download>Download CV</a>
          </div>
        </header>

        {children}

        <footer className="footer">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React + Vite.</p>
          <div>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
