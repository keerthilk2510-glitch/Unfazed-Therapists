export default function StatCard({ value, label }) {
  return (
    <div className="card">
      <strong style={{ fontSize: 30, color: "var(--orange-600)" }}>{value}</strong>
      <p style={{ color: "var(--muted)", margin: "8px 0 0", fontWeight: 600 }}>{label}</p>
    </div>
  );
}