import React from "react";
import { Link } from "react-router-dom";
import "./Card.css";

const Card = ({ product }) => {

  if (!product?._id) return null;

  return (
    <Link to={`/product/${product._id}`} className="product-card">

      <div className="product-img">
        <img
          src={product?.image?.[0]}
          alt={product?.name}
        />
      </div>

      <div className="product-info">
        <h4>{product?.name}</h4>
        <p className="price">₹{product?.price}</p>
      </div>

    </Link>
  );
};

export default Card;