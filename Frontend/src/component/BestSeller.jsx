import React, { useContext } from "react";
import { ShopDataContext } from "../context/ShopContext";
import { ThemeContext } from "../context/themeContext"; // added
import { Link } from "react-router-dom";
import "./BestSeller.css";

const BestSeller = () => {
  const { products, currency } = useContext(ShopDataContext);
  const { bgColor } = useContext(ThemeContext); // get current theme

  // Function to calculate contrast color
  const getContrastColor = (color) => {
    if (!color) return "#000";
    let r = 0, g = 0, b = 0;
    if (color.startsWith("#") && color.length === 7) {
      r = parseInt(color.slice(1, 3), 16);
      g = parseInt(color.slice(3, 5), 16);
      b = parseInt(color.slice(5, 7), 16);
    } else if (color.startsWith("rgb")) {
      const vals = color.match(/\d+/g);
      if (vals) [r, g, b] = vals.map(Number);
    }
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 125 ? "#000000" : "#ffffff";
  };

  const textColor = getContrastColor(bgColor);

  // Filter bestseller products
  const bestSellerProducts = products.filter(
    (item) => item.bestseller === true
  );

  return (
    <div className="container bestSellerPage">

      <h2 className="bestSellerTitle" style={{ color: textColor }}>
        🔥 Best Sellers
      </h2>

      <div className="row">
        {bestSellerProducts.map((item) => (
          <div key={item._id} className="col-lg-3 col-md-4 col-6 mb-4">
            <div
              className="bestSellerCard"
              style={{
                backgroundColor: bgColor === "#0f2027" ? "#1a1a1a" : "#fff",
                transition: "background-color 0.3s ease"
              }}
            >
              <Link to={`/product/${item._id}`}>
                <img
                  src={item.image[0]}   // ⭐ your fixed image
                  alt={item.name}
                  className="bestSellerImg"
                />
              </Link>

              <div className="bestSellerInfo" style={{ color: textColor }}>
                <h6 className="productName" style={{ color: textColor }}>
                  {item.name}
                </h6>
                <p className="productPrice" style={{ color: textColor }}>
                  {currency}{item.price}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default BestSeller;