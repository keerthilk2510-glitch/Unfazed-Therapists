export default function Calendar() {
  return (
    <div className="card">
      <h3>Weekly availability</h3>
      <p className="lead" style={{ fontSize: 15 }}>
        Connect this component to your availability API to display and edit
        open slots.
      </p>
      <div className="grid grid-4">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
          <div key={day} className="card" style={{ textAlign: "center" }}>
            <strong>{day}</strong>
            <p style={{ color: "var(--muted)" }}>Available</p>
          </div>
        ))}
      </div>
    </div>
  );
}