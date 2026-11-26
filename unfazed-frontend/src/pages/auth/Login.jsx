import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance.js";
import { useAuth } from "../../context/AuthContext.jsx";
import Button from "../../components/common/Button.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const { data } = await axiosInstance.post("/auth/login", form);
      login(data.user, data.token);
      navigate(data.user.role === "therapist" ? "/therapist" : "/client-portal");
    } catch {
      setError("Invalid email or password.");
    }
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 480 }}>
        <div className="card">
          <span className="eyebrow">Welcome back</span>
          <h1 className="h2">Sign in</h1>

          <form onSubmit={submit}>
            <label>Email</label>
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
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />

            {error && (
              <p style={{ color: "#b91c1c", fontWeight: 600, marginTop: 14 }}>{error}</p>
            )}

            <div style={{ marginTop: 22 }}>
              <Button type="submit">Sign In</Button>
            </div>
          </form>

          <p style={{ marginTop: 20 }}>
            New to Unfazed? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}