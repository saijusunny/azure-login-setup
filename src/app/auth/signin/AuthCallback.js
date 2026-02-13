/**
 * Auth Callback Page
 *
 * Handles the redirect from Azure AD after authentication.
 */

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";

export default function AuthCallback() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const result = await authService.handleRedirectResponse();

        if (result && result.success) {
          // Successfully authenticated, redirect to dashboard
          navigate("/");
        } else if (result && !result.success) {
          // Authentication failed
          setError(result.error || "Authentication failed");
          setTimeout(() => navigate("/signin"), 3000);
        } else {
          // No redirect response (user navigated directly to this page)
          navigate("/signin");
        }
      } catch (err) {
        console.error("Callback handling failed:", err);
        setError(err.message || "Authentication failed");
        setTimeout(() => navigate("/signin"), 3000);
      }
    };

    handleCallback();
  }, [navigate]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {error ? (
          <>
            <div style={styles.errorIcon}>✕</div>
            <h2 style={styles.title}>Authentication Failed</h2>
            <p style={styles.message}>{error}</p>
            <p style={styles.redirect}>Redirecting to sign in...</p>
          </>
        ) : (
          <>
            <div style={styles.spinner}></div>
            <h2 style={styles.title}>Completing Sign In</h2>
            <p style={styles.message}>Please wait while we complete your authentication...</p>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "1rem",
  },
  card: {
    background: "white",
    borderRadius: "16px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
    padding: "3rem 2.5rem",
    maxWidth: "440px",
    width: "100%",
    textAlign: "center",
  },
  spinner: {
    width: "60px",
    height: "60px",
    border: "4px solid #e2e8f0",
    borderTop: "4px solid #2563eb",
    borderRadius: "50%",
    margin: "0 auto 1.5rem",
    animation: "spin 0.8s linear infinite",
  },
  errorIcon: {
    width: "60px",
    height: "60px",
    margin: "0 auto 1.5rem",
    background: "#fee",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "2rem",
    color: "#c53030",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 0.75rem 0",
  },
  message: {
    fontSize: "1rem",
    color: "#718096",
    margin: "0",
  },
  redirect: {
    fontSize: "0.875rem",
    color: "#a0aec0",
    marginTop: "1rem",
  },
};
