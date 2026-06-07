export function StatCard({ value, label, detail }) {
  return (
    <article className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
      <p>{detail}</p>
    </article>
  );
}

export function ChipList({ items }) {
  return (
    <div className="chip-list">
      {items.map((item) => <span key={item}>{item}</span>)}
    </div>
  );
}

export function InfoCard({ title, text, children }) {
  return (
    <article className="info-card">
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children}
    </article>
  );
}
