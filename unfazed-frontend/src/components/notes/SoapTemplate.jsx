const FIELDS = [
  ["subjective", "Subjective"],
  ["objective", "Objective"],
  ["assessment", "Assessment"],
  ["plan", "Plan"],
];

export default function SoapTemplate({ value, onChange }) {
  return (
    <div className="card">
      <h3>SOAP template</h3>
      {FIELDS.map(([key, label]) => (
        <label key={key} className="soap-field">
          <strong>{label}</strong>
          <textarea
            rows="3"
            value={value[key] || ""}
            onChange={(event) => onChange({ ...value, [key]: event.target.value })}
          />
        </label>
      ))}
    </div>
  );
}