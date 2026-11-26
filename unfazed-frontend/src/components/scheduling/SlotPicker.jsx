import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance.js";
import Loader from "../common/Loader.jsx";

export default function SlotPicker({ onSelect }) {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const loadSlots = async () => {
      try {
        const { data } = await axiosInstance.get("/availability");
        setSlots(data.slots || []);
      } finally {
        setLoading(false);
      }
    };

    loadSlots();
  }, []);

  if (loading) return <Loader label="Loading available slots..." />;

  return (
    <div className="grid grid-4">
      {slots.map((slot) => (
        <button
          key={slot.id}
          onClick={() => {
            setSelectedId(slot.id);
            onSelect(slot);
          }}
          className="card"
          style={{
            cursor: "pointer",
            borderColor: selectedId === slot.id ? "var(--orange-500)" : "var(--border)",
            background: selectedId === slot.id ? "var(--orange-50)" : "white"
          }}
        >
          <strong>{slot.date}</strong>
          <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>{slot.time}</p>
          <p style={{ margin: "8px 0 0", fontWeight: 700, color: "var(--orange-600)" }}>
            {slot.therapist}
          </p>
        </button>
      ))}
    </div>
  );
}