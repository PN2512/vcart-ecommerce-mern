import React from "react";
import "./Background.css";

const Background = ({ heroData, heroCount }) => {
  return (
    <div className="background-wrapper">
      {heroData.map((item, index) => {
        const isActive = index === heroCount;
        return (
          <video
            key={index}
            className={`video-slide ${isActive ? "active" : ""}`}
            autoPlay={isActive}
            muted
            loop
            playsInline
            preload={isActive ? "auto" : "none"}
          >
            <source src={item.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        );
      })}

      {/* Dark Overlay */}
      <div className="overlay"></div>
    </div>
  );
};

export default Background;
