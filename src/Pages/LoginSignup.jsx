import React, { useState } from "react";

const LoginSignup = () => {
  const [showLogin, setShowLogin] = useState(true);

  const toggleForms = () => {
    setShowLogin(!showLogin);
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        {/* Login Form */}
        {showLogin && (
          <form>
            <h2 style={styles.h2}>Login</h2>
            <div style={styles.formGroup}>
              <label htmlFor="loginEmail" style={styles.label}>
                Email
              </label>
              <input
                type="email"
                id="loginEmail"
                name="email"
                placeholder="Enter your email"
                required
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="loginPassword" style={styles.label}>
                Password
              </label>
              <input
                type="password"
                id="loginPassword"
                name="password"
                placeholder="Enter your password"
                required
                style={styles.input}
              />
            </div>
            <button type="submit" style={styles.button}>
              Login
            </button>
            <div style={styles.toggle}>
              Don't have an account?{" "}
              <a href="#!" style={styles.link} onClick={toggleForms}>
                Sign Up
              </a>
            </div>
          </form>
        )}

        {/* Sign Up Form */}
        {!showLogin && (
          <form>
            <h2 style={styles.h2}>Sign Up</h2>
            <div style={styles.formGroup}>
              <label htmlFor="fullName" style={styles.label}>
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter your name"
                required
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="signupEmail" style={styles.label}>
                Email
              </label>
              <input
                type="email"
                id="signupEmail"
                name="email"
                placeholder="Enter your email"
                required
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="signupPassword" style={styles.label}>
                Password
              </label>
              <input
                type="password"
                id="signupPassword"
                name="password"
                placeholder="Create a password"
                required
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="signupConfirm" style={styles.label}>
                Confirm Password
              </label>
              <input
                type="password"
                id="signupConfirm"
                name="confirmPassword"
                placeholder="Confirm your password"
                required
                style={styles.input}
              />
            </div>
            <button type="submit" style={styles.button}>
              Sign Up
            </button>
            <div style={styles.toggle}>
              Already have an account?{" "}
              <a href="#!" style={styles.link} onClick={toggleForms}>
                Login
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

// Inline Styles
const styles = {
  body: {
    margin: 0,
    fontFamily: "Arial, sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  background:" #f1f3f6",

},
  container: {
    background: "white",
    padding: "25px",
    borderRadius: "10px",
    width: "350px",
    boxShadow: "0px 5px 15px rgba(0,0,0,0.2)",
  },
  h2: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  formGroup: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    marginBottom: "5px",
    color: "#555",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#4facfe",
    color: "white",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
  },
  toggle: {
    textAlign: "center",
    marginTop: "10px",
    fontSize: "14px",
  },
  link: {
    color: "#4facfe",
    textDecoration: "none",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default LoginSignup;
