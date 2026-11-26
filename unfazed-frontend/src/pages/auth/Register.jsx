import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance.js";
import { useAuth } from "../../context/AuthContext.jsx";
import Button from "../../components/common/Button.jsx";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "client"
  });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const { data } = await axiosInstance.post("/auth/register", form);
      login(data.user, data.token);
      navigate(data.user.role === "therapist" ? "/therapist" : "/client-portal");
    } catch {
      setError("Could not create your account. Please try again.");
    }
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 520 }}>
        <div className="card">
          <span className="eyebrow">Get started</span>
          <h1 className="h2">Create your account</h1>

          <form onSubmit={submit}>
            <label>Full name</label>
            <input
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />

            <label style={{ marginTop: 16 }}>Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />

            <label style={{ marginTop: 16 }}>Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />

            <label style={{ marginTop: 16 }}>I am a…</label>
            <select
              value={form.role}
              onChange={(event) => setForm({ ...form, role: event.target.value })}
            >
              <option value="client">Client / looking for therapy</option>
              <option value="therapist">Therapist / practitioner</option>
            </select>

            {error && (
              <p style={{ color: "#b91c1c", fontWeight: 600, marginTop: 14 }}>{error}</p>
            )}

            <div style={{ marginTop: 22 }}>
              <Button type="submit">Create Account</Button>
            </div>
          </form>

          <p style={{ marginTop: 20 }}>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </section>
  );
}