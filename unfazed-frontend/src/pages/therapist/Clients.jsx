import ClientTable from "../../components/crm/ClientTable.jsx";

const clients = [
  { id: 1, name: "Riya Sharma", concern: "Anxiety", nextSession: "Tomorrow, 5:00 PM", status: "Active" },
  { id: 2, name: "Aarav Mehta", concern: "Relationships", nextSession: "Fri, 7:30 PM", status: "Active" },
  { id: 3, name: "Neha Kapoor", concern: "Burnout", nextSession: "Sat, 11:00 AM", status: "Follow-up needed" }
];

export default function Clients() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Client Management</span>
        <h1 className="h1">Clients</h1>
        <ClientTable clients={clients} />
      </div>
    </section>
  );
}