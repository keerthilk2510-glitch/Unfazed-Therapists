import { useState } from "react";
import Button from "../components/common/Button.jsx";

const therapists = [
  {
    name: "Ashmita",
    specialty: "Anxiety & Stress",
    experience: "4 years experience",
    rating: 4.8,
    language: "Hindi & English"
  },
  {
    name: "Sanskriti",
    specialty: "Depression",
    experience: "2 years experience",
    rating: 4.5,
    language: "Hindi & English"
  },
  {
    name: "Aadya",
    specialty: "Relationships",
    experience: "4 years experience",
    rating: 4.3,
    language: "English"
  },
  {
    name: "Parnika",
    specialty: "Couples Therapy",
    experience: "9 years experience",
    rating: 4.6,
    language: "Hindi & English"
  }
];

export default function Therapists() {
  const [concern, setConcern] = useState("Any concern");
  const [language, setLanguage] = useState("Any language");
  const [gender, setGender] = useState("Any");
  const [availability, setAvailability] = useState("Any time");

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Our Therapists</span>
        <h1 className="h1">Find the therapist who gets your pattern</h1>
        <p className="lead">
          Not just any therapist — the one matched to your concern, language,
          and schedule.
        </p>

        <div className="card" style={{ marginTop: 30 }}>
          <div className="grid grid-4">
            <Field label="What do you need help with?">
              <select value={concern} onChange={(event) => setConcern(event.target.value)}>
                {["Any concern", ...["Anxiety & panic", "Depression", "Relationships", "Trauma & PTSD", "Burnout", "Grief & loss", "LGBTQ+ affirming", "Teen therapy"]].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>

            <Field label="Preferred language">
              <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                {["Any language", "Hindi", "English", "Bengali", "Tamil", "Telugu"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>

            <Field label="Therapist gender">
              <select value={gender} onChange={(event) => setGender(event.target.value)}>
                {["Any", "Woman", "Man"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>

            <Field label="Availability">
              <select value={availability} onChange={(event) => setAvailability(event.target.value)}>
                {["Any time", "Mornings", "Evenings", "Weekends"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
          </div>

          <div style={{ marginTop: 18 }}>
            <Button href="/booking">Find My Match</Button>
          </div>
        </div>

        <div className="grid grid-3" style={{ marginTop: 38 }}>
          {therapists.map((therapist) => (
            <TherapistCard key={therapist.name} therapist={therapist} />
          ))}
        </div>

        <div className="card" style={{ marginTop: 40, textAlign: "center" }}>
          <h2 className="h2">Not the right fit?</h2>
          <p className="lead" style={{ margin: "0 auto 20px" }}>
            Switch therapists anytime, at no extra cost. We would rather you get
            the right match than stay with the wrong one.
          </p>
          <Button href="/therapists">Browse Therapists</Button>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label>{label}</label>
      {children}
    </div>
  );
}

function TherapistCard({ therapist }) {
  return (
    <article className="card">
      <div
        style={{
          width: 62,
          height: 62,
          borderRadius: "50%",
          background: "var(--orange-100)",
          display: "grid",
          placeItems: "center",
          fontSize: 24,
          marginBottom: 16
        }}
      >
        {therapist.name[0]}
      </div>

      <h3 style={{ margin: "0 0 6px" }}>{therapist.name}</h3>
      <p style={{ color: "var(--muted)", margin: 0 }}>{therapist.specialty}</p>
      <p style={{ color: "var(--muted)", fontSize: 14 }}>{therapist.experience}</p>

      <div className="badge">⭐ {therapist.rating} rating</div>
      <p style={{ color: "var(--muted)", fontSize: 14, margin: "12px 0 18px" }}>
        {therapist.language}
      </p>

      <Button href="/booking">Book a Session</Button>
    </article>
  );
}