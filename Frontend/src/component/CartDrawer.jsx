import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaShoppingBag, FaTimes, FaTrash, FaTruck } from "react-icons/fa";
import { ShopDataContext } from "../context/ShopContext";

const CartDrawer = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    freeShippingThreshold,
    currency,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateQuantity,
    removeFromCart,
  } = useContext(ShopDataContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!cartDrawerOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setCartDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartDrawerOpen, setCartDrawerOpen]);

  if (!cartDrawerOpen) return null;

  const remaining = Math.max(0, freeShippingThreshold - cartSubtotal);
  const percent = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));

  return (
    <div
      className="vc-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart Drawer"
      onClick={() => setCartDrawerOpen(false)}
    >
      <aside className="vc-drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="vc-drawer-head">
          <h4 className="m-0 fw-bold d-flex align-items-center gap-2">
            <FaShoppingBag color="#e63946" /> Your Bag ({cartCount})
          </h4>
          <button
            type="button"
            className="vc-drawer-close"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close cart drawer"
          >
            <FaTimes size={16} />
          </button>
        </div>

        <div className="vc-drawer-ship">
          <div className="d-flex align-items-center gap-2 mb-1" style={{ fontSize: "0.82rem" }}>
            <FaTruck color="#e63946" />
            {remaining === 0 ? (
              <strong>FREE Express Shipping unlocked!</strong>
            ) : (
              <span>
                Add <strong>{currency}{remaining}</strong> for FREE Shipping
              </span>
            )}
          </div>
          <div className="progress" style={{ height: "6px", borderRadius: "999px" }}>
            <div className="progress-bar bg-danger" style={{ width: `${percent}%` }} />
          </div>
        </div>

        <div className="vc-drawer-body">
          {cart.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted mb-3">Your shopping bag is empty.</p>
              <button
                type="button"
                className="btn btn-dark btn-sm px-4"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate("/collection");
                }}
              >
                Explore Shop
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item._id}-${item.size}`} className="vc-drawer-item">
                <img src={item.image?.[0]} alt={item.name} />
                <div className="flex-grow-1 min-w-0">
                  <h6 className="fw-bold mb-0 text-truncate">{item.name}</h6>
                  <small className="text-muted d-block mb-1">
                    Size: {item.size} &bull; {currency}
                    {item.price}
                  </small>
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-inline-flex align-items-center border rounded-2">
                      <button
                        type="button"
                        className="btn btn-sm py-0 px-2"
                        disabled={item.quantity === 1}
                        onClick={() => updateQuantity(item._id, item.size, -1)}
                        style={{ color: "inherit", border: "none" }}
                      >
                        -
                      </button>
                      <span className="px-2 fw-bold" style={{ fontSize: "0.84rem" }}>
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm py-0 px-2"
                        onClick={() => updateQuantity(item._id, item.size, 1)}
                        style={{ color: "inherit", border: "none" }}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm text-danger p-1"
                      onClick={() => removeFromCart(item._id, item.size)}
                      aria-label="Remove item"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="vc-drawer-foot">
            <div className="d-flex justify-content-between mb-3">
              <span className="text-muted">Subtotal</span>
              <strong style={{ fontSize: "1.1rem", color: "#e63946" }}>
                {currency}
                {cartSubtotal}
              </strong>
            </div>
            <div className="d-grid gap-2">
              <button
                type="button"
                className="btn btn-danger fw-bold"
                style={{ borderRadius: "10px" }}
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate("/PlaceOrder");
                }}
              >
                Checkout Now
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary fw-semibold"
                style={{ borderRadius: "10px" }}
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate("/cart");
                }}
              >
                View Full Cart &amp; Promo Codes
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
