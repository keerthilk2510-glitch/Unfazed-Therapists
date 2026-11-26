import { Link } from "react-router-dom";

const WHATSAPP_LINK = `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}?text=Hey!%20I%27d%20like%20to%20find%20a%20therapist%20for%20me%20and%20get%20the%20details%20about%20therapy.`;

export default function Footer() {
  return (
    <footer style={{ background: "var(--orange-50)", padding: "60px 0" }}>
      <div className="container">
        <div className="grid grid-4">
          <div>
            <h3 style={{ fontSize: 22 }}>unfazed</h3>
            <p className="lead" style={{ fontSize: 15 }}>
              Real therapists. Real change. No spiritual bypassing.
            </p>
          </div>

          <div>
            <strong>Explore</strong>
            <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
              <Link to="/specialties">Specialties</Link>
              <Link to="/therapists">Therapists</Link>
              <Link to="/about">Our Story</Link>
              <Link to="/faq">FAQs</Link>
            </div>
          </div>

          <div>
            <strong>Contact</strong>
            <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
              <a href="mailto:contact@unfazed.in">contact@unfazed.in</a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                WhatsApp Support
              </a>
              <a href="mailto:press@unfazed.in">press@unfazed.in</a>
            </div>
          </div>

          <div>
            <strong>Crisis Support</strong>
            <p className="lead" style={{ fontSize: 15 }}>
              If you or someone you know is in immediate danger, contact
              emergency services first. Confidential helplines are available
              24/7.
            </p>
          </div>
        </div>

        <p style={{ marginTop: 40, color: "var(--muted)", fontSize: 13 }}>
          © {new Date().getFullYear()} Unfazed. All rights reserved.
        </p>
      </div>
    </footer>
  );
}