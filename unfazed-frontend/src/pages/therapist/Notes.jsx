import NoteEditor from "../../components/notes/NoteEditor.jsx";

export default function Notes() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Session Notes</span>
        <h1 className="h1">Notes</h1>
        <NoteEditor />
      </div>
    </section>
  );
}