import { useState } from "react";
import axiosInstance from "../../api/axiosInstance.js";
import SlotPicker from "../../components/scheduling/SlotPicker.jsx";
import Button from "../../components/common/Button.jsx";

export default function BookingPage() {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [status, setStatus] = useState("");

  const confirmBooking = async () => {
    if (!selectedSlot) return;

    setStatus("Confirming...");
    try {
      await axiosInstance.post("/bookings", { slotId: selectedSlot.id });
      setStatus("Booking confirmed. Check your client portal for details.");
    } catch {
      setStatus("Could not confirm the booking. Please try again.");
    }
  };

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Book a Session</span>
        <h1 className="h1">Choose a time that works for you</h1>
        <p className="lead">
          Start with a ₹299 intro session. Fully confidential, with no
          commitment.
        </p>

        <div className="card" style={{ marginTop: 34 }}>
          <SlotPicker onSelect={setSelectedSlot} />

          <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 16 }}>
            <Button onClick={confirmBooking}>Confirm Booking</Button>
            {status && <span style={{ color: "var(--orange-700)" }}>{status}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}