import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username, password);
      navigate("/");
    } catch {
      setError("Wrong username or password.");
    } finally {
      setLoading(false);
    }
  }

  
return (
  <div className="auth-page">
    <form className="auth-card" onSubmit={handleSubmit}>
      <h1>Log in</h1>
      <input placeholder="Username" value={username}
             onChange={(e) => setUsername(e.target.value)} required />
      <input type="password" placeholder="Password" value={password}
             onChange={(e) => setPassword(e.target.value)} required />
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Logging in…" : "Log in"}
      </button>
      <p className="muted">No account? <Link to="/register">Register</Link></p>
    </form>
  </div>
);
}