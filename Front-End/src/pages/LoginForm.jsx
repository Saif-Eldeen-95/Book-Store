import { useState } from "react";
import "../styles/LoginForm.css";

export default function LoginForm({ apiUrl = "/api/login", onSuccess, onSignup }) {
  const [values, setValues] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (!values.username.trim()) found.username = "Username is required.";
    if (!values.password) found.password = "Password is required.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    setServerError("");
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // keeps the session cookie
        body: JSON.stringify({
          username: values.username.trim(),
          password: values.password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Invalid username or password.");

      // The server returns the role; use it to open the admin or customer screen.
      onSuccess?.(data);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const field = (name, label, type, autoComplete) => (
    <div className="lg-field">
      <label htmlFor={`lg-${name}`}>{label}</label>
      <input
        id={`lg-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={values[name]}
        onChange={handleChange}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `lg-${name}-error` : undefined}
      />
      {errors[name] && (
        <span id={`lg-${name}-error`} className="lg-error">
          {errors[name]}
        </span>
      )}
    </div>
  );

  return (
    <form className="lg-form" onSubmit={handleSubmit} noValidate>
      <h1>Log in</h1>
      {field("username", "Username", "text", "username")}
      {field("password", "Password", "password", "current-password")}
      <button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Log in"}
      </button>
      <button type="button" className="lg-secondary" onClick={onSignup}>
        Sign up
      </button>
      {serverError && (
        <p role="alert" className="lg-error">
          {serverError}
        </p>
      )}
    </form>
  );
}