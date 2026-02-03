import axios from "axios";
import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    axios.post("http://localhost:8080/api/auth/login", {
      email,
      password
    }).then(res => {
      onLogin(res.data);
    }).catch(() => {
      alert("Invalid credentials");
    });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>LMS Portal</h1>
        <p style={styles.subtitle}>Sign in to manage students & courses</p>

        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          placeholder="admin@gmail.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          style={styles.input}
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={login}>
          Login
        </button>

        <p style={styles.footerText}>
          © 2026 Learning Management System
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f7fb"   // light neutral background
  },
  card: {
    width: "360px",
    padding: "35px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column"
  },
  title: {
    textAlign: "center",
    marginBottom: "5px",
    fontSize: "28px",
    fontWeight: "700",
    color: "#1f2937"
  },
  subtitle: {
    textAlign: "center",
    marginBottom: "25px",
    fontSize: "14px",
    color: "#6b7280"
  },
  label: {
    marginBottom: "6px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#374151"
  },
  input: {
    padding: "12px",
    fontSize: "14px",
    marginBottom: "18px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    outline: "none"
  },
  button: {
    padding: "14px",
    fontSize: "16px",
    backgroundColor: "#2563eb",  // soft professional blue
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    marginTop: "5px"
  },
  footerText: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "12px",
    color: "#9ca3af"
  }
};

export default Login;
