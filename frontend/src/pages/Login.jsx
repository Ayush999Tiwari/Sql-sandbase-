import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  },
  card: {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "20px",
    padding: "48px 40px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 25px 45px rgba(0, 0, 0, 0.3)",
  },
  header: {
    textAlign: "center",
    marginBottom: "32px",
  },
  icon: {
    width: "56px",
    height: "56px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
    fontSize: "24px",
  },
  title: {
    color: "#ffffff",
    fontSize: "26px",
    fontWeight: "700",
    margin: "0 0 6px",
    fontFamily: "sans-serif",
  },
  subtitle: {
    color: "rgba(255,255,255,0.45)",
    fontSize: "14px",
    margin: 0,
    fontFamily: "sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    background: "rgba(255, 255, 255, 0.07)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: "12px",
    color: "#ffffff",
    fontSize: "15px",
    outline: "none",
    transition: "border-color 0.2s, background 0.2s",
    boxSizing: "border-box",
    fontFamily: "sans-serif",
  },
  forgotPassword: {
    textAlign: "right",
    marginTop: "-8px",
  },
  forgotLink: {
    color: "#667eea",
    fontSize: "13px",
    textDecoration: "none",
    fontFamily: "sans-serif",
  },
  button: {
    marginTop: "8px",
    padding: "14px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "opacity 0.2s, transform 0.1s",
    fontFamily: "sans-serif",
    letterSpacing: "0.3px",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    margin: "4px 0",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    background: "rgba(255,255,255,0.1)",
  },
  dividerText: {
    color: "rgba(255,255,255,0.3)",
    fontSize: "12px",
    fontFamily: "sans-serif",
  },
  footer: {
    textAlign: "center",
    marginTop: "24px",
    color: "rgba(255,255,255,0.4)",
    fontSize: "14px",
    fontFamily: "sans-serif",
  },
  link: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "600",
    marginLeft: "4px",
  },
};

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [focused, setFocused] = useState("");
  const navigate = useNavigate();

     const handleSubmit = async (e) => {
       e.preventDefault();
     try {
    const res = await api.post("/auth/login", form);
    console.log("LOGIN RESPONSE:", res.data);
    localStorage.setItem("token", res.data.token);
    console.log("TOKEN SAVED:", localStorage.getItem("token"));
    navigate("/problems");
  } catch (err) {
    console.error("LOGIN ERROR:", err.response?.data || err.message);
  }
 };

  const inputStyle = (field) => ({
    ...styles.input,
    borderColor: focused === field ? "#667eea" : "rgba(255,255,255,0.12)",
    background:
      focused === field
        ? "rgba(102,126,234,0.08)"
        : "rgba(255,255,255,0.07)",
  });

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.icon}>🔐</div>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Sign in to continue your journey</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={inputStyle("email")}
            placeholder="Email Address"
            onFocus={() => setFocused("email")}
            onBlur={() => setFocused("")}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            style={inputStyle("password")}
            placeholder="Password"
            onFocus={() => setFocused("password")}
            onBlur={() => setFocused("")}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          {/* Forgot Password */}
          <div style={styles.forgotPassword}>
            <a href="/forgot-password" style={styles.forgotLink}>
              Forgot password?
            </a>
          </div>

          <button
            style={styles.button}
            onMouseEnter={(e) => (e.target.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.target.style.opacity = "1")}
            onMouseDown={(e) => (e.target.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
          >
            Sign In
          </button>

          {/* Divider */}
          <div style={styles.divider}>
            <div style={styles.dividerLine} />
            <span style={styles.dividerText}>OR</span>
            <div style={styles.dividerLine} />
          </div>
        </form>

        {/* Footer */}
        <div style={styles.footer}>
          Don't have an account?
          <a href="/register" style={styles.link}>Sign up</a>
        </div>

      </div>
    </div>
    
  );
  
}
