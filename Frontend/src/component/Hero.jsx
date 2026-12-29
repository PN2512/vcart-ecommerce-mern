import React from "react";
import "./Hero.css";
import { useNavigate } from "react-router-dom";

const Hero = ({ heroData, heroCount, setHeroCount }) => {

  const navigate = useNavigate(); // ✅ move here

  return (
    <div className="hero-content">
      <h1 key={heroCount} className="hero-title">
        {heroData[heroCount].title}
      </h1>

      <p key={heroCount + "sub"} className="hero-subtitle">
        {heroData[heroCount].subtitle}
      </p>

      <button
        className="hero-btn"
        onClick={() => navigate("/collection")}
      >
        Shop Now
      </button>

      <div className="dots">
        {heroData.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === heroCount ? "active-dot" : ""}`}
            onClick={() => setHeroCount(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Hero;