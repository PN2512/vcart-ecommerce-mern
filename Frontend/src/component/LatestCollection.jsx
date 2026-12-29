import React, { useContext } from "react";
import { ShopDataContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import ProductCard from "../component/ProductCard";
import "./LatestCollection.css";

const LatestCollection = () => {
  const { products, currency } = useContext(ShopDataContext);
  const navigate = useNavigate();

  return (
    <div className="latest-container">
      <h2 className="section-title">Latest Collection</h2>
      <div className="product-grid">
        {products.slice(0, 8).map((item) => (
          <div
            key={item._id}
            className="product-card"
            onClick={() => navigate(`/product/${item._id}`)}
          >
            <div className="product-img">
              <img src={item.image[0]} alt={item.name} />
            </div>
            <div className="product-info">
              <p className="product-category">{item.category}</p>
              <h3 className="product-name">
                {item.name.length > 40 ? item.name.slice(0, 40) + "..." : item.name}
              </h3>
              <p className="product-price">
                {currency}{item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestCollection;