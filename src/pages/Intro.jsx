import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCloud } from "react-icons/fa";
import "./Intro.css";

export default function Intro({ onFinish }) {
  const navigate = useNavigate();

  const handleStart = () => {
    if (onFinish) onFinish();
    navigate("/home");
  };

  return (
    <div className="intro-container">
      
      {/* Background Image */}
      <img src="/image.jpg" alt="Background" className="intro-image" />

      <div className="overlay"></div>

      <div className="content">
        <h1 className="logo">
          <FaCloud className="cloud-icon" /> Skyva
        </h1>
        <p className="tagline">
          Your personal weather companion — forecast made simple.
        </p>
        <button className="start-btn" onClick={handleStart}>
          Start
        </button>
      </div>
    </div>
  );
}
