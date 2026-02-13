/**
 * Sign Up Page
 *
 * Allows new users to register with email and password.
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { MessageSquare, Mail, Lock, User } from "lucide-react";
import "./SignIn.css"; // Reusing SignIn styles for consistency

export default function SignUp() {
  const { signUpWithEmail, loading, error } = useAuth();
  const [localError, setLocalError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLocalError(null);

    if (formData.password !== formData.confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setLocalError("Password must be at least 6 characters.");
      return;
    }

    const userData = {
      name: `${formData.firstName} ${formData.lastName}`.trim(),
      given_name: formData.firstName,
      family_name: formData.lastName,
    };

    const result = await signUpWithEmail(formData.email, formData.password, userData);

    if (result.success) {
      setSuccess(true);
    } else {
      setLocalError(result.error || "Sign up failed. Please try again.");
    }
  };

  if (success) {
    return (
      <div className="signin-container">
        <div className="signin-left">
          <div className="brand-content">
            <div className="brand-logo">
              <div
                className="bg-white rounded-circle d-flex align-items-center justify-content-center mx-auto"
                style={{ width: "80px", height: "80px", color: "#4A90E2" }}
              >
                <MessageSquare size={40} />
              </div>
            </div>
            <h1 className="brand-title">testBerry</h1>
            <p className="brand-tagline">Evaluate your chatbots with precision.</p>
          </div>
        </div>

        <div className="signin-right">
          <div className="signin-card" style={{ textAlign: "center" }}>
            <div style={{ color: "#48bb78", marginBottom: "1.5rem" }}>
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M22 4L12 14.01l-3-3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem" }}>
              Check your email
            </h2>
            <p style={{ color: "#718096", marginBottom: "2rem", lineHeight: "1.6" }}>
              We've sent a confirmation link to <strong>{formData.email}</strong>.<br />
              Please click the link to verify your account and sign in.
            </p>
            <Link
              to="/signin"
              className="signin-button primary-button"
              style={{ textDecoration: "none", display: "inline-flex" }}
            >
              Return to Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="signin-container">
      {/* Left Side - Branding */}
      <div className="signin-left">
        <div className="brand-content">
          <div className="brand-logo">
            <div
              className="bg-white rounded-circle d-flex align-items-center justify-content-center mx-auto"
              style={{ width: "80px", height: "80px", color: "#4A90E2" }}
            >
              <MessageSquare size={40} />
            </div>
          </div>
          <h1 className="brand-title">testBerry</h1>
          <p className="brand-tagline">
            Join the future of AI testing.
            <br />
            Create your account today.
          </p>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="signin-right">
        <div className="signin-card">
          <div className="signin-header">
            <h2>Create Account</h2>
            <p>Sign up to get started with testBerry</p>
          </div>

          {(error || localError) && (
            <div className="signin-error">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z"
                  fill="currentColor"
                />
              </svg>
              <span>{error || localError}</span>
            </div>
          )}

          <form onSubmit={handleSignUp} className="auth-form">
            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="form-group" style={{ flex: 1 }}>
                <div className="input-wrapper">
                  <User size={20} className="input-icon" />
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <div className="input-wrapper">
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    style={{ paddingLeft: "1rem" }}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <Mail size={20} className="input-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <Lock size={20} className="input-icon" />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <Lock size={20} className="input-icon" />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="signin-button primary-button" disabled={loading}>
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account? <Link to="/signin">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
