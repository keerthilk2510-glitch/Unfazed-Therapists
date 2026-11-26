export default function ClientTable({ clients }) {
  return (
    <div className="card" style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 640 }}>
        <thead>
          <tr style={{ textAlign: "left", color: "var(--muted)" }}>
            <th style={{ padding: 12 }}>Client</th>
            <th style={{ padding: 12 }}>Concern</th>
            <th style={{ padding: 12 }}>Next session</th>
            <th style={{ padding: 12 }}>Status</th>
          </tr>
        </thead>

        <tbody>
          {clients.map((client) => (
            <tr key={client.id} style={{ borderTop: "1px solid var(--border)" }}>
              <td style={{ padding: 14, fontWeight: 700 }}>{client.name}</td>
              <td style={{ padding: 14 }}>{client.concern}</td>
              <td style={{ padding: 14 }}>{client.nextSession}</td>
              <td style={{ padding: 14 }}>
                <span className="badge">{client.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}