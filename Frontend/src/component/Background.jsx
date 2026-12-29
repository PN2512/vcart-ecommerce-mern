import React from "react";
import "./Background.css";
import { ThemeContext } from "../context/themeContext";

const Background = ({ heroData, heroCount }) => {
  return (
    <div className="background-wrapper">
      {heroData.map((item, index) => (
        <video
          key={index}
          className={`video-slide ${
            index === heroCount ? "active" : ""
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={item.video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ))}

      {/* Dark Overlay */}
      <div className="overlay"></div>
    </div>
  );
};

export default Background;