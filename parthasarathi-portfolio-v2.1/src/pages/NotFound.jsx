import PageShell from "../components/PageShell";

export default function NotFound({ navigate }) {
  return (
    <PageShell kicker="404" title="Page not found" intro="This route is not available in the portfolio yet." compact>
      <button className="primary-btn" type="button" onClick={() => navigate("/")}>Go Home</button>
    </PageShell>
  );
}
