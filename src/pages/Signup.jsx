import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./signup.css";

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",   // ✅ default role added
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.agree) {
      alert("You must agree to the Terms and Privacy Policy.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,     // ✅ send role to backend
        }),
      });

      if (response.ok) {
        alert("Account created successfully ✅");
        setForm({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          role: "student",
          agree: false,
        });
      } else {
        alert("Signup failed ❌ (Email might already exist)");
      }
    } catch (error) {
      console.error("Error signing up:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-header">
          <h1>
            <span className="logo-icon">☁️</span> Skyva
          </h1>
          <p>Create your account to get started</p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>
          
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          {/* ---------- ROLE SELECT ---------- */}
          <label>Select Role</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="role-select"
            required
          >
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="admin">Admin</option>
          </select>

          <div className="checkbox-group">
            <input
              type="checkbox"
              name="agree"
              checked={form.agree}
              onChange={handleChange}
            />
            <p>
              I agree to the{" "}
              <Link to="/terms">Terms of Service</Link> and{" "}
              <Link to="/privacy">Privacy Policy</Link>
            </p>
          </div>

          <button type="submit">Create Account</button>
        </form>

        <div className="signup-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
