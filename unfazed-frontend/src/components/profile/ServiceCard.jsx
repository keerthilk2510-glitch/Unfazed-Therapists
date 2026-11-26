import Button from "../common/Button.jsx";

export default function ServiceCard({ icon, title, description }) {
  return (
    <article className="card">
      <div style={{ fontSize: 34 }}>{icon}</div>
      <h3 style={{ margin: "14px 0 8px" }}>{title}</h3>
      <p className="lead" style={{ fontSize: 15 }}>
        {description}
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
        <Button href="/discovery-call">Book a Session</Button>
        <Button href="/therapists" variant="outline">
          Browse Therapists
        </Button>
      </div>
    </article>
  );
}