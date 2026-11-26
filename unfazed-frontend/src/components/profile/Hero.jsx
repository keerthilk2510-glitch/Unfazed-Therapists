import Button from "../common/Button.jsx";

export default function Hero() {
  return (
    <section
      style={{
        background:
          "linear-gradient(135deg, var(--orange-50) 0%, #fff 55%, var(--orange-100) 100%)",
        padding: "90px 0 80px"
      }}
    >
      <div className="container">
        <span className="badge">8,000+ people have broken their cycle</span>

        <h1 className="h1" style={{ marginTop: 20 }}>
          Break the cycle.
          <br />
          Before it breaks another relationship.
        </h1>

        <p className="lead">
          Your pain has a pattern. It did not start with you, but it can end
          with you. Unfazed connects you with Certified Therapists who help you
          find it, face it, and stop passing it on.
        </p>

        <div style={{ display: "flex", gap: 14, marginTop: 30, flexWrap: "wrap" }}>
          <Button href="/therapists#all-therapists">Find My Therapist</Button>
          <Button href="/discovery-call" variant="outline">
            Take a Discovery Call
          </Button>
        </div>

        <div
          style={{
            display: "flex",
            gap: 18,
            marginTop: 28,
            flexWrap: "wrap",
            color: "var(--orange-700)",
            fontWeight: 700
          }}
        >
          <span>✓ 100% Confidential</span>
          <span>✓ Certified Therapists</span>
          <span>✓ Sessions from ₹299</span>
        </div>
      </div>
    </section>
  );
}