import { useState } from "react";
import axiosInstance from "../api/axiosInstance.js";
import Button from "../components/common/Button.jsx";

const WHATSAPP_LINK = `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}?text=Hey!%20I%27d%20like%20to%20find%20a%20therapist%20for%20me%20and%20get%20the%20details%20about%20therapy.`;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "General question",
    role: "Client / looking for therapy",
    subject: "",
    message: "",
    urgency: "Not urgent"
  });
  const [status, setStatus] = useState("");

  const update = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setStatus("Sending...");

    try {
      await axiosInstance.post("/contact-messages", form);
      setStatus("Thank you. A real person from our team will reply soon.");
    } catch {
      setStatus("Something went wrong. Please WhatsApp or email us directly.");
    }
  };

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Contact Us</span>
        <h1 className="h1">We are real people. Talk to us.</h1>
        <p className="lead">
          Whether you need help with your account, want to join as a therapist,
          have a press enquiry, or just need to ask something — we respond to
          every message.
        </p>

        <div className="grid grid-3" style={{ marginTop: 36 }}>
          <ContactCard
            title="WhatsApp us"
            description="Fastest way to reach us. Available Mon–Sat, 9 AM–8 PM IST."
            action="Open WhatsApp"
            href={WHATSAPP_LINK}
          />
          <ContactCard
            title="Email us"
            description="For detailed questions, account issues, or anything needing a longer response."
            action="contact@unfazed.in"
            href="mailto:contact@unfazed.in"
          />
          <ContactCard
            title="Join as a therapist"
            description="Bring your practice to Unfazed. Start with a 3-month free trial."
            action="See therapist plan"
            href="/therapists"
          />
        </div>

        <form className="card" onSubmit={submit} style={{ marginTop: 40 }}>
          <h2 className="h2" style={{ fontSize: 28 }}>
            Send us a message
          </h2>

          <div className="grid grid-3">
            <Field label="Your name">
              <input required value={form.name} onChange={update("name")} />
            </Field>
            <Field label="Email address">
              <input required type="email" value={form.email} onChange={update("email")} />
            </Field>
            <Field label="WhatsApp / Phone">
              <input value={form.phone} onChange={update("phone")} />
            </Field>
            <Field label="Topic">
              <select value={form.topic} onChange={update("topic")}>
                {["General question", "Account support", "Joining as therapist", "Billing & payments", "Privacy & data", "Press & media"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="I am a…">
              <select value={form.role} onChange={update("role")}>
                {["Client / looking for therapy", "Therapist / practitioner", "Parent or caregiver", "Press or media", "Other"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Response needed">
              <select value={form.urgency} onChange={update("urgency")}>
                {["Not urgent", "Soon", "Urgent"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
          </div>

          <div style={{ marginTop: 18 }}>
            <Field label="Subject">
              <input required value={form.subject} onChange={update("subject")} />
            </Field>
          </div>

          <div style={{ marginTop: 18 }}>
            <Field label="Message">
              <textarea rows={5} required value={form.message} onChange={update("message")} />
            </Field>
          </div>

          <label style={{ marginTop: 18, display: "flex", gap: 10, alignItems: "center" }}>
            <input type="checkbox" required style={{ width: 18 }} />
            I agree that Unfazed may use the information provided to contact me
            regarding my query.
          </label>

          <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 16 }}>
            <Button type="submit">Send Message</Button>
            {status && <span style={{ color: "var(--orange-700)" }}>{status}</span>}
          </div>
        </form>
      </div>
    </section>
  );
}

function ContactCard({ title, description, action, href }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="lead" style={{ fontSize: 15 }}>{description}</p>
      <Button href={href} variant="outline">{action}</Button>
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