import Button from "../components/common/Button.jsx";

const concerns = [
  "Anxiety & Stress",
  "Depression",
  "Relationships",
  "Trauma & PTSD",
  "Burnout",
  "Grief & Loss",
  "LGBTQ+ Affirming",
  "Teen Therapy"
];

export default function Specialties() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Specialties</span>
        <h1 className="h1">Find support for your concern</h1>
        <p className="lead">
          Choose the area that feels most relevant. You do not need to have the
          perfect words to begin.
        </p>

        <div className="grid grid-3" style={{ marginTop: 40 }}>
          {concerns.map((concern) => (
            <div key={concern} className="card">
              <h3>{concern}</h3>
              <p className="lead" style={{ fontSize: 15 }}>
                Connect with a certified therapist who understands this concern
                and can support you in Hindi or English.
              </p>
              <Button href="/therapists">Browse Therapists</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}