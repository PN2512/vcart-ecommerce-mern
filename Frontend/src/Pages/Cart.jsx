import React, { useContext, useState } from "react";
import { ShopDataContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import { FaTag, FaTrash, FaTruck } from "react-icons/fa";
import "./Cart.css";

const Cart = () => {
  const {
    cart,
    currency,
    delivery_fee,
    freeShippingThreshold,
    cartSubtotal,
    discountAmount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useContext(ShopDataContext);

  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState("");

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-muted mb-4">
          Explore our latest jackets, shirts, and essentials to fill your bag.
        </p>
        <button
          type="button"
          className="btn btn-dark px-4 py-2"
          onClick={() => navigate("/collection")}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  const remainingForFreeShip = Math.max(0, freeShippingThreshold - cartSubtotal);
  const freeShipPercent = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (applyCoupon(couponInput)) {
      setCouponInput("");
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <h1 className="fw-bold m-0">Your Cart ({cart.length})</h1>
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={clearCart}
        >
          Clear Cart
        </button>
      </div>

      {/* Free Shipping Progress */}
      <div
        className="p-3 rounded-4 mb-4"
        style={{
          border: "1px solid rgba(128,128,128,0.22)",
          background: "rgba(128,128,128,0.04)",
        }}
      >
        <div className="d-flex align-items-center gap-2 mb-2" style={{ fontSize: "0.9rem" }}>
          <FaTruck color="#e63946" />
          {remainingForFreeShip === 0 ? (
            <strong>You unlocked FREE Express Shipping!</strong>
          ) : (
            <span>
              Add <strong>{currency}{remainingForFreeShip}</strong> more for{" "}
              <strong>FREE Express Shipping</strong>
            </span>
          )}
        </div>
        <div className="progress" style={{ height: "7px", borderRadius: "999px" }}>
          <div
            className="progress-bar bg-danger"
            role="progressbar"
            style={{ width: `${freeShipPercent}%` }}
            aria-valuenow={freeShipPercent}
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="d-flex flex-column gap-3">
            {cart.map((item) => (
              <div
                key={`${item._id}-${item.size}`}
                className="p-3 rounded-4 d-flex flex-wrap align-items-center gap-3"
                style={{
                  border: "1px solid rgba(128,128,128,0.2)",
                  background: "var(--card-bg-color)",
                }}
              >
                <img
                  src={item.image?.[0]}
                  alt={item.name}
                  style={{
                    width: "92px",
                    height: "110px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />

                <div className="flex-grow-1">
                  <h5 className="fw-bold mb-1">{item.name}</h5>
                  <p className="text-muted mb-1" style={{ fontSize: "0.86rem" }}>
                    {item.category} {item.size ? `• Size: ${item.size}` : ""}
                  </p>
                  <strong style={{ color: "#e63946", fontSize: "1.05rem" }}>
                    {currency}
                    {item.price}
                  </strong>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <div className="d-inline-flex align-items-center border rounded-3">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => updateQuantity(item._id, item.size, -1)}
                      disabled={item.quantity === 1}
                      style={{ color: "inherit", border: "none" }}
                    >
                      -
                    </button>
                    <span className="px-2 fw-bold">{item.quantity}</span>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => updateQuantity(item._id, item.size, 1)}
                      style={{ color: "inherit", border: "none" }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => removeFromCart(item._id, item.size)}
                    aria-label="Remove item"
                  >
                    <FaTrash size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div
            className="p-4 rounded-4"
            style={{
              border: "1px solid rgba(128,128,128,0.22)",
              background: "var(--card-bg-color)",
            }}
          >
            <h4 className="fw-bold mb-3">Order Summary</h4>

            <form onSubmit={handleCouponSubmit} className="d-flex gap-2 mb-3">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Promo code (e.g. VCART10)"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button type="submit" className="btn btn-dark btn-sm px-3">
                Apply
              </button>
            </form>

            {appliedCoupon && (
              <div className="d-flex justify-content-between align-items-center mb-3 p-2 rounded-3 bg-success bg-opacity-10 text-success" style={{ fontSize: "0.84rem" }}>
                <span className="d-inline-flex align-items-center gap-1 fw-bold">
                  <FaTag size={12} /> {appliedCoupon} applied
                </span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  style={{ border: "none", background: "transparent", color: "inherit", fontWeight: 700, cursor: "pointer" }}
                >
                  Remove
                </button>
              </div>
            )}

            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Subtotal</span>
              <strong>
                {currency}
                {cartSubtotal}
              </strong>
            </div>

            {discountAmount > 0 && (
              <div className="d-flex justify-content-between mb-2 text-success">
                <span>Promo Discount</span>
                <strong>
                  -{currency}
                  {discountAmount}
                </strong>
              </div>
            )}

            <div className="d-flex justify-content-between mb-3">
              <span className="text-muted">Shipping</span>
              <strong>{delivery_fee === 0 ? "FREE" : `${currency}${delivery_fee}`}</strong>
            </div>

            <hr />

            <div className="d-flex justify-content-between mb-4" style={{ fontSize: "1.15rem" }}>
              <strong>Total</strong>
              <strong style={{ color: "#e63946" }}>
                {currency}
                {cartTotal}
              </strong>
            </div>

            <button
              type="button"
              className="btn btn-danger w-100 py-2 fw-bold"
              style={{ borderRadius: "12px" }}
              onClick={() => navigate("/PlaceOrder")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
