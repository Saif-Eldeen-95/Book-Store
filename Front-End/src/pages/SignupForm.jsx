import { useState } from "react";
import "../styles/SignupForm.css";

const INITIAL_VALUES = {
  role: "customer",
  username: "",
  password: "",
  confirmPassword: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  shippingAddress: "",
};

function validate(v) {
  const errors = {};

  if (!["customer", "admin"].includes(v.role)) errors.role = "Choose a role.";
  if (!/^\w{3,30}$/.test(v.username.trim()))
    errors.username = "3-30 characters: letters, numbers or _.";
  if (v.password.length < 8)
    errors.password = "At least 8 characters.";
  if (v.confirmPassword !== v.password)
    errors.confirmPassword = "Passwords do not match.";
  if (!v.firstName.trim()) errors.firstName = "First name is required.";
  if (!v.lastName.trim()) errors.lastName = "Last name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!/^\+?\d{8,15}$/.test(v.phone.replace(/[\s-]/g, "")))
    errors.phone = "Enter a valid phone number (8-15 digits).";
  if (v.role === "customer" && !v.shippingAddress.trim())
    errors.shippingAddress = "Shipping address is required for customers.";

  return errors;
}

function Field({ label, name, error, as: Tag = "input", ...props }) {
  return (
    <div className="su-field">
      <label htmlFor={name}>{label}</label>
      <Tag
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...props}
      />
      {error && (
        <span id={`${name}-error`} className="su-error">
          {error}
        </span>
      )}
    </div>
  );
}

export default function SignupForm({ apiUrl = "/api/signup", onSuccess, onBack }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const isCustomer = values.role === "customer";

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const payload = {
      role: values.role,
      username: values.username.trim(),
      password: values.password, // hash it on the server, never store plain text
      first_name: values.firstName.trim(),
      last_name: values.lastName.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.replace(/[\s-]/g, ""),
      shipping_address: values.shippingAddress.trim() || null,
    };

    setStatus({ type: "loading", message: "" });
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Sign up failed.");

      setStatus({ type: "success", message: "Account created successfully." });
      setValues(INITIAL_VALUES);
      onSuccess?.(data);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
  });

  return (
    <form className="su-form" onSubmit={handleSubmit} noValidate>
      <h1>Create an account</h1>

      <fieldset className="su-roles">
        <legend>Role</legend>
        {["customer", "admin"].map((role) => (
          <label key={role}>
            <input
              type="radio"
              name="role"
              value={role}
              checked={values.role === role}
              onChange={handleChange}
            />
            {role === "admin" ? "Admin" : "Customer"}
          </label>
        ))}
        {errors.role && <span className="su-error">{errors.role}</span>}
      </fieldset>

      <div className="su-row">
        <Field label="First name" autoComplete="given-name" maxLength={50} {...bind("firstName")} />
        <Field label="Last name" autoComplete="family-name" maxLength={50} {...bind("lastName")} />
      </div>
      <Field label="Username" autoComplete="username" maxLength={30} {...bind("username")} />
      <Field label="Email" type="email" autoComplete="email" maxLength={100} {...bind("email")} />
      <Field label="Phone number" type="tel" autoComplete="tel" maxLength={20} {...bind("phone")} />
      <div className="su-row">
        <Field label="Password" type="password" autoComplete="new-password" {...bind("password")} />
        <Field label="Confirm password" type="password" autoComplete="new-password" {...bind("confirmPassword")} />
      </div>
      <Field
        label={isCustomer ? "Shipping address" : "Shipping address (optional)"}
        as="textarea"
        rows={3}
        autoComplete="street-address"
        maxLength={255}
        {...bind("shippingAddress")}
      />

      <button type="submit" disabled={status.type === "loading"}>
        {status.type === "loading" ? "Creating account..." : "Sign up"}
      </button>

      <button type="button" className="su-secondary" onClick={onBack}>
        Back to login
      </button>

      {status.message && (
        <p role="status" className={`su-status su-${status.type}`}>
          {status.message}
        </p>
      )}
    </form>
  );
}
