import Button from "../components/common/Button.jsx";

export default function About() {
  return (
    <section className="section" style={{ background: "var(--orange-50)" }}>
      <div className="container">
        <span className="eyebrow">Our Story</span>
        <h1 className="h1">
          Online therapy in India, built from watching silence destroy people.
        </h1>

        <p className="lead">
          Unfazed did not begin with a business plan. It began with watching the
          people we loved fall apart — and realizing that the thing destroying
          them was not weakness. It was the absence of the right help, at the
          right moment.
        </p>

        <blockquote
          style={{
            borderLeft: "4px solid var(--orange-500)",
            paddingLeft: 20,
            margin: "34px 0",
            fontSize: 22,
            fontWeight: 700
          }}
        >
          “The people around me were not broken. They were untreated. And the
          world was either ignoring them — or exploiting them.”
        </blockquote>

        <div className="grid grid-4">
          <Proof value="60%" label="Clients stay beyond 6 months" />
          <Proof value="8,000+" label="People helped so far" />
          <Proof value="4.9★" label="Average therapist rating" />
          <Proof value="100%" label="Therapists certified" />
        </div>

        <div style={{ display: "flex", gap: 14, marginTop: 40, flexWrap: "wrap" }}>
          <Button href="/discovery-call">Break Your Cycle — from ₹299</Button>
          <Button href="/therapists" variant="outline">
            Meet Our Therapists
          </Button>
        </div>
      </div>
    </section>
  );
}

function Proof({ value, label }) {
  return (
    <div className="card">
      <strong style={{ fontSize: 30, color: "var(--orange-600)" }}>{value}</strong>
      <p style={{ color: "var(--muted)", margin: "8px 0 0" }}>{label}</p>
    </div>
  );
}