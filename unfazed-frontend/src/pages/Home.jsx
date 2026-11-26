import Hero from "../components/profile/Hero.jsx";
import ServiceCard from "../components/profile/ServiceCard.jsx";
import Button from "../components/common/Button.jsx";

const specialties = [
  {
    icon: "🤯",
    title: "Anxiety & Stress",
    description: "Understand triggers, quiet the noise, and build lasting calm."
  },
  {
    icon: "🌧️",
    title: "Depression",
    description: "Get support for low mood, motivation, hopelessness, and isolation."
  },
  {
    icon: "❤️",
    title: "Relationships",
    description: "Break repeating relationship patterns and communicate more safely."
  },
  {
    icon: "🧩",
    title: "Trauma",
    description: "Process difficult experiences with trained, certified specialists."
  },
  {
    icon: "🕊️",
    title: "Grief",
    description: "Make space for loss without having to face it alone."
  },
  {
    icon: "🔥",
    title: "Burnout",
    description: "Recover from exhaustion, overwhelm, and chronic workplace stress."
  }
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container">
          <span className="eyebrow">Core Specialties</span>
          <h2 className="h2">Support for what you are carrying</h2>
          <p className="lead">
            Your pain has a pattern. It did not start with you, but it can end
            with you.
          </p>

          <div className="grid grid-3" style={{ marginTop: 38 }}>
            {specialties.map((item) => (
              <ServiceCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--orange-50)" }}>
        <div className="container">
          <div className="grid grid-4">
            <Stat value="8,000+" label="People helped" />
            <Stat value="4.9★" label="Average rating" />
            <Stat value="60%" label="Stay 6+ months" />
            <Stat value="₹299" label="Sessions from" />
          </div>

          <div style={{ marginTop: 44, textAlign: "center" }}>
            <h2 className="h2">Ready to break your cycle?</h2>
            <p className="lead" style={{ margin: "0 auto 24px" }}>
              Matched with a verified specialist. Fully confidential.
            </p>
            <Button href="/therapists">Find My Therapist</Button>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }) {
  return (
    <div className="card" style={{ textAlign: "center" }}>
      <div style={{ fontSize: 32, fontWeight: 800, color: "var(--orange-600)" }}>
        {value}
      </div>
      <div style={{ color: "var(--muted)", fontWeight: 600 }}>{label}</div>
    </div>
  );
}