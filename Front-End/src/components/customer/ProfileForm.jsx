import { useState } from "react";
import { updateProfile } from "../../api/auth";
import { useForm } from "../../utils/useForm";
import { cleanPhone } from "../../utils/validation";
import Field from "../common/Field";
import Message from "../common/Message";
import { validateProfile } from "./profileRules";
import "../../styles/ProfileForm.css";

const noPasswords = { currentPassword: "", newPassword: "", confirmPassword: "" };

export default function ProfileForm({ user, onUserChange }) {
  const { values, setValues, bind, check } = useForm({
    fname: user.fname,
    lname: user.lname,
    email: user.email,
    phone: user.phone,
    address: user.address,
    ...noPasswords,
  });
  const [message, setMessage] = useState({ type: "info", text: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage({ type: "info", text: "" });
    if (!check(validateProfile)) return;
    try {
      const updated = await updateProfile(user.id, {
        fname: values.fname.trim(),
        lname: values.lname.trim(),
        email: values.email.trim().toLowerCase(),
        phone: cleanPhone(values.phone),
        address: values.address.trim(),
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      onUserChange(updated);
      setValues((prev) => ({ ...prev, ...noPasswords }));
      setMessage({ type: "success", text: "Your profile was updated." });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
  }

  return (
    <form className="profile-form" onSubmit={handleSubmit} noValidate>
      <Field label="First name" maxLength={50} {...bind("fname")} />
      <Field label="Last name" maxLength={50} {...bind("lname")} />
      <Field label="Email" type="email" maxLength={100} {...bind("email")} />
      <Field label="Phone number" type="tel" maxLength={20} {...bind("phone")} />
      <Field label="Shipping address" as="textarea" rows={3} maxLength={255} {...bind("address")} />
      <h2>Change password (optional)</h2>
      <Field label="Current password" type="password" autoComplete="current-password" {...bind("currentPassword")} />
      <Field label="New password" type="password" autoComplete="new-password" {...bind("newPassword")} />
      <Field label="Confirm new password" type="password" autoComplete="new-password" {...bind("confirmPassword")} />
      <Message type={message.type}>{message.text}</Message>
      <button type="submit" className="btn">Save changes</button>
    </form>
  );
}
