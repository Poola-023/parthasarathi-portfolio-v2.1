export default function PageShell({ kicker, title, intro, children, compact = false }) {
  return (
    <section className={`page-shell ${compact ? "compact-page" : ""}`}>
      <div className="page-heading">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        {intro && <p className="page-intro">{intro}</p>}
      </div>
      {children}
    </section>
  );
}
