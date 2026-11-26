import { useState } from "react";
import axiosInstance from "../../api/axiosInstance.js";
import Button from "../common/Button.jsx";

export default function NoteEditor() {
  const [note, setNote] = useState({
    client: "",
    subjective: "",
    objective: "",
    assessment: "",
    plan: ""
  });
  const [saved, setSaved] = useState(false);

  const save = async () => {
    await axiosInstance.post("/notes", note);
    setSaved(true);
  };

  return (
    <div className="card">
      <div className="grid grid-2" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <Field label="Client">
          <input value={note.client} onChange={(event) => setNote({ ...note, client: event.target.value })} />
        </Field>
        <Field label="Session date">
          <input type="date" />
        </Field>
      </div>

      {["subjective", "objective", "assessment", "plan"].map((field) => (
        <div key={field} style={{ marginTop: 18 }}>
          <label style={{ textTransform: "capitalize" }}>{field}</label>
          <textarea
            rows={3}
            value={note[field]}
            onChange={(event) => setNote({ ...note, [field]: event.target.value })}
          />
        </div>
      ))}

      <div style={{ marginTop: 20, display: "flex", gap: 14, alignItems: "center" }}>
        <Button onClick={save}>Save Note</Button>
        {saved && <span style={{ color: "var(--orange-700)" }}>Note saved.</span>}
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label>{label}</label>
      {children}
    </div>
  );
}