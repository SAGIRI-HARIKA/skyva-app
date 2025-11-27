import React, { useState } from "react";
import { FaCloud, FaEnvelope, FaLock, FaUserShield } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import "./Login.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "student", // default role
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        const data = await response.json();

        // Save token + role
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        alert("Login successful ✅");

        // Redirect based on role
        if (data.role === "student") {
          window.location.href = "/student-dashboard";
        } else if (data.role === "faculty") {
          window.location.href = "/faculty-dashboard";
        } else if (data.role === "admin") {
          window.location.href = "/admin-dashboard";
        }
      } else {
        alert("Invalid email or password ❌");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <FaCloud className="cloud-icon" />
          <h2>Skyva</h2>
        </div>

        <p className="welcome-text">Welcome back! Please log in.</p>

        <form className="login-form" onSubmit={handleSubmit}>

          {/* Email */}
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </span>
          </div>

          {/* ROLE DROPDOWN */}
          <div className="input-group">
            <FaUserShield className="input-icon" />
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="role-select"
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <a href="/forgot-password" className="forgot-password">
            Forgot password?
          </a>

          <button type="submit" className="btn-login">
            Log In
          </button>
        </form>

        <p className="signup-text">
          Don’t have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </div>
  );
}
