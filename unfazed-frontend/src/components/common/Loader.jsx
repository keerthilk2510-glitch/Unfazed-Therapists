export default function Loader({ label = "Loading..." }) {
  return (
    <div style={{ padding: 50, textAlign: "center", color: "var(--muted)" }}>
      <div
        style={{
          width: 34,
          height: 34,
          margin: "0 auto 12px",
          borderRadius: "50%",
          border: "3px solid var(--orange-100)",
          borderTopColor: "var(--orange-500)",
          animation: "spin 0.8s linear infinite"
        }}
      />
      {label}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}