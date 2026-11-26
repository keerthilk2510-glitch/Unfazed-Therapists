import RevenueChart from "../../components/analytics/RevenueChart.jsx";
import StatCard from "../../components/analytics/StatCard.jsx";

export default function Analytics() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Analytics</span>
        <h1 className="h1">Practice performance</h1>

        <div className="grid grid-4" style={{ marginTop: 32 }}>
          <StatCard value="₹1.2L" label="Monthly revenue" />
          <StatCard value="72%" label="Session completion" />
          <StatCard value="38" label="New clients" />
          <StatCard value="4.8★" label="Client rating" />
        </div>

        <div style={{ marginTop: 30 }}>
          <RevenueChart />
        </div>
      </div>
    </section>
  );
}
