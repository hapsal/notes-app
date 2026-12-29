import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { isAxiosError } from "axios";
import { api } from "../api/client";
import { useAuth } from "../auth/AuthContext";

// Django sends errors like: { "password": ["This password is too common."] }
type FieldErrors = Record<string, string[]>;

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFieldErrors({});
    setGeneralError("");
    setLoading(true);
    try {
      // 1. Create the account
      await api.post("/auth/register/", { username, email, password });
      // 2. Log in with the same credentials (gets the JWT tokens)
      await login(username, password);
      // 3. Go to the notes page
      navigate("/");
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 400) {
        // 400 = validation failed; Django tells us which fields were wrong
        setFieldErrors(err.response.data as FieldErrors);
      } else {
        setGeneralError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Register</h1>

      <input placeholder="Username" value={username}
             onChange={(e) => setUsername(e.target.value)} required />
      <FieldError messages={fieldErrors.username} />

      <input type="email" placeholder="Email" value={email}
             onChange={(e) => setEmail(e.target.value)} required />
      <FieldError messages={fieldErrors.email} />

      <input type="password" placeholder="Password" value={password}
             onChange={(e) => setPassword(e.target.value)} required />
      <FieldError messages={fieldErrors.password} />

      {generalError && <p role="alert">{generalError}</p>}

      <button disabled={loading}>{loading ? "Creating account…" : "Register"}</button>
      <p>Already have an account? <Link to="/login">Log in</Link></p>
    </form>
  );
}

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages || messages.length === 0) return null;
  return (
    <ul role="alert">
      {messages.map((msg) => (
        <li key={msg}>{msg}</li>
      ))}
    </ul>
  );
}