import Calendar from "../../components/scheduling/Calendar.jsx";

export default function Schedule() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Scheduling</span>
        <h1 className="h1">Manage availability</h1>
        <Calendar />
      </div>
    </section>
  );
}