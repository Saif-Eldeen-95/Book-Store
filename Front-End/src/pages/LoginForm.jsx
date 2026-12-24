import { useState } from "react";
import { login } from "../api/auth";
import Field from "../components/common/Field";
import "../styles/LoginForm.css";

export default function LoginForm({ onSuccess, onSignup }) {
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
      onSuccess?.(await login(values.username.trim(), values.password));
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const bind = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange });

  return (
    <form className="lg-form" onSubmit={handleSubmit} noValidate>
      <h1>Log in</h1>
      <Field label="Username" autoComplete="username" {...bind("username")} />
      <Field label="Password" type="password" autoComplete="current-password" {...bind("password")} />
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