import React, { useState } from "react";

export default function SignupForm() {
  // State for inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // State for validation errors
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  // Validation Handlers
  const validateEmail = (value) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return "Email is required";
    if (!emailPattern.test(value)) return "Enter a valid email address";
    return "";
  };

  const validatePassword = (value) => {
    if (!value) return "Password is required";
    if (value.length < 8) return "Password must be at least 8 characters";
    return "";
  };

  const validateConfirmPassword = (value) => {
    if (!value) return "Confirm password is required";
    if (value !== password) return "Passwords do not match";
    return "";
  };

  // Input Change Handlers
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(validateEmail(value));
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordError(validatePassword(value));
  };

  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);
    setConfirmPasswordError(validateConfirmPassword(value));
  };

  // Form Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    // Revalidate before submit
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    const confirmErr = validateConfirmPassword(confirmPassword);

    setEmailError(emailErr);
    setPasswordError(passErr);
    setConfirmPasswordError(confirmErr);

    if (!emailErr && !passErr && !confirmErr) {
      alert("Form submitted successfully");
    } else {
      alert("Can't submit the form");
    }
  };

  return (
    <form className="signup-form" onSubmit={handleSubmit}>
      <h2>Sign Up</h2>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={handleEmailChange}
          className={`input ${emailError ? "invalid" : email ? "valid" : ""}`}
          placeholder="Enter your email"
        />
        {emailError && <p className="error">{emailError}</p>}
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={handlePasswordChange}
          className={`input ${
            passwordError ? "invalid" : password ? "valid" : ""
          }`}
          placeholder="Enter password"
        />
        {passwordError && <p className="error">{passwordError}</p>}
      </div>

      <div className="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
          className={`input ${
            confirmPasswordError ? "invalid" : confirmPassword ? "valid" : ""
          }`}
          placeholder="Re-enter password"
        />
        {confirmPasswordError && (
          <p className="error">{confirmPasswordError}</p>
        )}
      </div>

      <button type="submit" className="submit-btn">
        Sign Up
      </button>
    </form>
  );
}
