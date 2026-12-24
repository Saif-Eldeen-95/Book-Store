import { isEmail, isPhone } from "../../utils/validation";

export function validateProfile(v) {
  const errors = {};
  if (!v.fname.trim()) errors.fname = "First name is required.";
  if (!v.lname.trim()) errors.lname = "Last name is required.";
  if (!isEmail(v.email)) errors.email = "Enter a valid email address.";
  if (!isPhone(v.phone)) errors.phone = "Enter a valid phone number (8-15 digits).";
  if (!v.address.trim()) errors.address = "Shipping address is required.";
  if (v.newPassword) {
    if (!v.currentPassword) errors.currentPassword = "Enter your current password.";
    if (v.newPassword.length < 8) errors.newPassword = "At least 8 characters.";
    if (v.confirmPassword !== v.newPassword) errors.confirmPassword = "Passwords do not match.";
  }
  return errors;
}
