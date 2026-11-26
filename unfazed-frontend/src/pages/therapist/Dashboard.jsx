import StatCard from "../../components/analytics/StatCard.jsx";
import Button from "../../components/common/Button.jsx";

export default function Dashboard() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Therapist Dashboard</span>
        <h1 className="h1">Your practice, at a glance</h1>

        <div className="grid grid-4" style={{ marginTop: 34 }}>
          <StatCard value="18" label="Upcoming sessions" />
          <StatCard value="32" label="Active clients" />
          <StatCard value="₹48,600" label="Revenue this month" />
          <StatCard value="4.8★" label="Average rating" />
        </div>

        <div className="card" style={{ marginTop: 36 }}>
          <h2 className="h2" style={{ fontSize: 28 }}>Today</h2>
          <p className="lead">No sessions are scheduled for the rest of today.</p>
          <Button href="/therapist/schedule">Open Schedule</Button>
        </div>
      </div>
    </section>
  );
}
