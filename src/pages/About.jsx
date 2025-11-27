import React from "react";
import "./About.css";
import { FaCloud, FaRoute, FaBolt, FaUser, FaShieldAlt, FaGlobe } from "react-icons/fa";

const About = () => {
  return (
    <div className="about">
      {/* Hero Section */}
      <div className="about-hero">
        <FaCloud className="hero-icon" />
        <h1 className="about-title">Skyva</h1>
        <p className="about-subtitle">
          Your intelligent weather companion that helps you plan better journeys
          with accurate forecasts and route-specific weather insights.
        </p>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="feature-card">
          <FaCloud className="feature-icon" />
          <h3>Accurate Forecasts</h3>
          <p>
            Get precise 5-day weather forecasts and hourly updates for any
            location worldwide with detailed conditions.
          </p>
        </div>
        <div className="feature-card">
          <FaRoute className="feature-icon" />
          <h3>Route Planning</h3>
          <p>
            Plan your trips with weather conditions along your entire route,
            helping you prepare for any weather changes.
          </p>
        </div>
        <div className="feature-card">
          <FaBolt className="feature-icon" />
          <h3>Real-time Updates</h3>
          <p>
            Stay informed with real-time weather alerts and notifications for
            severe weather conditions.
          </p>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <FaUser className="feature-icon" />
          <h3>User Accounts</h3>
          <p>
            Save your favorite locations, create custom routes, and access
            personalized weather insights.
          </p>
        </div>
        <div className="feature-card">
          <FaShieldAlt className="feature-icon" />
          <h3>Reliable Data</h3>
          <p>
            Powered by trusted weather data sources to ensure accuracy and
            reliability for all your planning needs.
          </p>
        </div>
        <div className="feature-card">
          <FaGlobe className="feature-icon" />
          <h3>Global Coverage</h3>
          <p>
            Access weather information for locations worldwide with support for
            multiple languages and units.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="mission">
        <h2>Our Mission</h2>
        <p>
          At <b>Skyva</b>, we believe that accurate weather information should
          be accessible, intuitive, and actionable. Our mission is to empower
          travelers, commuters, and weather enthusiasts with the tools they need
          to make informed decisions about their journeys, ensuring safety and
          comfort in any weather condition.
        </p>
      </div>
    </div>
  );
};

export default About;
