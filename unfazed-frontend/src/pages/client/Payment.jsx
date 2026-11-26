import { useState } from "react";
import axiosInstance from "../../api/axiosInstance.js";
import CheckoutForm from "../../components/payments/CheckoutForm.jsx";
import Button from "../../components/common/Button.jsx";

export default function Payment() {
  const [paid, setPaid] = useState(false);

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 620 }}>
        <span className="eyebrow">Secure Payment</span>
        <h1 className="h1">Complete your booking</h1>

        {paid ? (
          <div className="card" style={{ textAlign: "center" }}>
            <h2 className="h2">Payment successful</h2>
            <p className="lead">Your session has been reserved.</p>
            <Button href="/client-portal">Go to Client Portal</Button>
          </div>
        ) : (
          <div className="card">
            <CheckoutForm amount={299} onSuccess={() => setPaid(true)} />
          </div>
        )}
      </div>
    </section>
  );
}