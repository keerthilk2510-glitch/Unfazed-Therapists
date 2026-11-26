import { useState } from "react";
import axiosInstance from "../../api/axiosInstance.js";
import Button from "../common/Button.jsx";

export default function CheckoutForm({ amount, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const pay = async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axiosInstance.post("/payments/create-order", {
        amount
      });
      onSuccess(data);
    } catch {
      setError("Payment could not be started. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>₹{amount} Intro Session</h3>
      <p className="lead" style={{ fontSize: 15 }}>
        100% confidential. Certified therapist. Cancel anytime.
      </p>

      <Button onClick={pay}>{loading ? "Processing..." : "Pay Securely"}</Button>
      {error && <p style={{ color: "#b91c1c", marginTop: 12 }}>{error}</p>}
    </div>
  );
}