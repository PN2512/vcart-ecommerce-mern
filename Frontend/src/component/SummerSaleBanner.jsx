import React from "react";
import "./SummerSaleBanner.css";
import {useNavigate} from "react-router-dom"

const SummerSaleBanner = () => {
  const navigate=useNavigate()
  return (
    <div className="sale-banner">

      {/* Left Text Section */}
      <div className="sale-content">
        <h1 className="sale-off">🔥 30% OFF</h1>
        <h2 className="sale-title">Summer Sale</h2>
        <p className="sale-text">
          Limited Time Offer – Refresh Your Wardrobe Now
        </p>

        <button className="sale-btn" onClick={()=>{
          window.scrollTo(0, 0);
          navigate("./collection")
        }}>
          Shop Now
        </button>
      </div>

      {/* Right Image Section */}
      <div className="sale-image-container">
        <img
          src="https://i.pinimg.com/736x/bb/05/61/bb056144e2402e8925d59f48773e0c2e.jpg"
          alt="Summer clothes"
          className="sale-image"
        />
      </div>

      {/* Decorative Shapes */}
      <div className="circle-yellow"></div>
      <div className="circle-green"></div>

    </div>
  );
};

export default SummerSaleBanner;