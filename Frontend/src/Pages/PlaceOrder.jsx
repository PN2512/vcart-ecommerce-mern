import React, { useContext, useEffect, useMemo, useState } from "react";
import { ShopDataContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";
import "./PlaceOrder.css";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import {
  FaBolt,
  FaCheck,
  FaCheckCircle,
  FaCreditCard,
  FaLock,
  FaMapMarkerAlt,
  FaMobileAlt,
  FaMoneyBillWave,
  FaShieldAlt,
  FaTag,
  FaTimes,
  FaTruck,
  FaUndo,
  FaUniversity,
} from "react-icons/fa";

const SAVED_ADDRESS_KEY = "vcart_saved_delivery_address";

const formatEta = (daysAhead) => {
  const target = new Date();
  target.setDate(target.getDate() + daysAhead);
  return target.toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

const PlaceOrder = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    cartSubtotal,
    discountAmount,
    delivery_fee,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    currency,
    clearCart,
    addLocalOrder,
  } = useContext(ShopDataContext);
  const { serverUrl } = useContext(AuthContext);

  const [method, setMethod] = useState("cod");
  const [deliverySpeed, setDeliverySpeed] = useState("standard"); // standard | express
  const [couponInput, setCouponInput] = useState("");
  const [saveAddress, setSaveAddress] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fake Payment Gateway Modal state
  const [showFakePay, setShowFakePay] = useState(false);
  const [payTab, setPayTab] = useState("upi");
  const [upiId, setUpiId] = useState("pravin@okaxis");
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvv, setCardCvv] = useState("123");
  const [bankName, setBankName] = useState("HDFC Bank");
  const [payStage, setPayStage] = useState("ready"); // ready | processing | success
  const [txnId, setTxnId] = useState("");

  const [address, setAddress] = useState(() => {
    try {
      const saved = localStorage.getItem(SAVED_ADDRESS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore invalid storage
    }
    return {
      firstName: "",
      lastName: "",
      email: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
      country: "India",
      phone: "",
    };
  });

  const expressFee = deliverySpeed === "express" ? 99 : 0;
  const finalTotal = cartTotal + expressFee;

  const etaLabel = useMemo(
    () => (deliverySpeed === "express" ? `${formatEta(1)} – ${formatEta(2)}` : `${formatEta(3)} – ${formatEta(5)}`),
    [deliverySpeed]
  );

  useEffect(() => {
    if (saveAddress) {
      try {
        localStorage.setItem(SAVED_ADDRESS_KEY, JSON.stringify(address));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [address, saveAddress]);

  const handleChange = (e) => {
    setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const fillDemoAddress = () => {
    setAddress({
      firstName: "Pravin",
      lastName: "Nagre",
      email: "pravin.demo@vcart.in",
      street: "42 FC Road, Shivajinagar",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411004",
      country: "India",
      phone: "9876543210",
    });
    toast.info("Demo delivery address filled");
  };

  const handleCouponApply = (codeToApply) => {
    const code = (codeToApply ?? couponInput).trim();
    if (!code) return;
    applyCoupon(code);
    setCouponInput("");
  };

  const finalizeOrder = async (paymentLabel) => {
    setSubmitting(true);
    const shippingLabel = deliverySpeed === "express" ? "Express (1-2 days)" : "Standard (3-5 days)";
    try {
      if (serverUrl) {
        const res = await axios.post(
          `${serverUrl}/api/order/placeOrder`,
          {
            items: cartItems,
            amount: finalTotal,
            address: { ...address, deliverySpeed: shippingLabel },
            paymentMethod: paymentLabel,
          },
          { withCredentials: true, timeout: 4000 }
        );
        if (res.data?.success) {
          toast.success("Order placed successfully!");
          clearCart();
          navigate("/order");
          return;
        }
      }
      throw new Error("Offline mode");
    } catch {
      addLocalOrder({
        items: cartItems,
        amount: finalTotal,
        address: { ...address, deliverySpeed: shippingLabel },
        paymentMethod: paymentLabel,
        date: Date.now(),
      });
      toast.success("Order placed successfully!");
      clearCart();
      navigate("/order");
    } finally {
      setSubmitting(false);
    }
  };

  const placeOrder = async (e) => {
    e?.preventDefault();
    if (cartItems.length === 0) {
      toast.warning("Your cart is empty");
      navigate("/collection");
      return;
    }

    for (const key in address) {
      if (!String(address[key] || "").trim()) {
        toast.error("Please fill all delivery fields");
        return;
      }
    }

    if (method === "cod") {
      await finalizeOrder("COD");
      return;
    }

    setPayStage("ready");
    setTxnId("");
    setShowFakePay(true);
  };

  const handleFakePaySubmit = (e) => {
    e.preventDefault();
    setPayStage("processing");
    const generatedTxn = `TXN${Date.now().toString().slice(-8)}`;
    setTxnId(generatedTxn);

    setTimeout(() => {
      setPayStage("success");
      const label =
        payTab === "upi"
          ? `Demo UPI (${generatedTxn})`
          : payTab === "card"
            ? `Demo Card (${generatedTxn})`
            : `Demo NetBanking - ${bankName} (${generatedTxn})`;

      setTimeout(async () => {
        setShowFakePay(false);
        await finalizeOrder(label);
      }, 900);
    }, 1100);
  };

  return (
    <div className="vc-checkout-page container py-4">
      {/* Header + 3-step Checkout Progress */}
      <div className="vc-checkout-top mb-4">
        <div>
          <span className="vc-checkout-kicker">
            <FaLock size={11} /> Secure Checkout
          </span>
          <h2 className="fw-bold m-0 mt-1">Checkout &amp; Delivery</h2>
        </div>

        <ol className="vc-checkout-steps" aria-label="Checkout progress">
          <li className="is-done" onClick={() => navigate("/cart")} role="button" tabIndex={0}>
            <span className="vc-step-dot">
              <FaCheck size={10} />
            </span>
            <span>Cart</span>
          </li>
          <li className="is-active">
            <span className="vc-step-dot">2</span>
            <span>Delivery &amp; Pay</span>
          </li>
          <li>
            <span className="vc-step-dot">3</span>
            <span>Confirmed</span>
          </li>
        </ol>
      </div>

      <form onSubmit={placeOrder} className="row g-4 align-items-start">
        {/* Left Column: Delivery Address + Delivery Speed */}
        <div className="col-12 col-lg-7 d-flex flex-column gap-4">
          <section className="vc-checkout-card">
            <div className="vc-card-head">
              <div className="d-flex align-items-center gap-2">
                <span className="vc-card-icon">
                  <FaMapMarkerAlt />
                </span>
                <div>
                  <h4 className="fw-bold m-0">Delivery Information</h4>
                  <small className="vc-muted">Where should we ship your order?</small>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary vc-demo-fill-btn"
                onClick={fillDemoAddress}
              >
                Auto-fill Demo
              </button>
            </div>

            <div className="row g-3 mt-1">
              <div className="col-sm-6">
                <label className="vc-field-label" htmlFor="co-firstName">
                  First Name *
                </label>
                <input
                  id="co-firstName"
                  className="form-control vc-input"
                  name="firstName"
                  placeholder="Pravin"
                  value={address.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <label className="vc-field-label" htmlFor="co-lastName">
                  Last Name *
                </label>
                <input
                  id="co-lastName"
                  className="form-control vc-input"
                  name="lastName"
                  placeholder="Nagre"
                  value={address.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <label className="vc-field-label" htmlFor="co-email">
                  Email Address *
                </label>
                <input
                  id="co-email"
                  className="form-control vc-input"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={address.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <label className="vc-field-label" htmlFor="co-phone">
                  Phone Number *
                </label>
                <input
                  id="co-phone"
                  className="form-control vc-input"
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  value={address.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <label className="vc-field-label" htmlFor="co-street">
                  Street Address / Apartment *
                </label>
                <input
                  id="co-street"
                  className="form-control vc-input"
                  name="street"
                  placeholder="House no., street, landmark"
                  value={address.street}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <label className="vc-field-label" htmlFor="co-city">
                  City *
                </label>
                <input
                  id="co-city"
                  className="form-control vc-input"
                  name="city"
                  placeholder="Pune"
                  value={address.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <label className="vc-field-label" htmlFor="co-state">
                  State *
                </label>
                <input
                  id="co-state"
                  className="form-control vc-input"
                  name="state"
                  placeholder="Maharashtra"
                  value={address.state}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <label className="vc-field-label" htmlFor="co-pincode">
                  PIN / ZIP Code *
                </label>
                <input
                  id="co-pincode"
                  className="form-control vc-input"
                  name="pincode"
                  placeholder="411004"
                  value={address.pincode}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <label className="vc-field-label" htmlFor="co-country">
                  Country *
                </label>
                <input
                  id="co-country"
                  className="form-control vc-input"
                  name="country"
                  placeholder="India"
                  value={address.country}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label className="vc-save-addr mt-3">
              <input
                type="checkbox"
                checked={saveAddress}
                onChange={(e) => setSaveAddress(e.target.checked)}
              />
              <span>Save this delivery address on this device for faster checkout</span>
            </label>
          </section>

          {/* Delivery Speed Selector */}
          <section className="vc-checkout-card">
            <div className="vc-card-head mb-3">
              <div className="d-flex align-items-center gap-2">
                <span className="vc-card-icon">
                  <FaTruck />
                </span>
                <div>
                  <h4 className="fw-bold m-0">Delivery Speed</h4>
                  <small className="vc-muted">Estimated arrival: {etaLabel}</small>
                </div>
              </div>
            </div>

            <div className="vc-speed-grid">
              <label className={`vc-option-card ${deliverySpeed === "standard" ? "is-selected" : ""}`}>
                <input
                  type="radio"
                  name="deliverySpeed"
                  checked={deliverySpeed === "standard"}
                  onChange={() => setDeliverySpeed("standard")}
                />
                <div className="vc-option-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>Standard Delivery</strong>
                    <span className="vc-option-price">
                      {delivery_fee === 0 ? "FREE" : `${currency}${delivery_fee}`}
                    </span>
                  </div>
                  <small className="vc-muted">Arrives in 3–5 business days ({formatEta(3)} – {formatEta(5)})</small>
                </div>
              </label>

              <label className={`vc-option-card ${deliverySpeed === "express" ? "is-selected" : ""}`}>
                <input
                  type="radio"
                  name="deliverySpeed"
                  checked={deliverySpeed === "express"}
                  onChange={() => setDeliverySpeed("express")}
                />
                <div className="vc-option-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="d-flex align-items-center gap-1 fw-bold">
                      <FaBolt color="#f59e0b" /> Express Priority
                    </span>
                    <span className="vc-option-price">+{currency}99</span>
                  </div>
                  <small className="vc-muted">Guaranteed 1–2 day dispatch ({formatEta(1)} – {formatEta(2)})</small>
                </div>
              </label>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary + Promo + Payment */}
        <div className="col-12 col-lg-5">
          <aside className="vc-checkout-card vc-summary-sticky">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="fw-bold m-0">Order Summary</h4>
              <span className="vc-item-count-pill">{cartItems.length} items</span>
            </div>

            {/* Live Cart Item Previews */}
            {cartItems.length > 0 ? (
              <div className="vc-summary-items mb-3">
                {cartItems.map((item) => (
                  <div key={`${item._id}-${item.size}`} className="vc-summary-item">
                    <div className="vc-summary-thumb">
                      <img
                        src={Array.isArray(item.image) ? item.image[0] : item.image}
                        alt={item.name}
                      />
                      <span className="vc-qty-pill">{item.quantity}</span>
                    </div>
                    <div className="flex-grow-1 min-w-0">
                      <div className="fw-semibold text-truncate" style={{ fontSize: "0.9rem" }}>
                        {item.name}
                      </div>
                      <small className="vc-muted">Size: {item.size}</small>
                    </div>
                    <strong style={{ fontSize: "0.92rem" }}>
                      {currency}
                      {item.price * item.quantity}
                    </strong>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 rounded-3 mb-3 text-center vc-empty-box">
                <p className="m-0 mb-2 vc-muted">Your bag is currently empty.</p>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => navigate("/collection")}
                >
                  Browse Collection
                </button>
              </div>
            )}

            {/* Inline Promo Code */}
            <div className="vc-promo-box mb-3">
              <div className="d-flex gap-2">
                <div className="input-group input-group-sm">
                  <span className="input-group-text">
                    <FaTag size={12} />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Promo code (e.g. VCART10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-dark px-3"
                  onClick={() => handleCouponApply()}
                >
                  Apply
                </button>
              </div>
              <div className="d-flex flex-wrap gap-1 mt-2 align-items-center">
                <small className="vc-muted me-1">Try:</small>
                {["VCART10", "SAVE200", "FREESHIP"].map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`vc-promo-chip ${appliedCoupon === code ? "is-applied" : ""}`}
                    onClick={() =>
                      appliedCoupon === code ? removeCoupon() : handleCouponApply(code)
                    }
                  >
                    {code}
                    {appliedCoupon === code ? " ✕" : ""}
                  </button>
                ))}
              </div>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span className="vc-muted">Subtotal</span>
              <strong>
                {currency}
                {cartSubtotal}
              </strong>
            </div>
            {discountAmount > 0 && (
              <div className="d-flex justify-content-between mb-2 text-success">
                <span>Promo ({appliedCoupon})</span>
                <strong>
                  -{currency}
                  {discountAmount}
                </strong>
              </div>
            )}
            <div className="d-flex justify-content-between mb-2">
              <span className="vc-muted">Standard Shipping</span>
              <strong>{delivery_fee === 0 ? "FREE" : `${currency}${delivery_fee}`}</strong>
            </div>
            {expressFee > 0 && (
              <div className="d-flex justify-content-between mb-2">
                <span className="vc-muted">Express Priority Upgrade</span>
                <strong>
                  +{currency}
                  {expressFee}
                </strong>
              </div>
            )}

            <hr className="my-3" />
            <div className="d-flex justify-content-between align-items-baseline mb-4">
              <div>
                <strong style={{ fontSize: "1.1rem" }}>Total Payable</strong>
                <div className="vc-muted" style={{ fontSize: "0.75rem" }}>
                  Includes all taxes &amp; duties
                </div>
              </div>
              <strong style={{ fontSize: "1.35rem", color: "#e63946" }}>
                {currency}
                {finalTotal}
              </strong>
            </div>

            <h5 className="fw-bold mb-2">Payment Method</h5>
            <div className="d-flex flex-column gap-2 mb-4">
              <label className={`vc-option-card ${method === "cod" ? "is-selected" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={method === "cod"}
                  onChange={() => setMethod("cod")}
                />
                <div className="vc-option-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="d-flex align-items-center gap-2 fw-semibold">
                      <FaMoneyBillWave color="#16a34a" /> Cash on Delivery
                    </span>
                    <span className="badge text-bg-secondary">Pay at Door</span>
                  </div>
                  <small className="vc-muted">Pay via cash or UPI when your order arrives</small>
                </div>
              </label>

              <label className={`vc-option-card ${method === "fakepay" ? "is-selected" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={method === "fakepay"}
                  onChange={() => setMethod("fakepay")}
                />
                <div className="vc-option-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="d-flex align-items-center gap-2 fw-semibold">
                      <FaCreditCard color="#e63946" /> Instant Demo Pay
                    </span>
                    <span className="badge bg-success">UPI / Card</span>
                  </div>
                  <small className="vc-muted">Simulated UPI, Credit/Debit Card &amp; NetBanking</small>
                </div>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting || cartItems.length === 0}
              className="btn btn-danger w-100 py-3 fw-bold vc-place-btn"
            >
              {submitting
                ? "Placing Order..."
                : method === "fakepay"
                  ? `Proceed to Pay ${currency}${finalTotal}`
                  : `Place Order • ${currency}${finalTotal}`}
            </button>

            <div className="vc-trust-row mt-3">
              <span>
                <FaShieldAlt /> SSL Secured
              </span>
              <span>
                <FaUndo /> 7-Day Returns
              </span>
              <span>
                <FaTruck /> Live Tracking
              </span>
            </div>
          </aside>
        </div>
      </form>

      {/* Fake / Demo Payment Gateway Modal */}
      {showFakePay && (
        <div
          className="vc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Demo Payment Gateway"
          onClick={() => payStage === "ready" && setShowFakePay(false)}
        >
          <div
            className="vc-modal-card"
            style={{ width: "min(460px, 100%)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="d-flex align-items-center gap-2">
                <FaLock color="#16a34a" />
                <div>
                  <h5 className="m-0 fw-bold">VCart Demo Pay</h5>
                  <small className="vc-muted">Simulated Payment Gateway (No real charge)</small>
                </div>
              </div>
              {payStage === "ready" && (
                <button
                  type="button"
                  className="vc-modal-close"
                  style={{ position: "static" }}
                  onClick={() => setShowFakePay(false)}
                  aria-label="Close payment modal"
                >
                  <FaTimes size={14} />
                </button>
              )}
            </div>

            {payStage === "ready" && (
              <form onSubmit={handleFakePaySubmit}>
                <div className="p-3 rounded-3 mb-3 d-flex justify-content-between align-items-center vc-pay-amount-box">
                  <span className="fw-semibold">Payable Amount</span>
                  <strong style={{ fontSize: "1.25rem", color: "#e63946" }}>
                    {currency}
                    {finalTotal}
                  </strong>
                </div>

                <div className="d-flex gap-2 mb-3">
                  <button
                    type="button"
                    className={`btn btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1 ${
                      payTab === "upi" ? "btn-dark" : "btn-outline-secondary"
                    }`}
                    onClick={() => setPayTab("upi")}
                  >
                    <FaMobileAlt /> UPI
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1 ${
                      payTab === "card" ? "btn-dark" : "btn-outline-secondary"
                    }`}
                    onClick={() => setPayTab("card")}
                  >
                    <FaCreditCard /> Card
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1 ${
                      payTab === "bank" ? "btn-dark" : "btn-outline-secondary"
                    }`}
                    onClick={() => setPayTab("bank")}
                  >
                    <FaUniversity /> Bank
                  </button>
                </div>

                {payTab === "upi" && (
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: "0.85rem" }}>
                      Enter Demo UPI ID
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      required
                    />
                  </div>
                )}

                {payTab === "card" && (
                  <div className="row g-2 mb-3">
                    <div className="col-12">
                      <label className="form-label fw-semibold" style={{ fontSize: "0.85rem" }}>
                        Test Card Number
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <input
                        type="password"
                        className="form-control"
                        placeholder="CVV"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}

                {payTab === "bank" && (
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: "0.85rem" }}>
                      Select Demo Bank
                    </label>
                    <select
                      className="form-select"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                    >
                      <option value="HDFC Bank">HDFC Bank</option>
                      <option value="ICICI Bank">ICICI Bank</option>
                      <option value="State Bank of India">State Bank of India</option>
                      <option value="Axis Bank">Axis Bank</option>
                    </select>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-success w-100 py-2 fw-bold"
                  style={{ borderRadius: "10px" }}
                >
                  Pay {currency}
                  {finalTotal} Now (Demo)
                </button>
              </form>
            )}

            {payStage === "processing" && (
              <div className="text-center py-4">
                <div className="spinner-border text-success mb-3" role="status" />
                <h5 className="fw-bold mb-1">Verifying Demo Payment...</h5>
                <p className="vc-muted m-0">Please wait a moment</p>
              </div>
            )}

            {payStage === "success" && (
              <div className="text-center py-4">
                <FaCheckCircle size={46} color="#16a34a" className="mb-3" />
                <h5 className="fw-bold text-success mb-1">Payment Successful!</h5>
                <p className="vc-muted m-0">Transaction ID: {txnId}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaceOrder;
