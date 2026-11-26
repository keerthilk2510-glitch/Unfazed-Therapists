export default function ClientCard({ client }) {
  return (
    <article className="card client-card">
      <div className="avatar">{client.name.charAt(0)}</div>
      <div>
        <h4>{client.name}</h4>
        <p className="muted">{client.concern}</p>
      </div>
      <span className={`status ${client.status.toLowerCase()}`}>{client.status}</span>
    </article>
  );
}