import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Button from "./Button.jsx";

const WHATSAPP_LINK = `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}?text=Hey!%20I%27d%20like%20to%20find%20a%20therapist%20for%20me%20and%20get%20the%20details%20about%20therapy.`;

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)"
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 76,
          gap: 20
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "var(--ink)" }}>
          <strong style={{ fontSize: 22 }}>unfazed</strong>
        </Link>

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            fontWeight: 600,
            fontSize: 14
          }}
        >
          <NavLink to="/specialties">Specialties</NavLink>
          <NavLink to="/therapists">Therapists</NavLink>
          <NavLink to="/about">Our Story</NavLink>
          <NavLink to="/contact-us">Contact Us</NavLink>
          <NavLink to="/faq">FAQs</NavLink>
          <NavLink to="/employee-experience-program">For Team</NavLink>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            WhatsApp
          </a>

          {user ? (
            <button className="btn btn-primary" onClick={logout}>
              Sign Out
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
