export default function RevenueChart() {
  const data = [32000, 41000, 38000, 52000, 61000, 74000];

  return (
    <div className="card">
      <h3>Revenue trend</h3>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 220, marginTop: 24 }}>
        {data.map((value, index) => (
          <div
            key={index}
            style={{
              flex: 1,
              height: `${(value / 74000) * 100}%`,
              background: "var(--orange-400)",
              borderRadius: 10
            }}
            title={`₹${value}`}
          />
        ))}
      </div>
    </div>
  );
}