import React, { useContext } from "react";
import { ShopDataContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import "./Wishlist.css";

const Wishlist = () => {

  const { wishlist, currency, removeFromWishlist, addToCart } = useContext(ShopDataContext);
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <h2>Your Wishlist is Empty</h2>
        <button
          className="wishlist-continue-btn"
          onClick={() => navigate("/collection")}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (

    <div className="wishlist-container">

      <h1 className="wishlist-title">Your Wishlist</h1>

      {wishlist.map((item, index) => (

        <div key={index} className="wishlist-item">

          <img
            src={item.image[0]}
            alt={item.name}
            className="wishlist-image"
          />

          <div className="wishlist-info">

            <h3 className="wishlist-name">{item.name}</h3>

            <p className="wishlist-price">
              {currency}{item.price}
            </p>

            <div className="wishlist-actions">

              <button
                className="wishlist-cart-btn"
                onClick={() => addToCart(item, item.sizes?.[0])}
              >
                Add To Cart
              </button>

              <button
                className="wishlist-remove-btn"
                onClick={() => removeFromWishlist(item._id)}
              >
                Remove
              </button>

            </div>

          </div>

        </div>

      ))}

    </div>

  );
};

export default Wishlist;