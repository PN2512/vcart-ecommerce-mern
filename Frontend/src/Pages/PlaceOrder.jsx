import React, { useContext, useState } from "react";
import { ShopDataContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";
import "./PlaceOrder.css";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaCreditCard, FaLock, FaMobileAlt, FaTimes, FaUniversity } from "react-icons/fa";

const PlaceOrder = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    cartSubtotal,
    discountAmount,
    delivery_fee,
    cartTotal,
    appliedCoupon,
    currency,
    clearCart,
    addLocalOrder,
  } = useContext(ShopDataContext);
  const { serverUrl } = useContext(AuthContext);

  const [method, setMethod] = useState("cod");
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

  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    phone: "",
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const finalizeOrder = async (paymentLabel) => {
    setSubmitting(true);
    try {
      if (serverUrl) {
        const res = await axios.post(
          `${serverUrl}/api/order/placeOrder`,
          {
            items: cartItems,
            amount: cartTotal,
            address,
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
        amount: cartTotal,
        address,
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
      if (!address[key].trim()) {
        toast.error("Please fill all delivery fields");
        return;
      }
    }

    if (method === "cod") {
      await finalizeOrder("COD");
      return;
    }

    // Open Fake / Demo Payment Gateway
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
    <div className="container py-4">
      <h2 className="fw-bold mb-4">Checkout &amp; Delivery</h2>
      <form onSubmit={placeOrder} className="row g-4">
        <div className="col-12 col-lg-7">
          <div
            className="p-4 rounded-4"
            style={{
              border: "1px solid rgba(128,128,128,0.22)",
              background: "var(--card-bg-color)",
              color: "var(--text-color)",
            }}
          >
            <h4 className="fw-bold mb-3">Delivery Information</h4>
            <div className="row g-3">
              <div className="col-sm-6">
                <input
                  className="form-control"
                  name="firstName"
                  placeholder="First Name *"
                  value={address.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <input
                  className="form-control"
                  name="lastName"
                  placeholder="Last Name *"
                  value={address.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <input
                  className="form-control"
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  value={address.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <input
                  className="form-control"
                  name="street"
                  placeholder="Street Address / Apartment *"
                  value={address.street}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <input
                  className="form-control"
                  name="city"
                  placeholder="City *"
                  value={address.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <input
                  className="form-control"
                  name="state"
                  placeholder="State *"
                  value={address.state}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <input
                  className="form-control"
                  name="pincode"
                  placeholder="PIN / ZIP Code *"
                  value={address.pincode}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <input
                  className="form-control"
                  name="country"
                  placeholder="Country *"
                  value={address.country}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <input
                  className="form-control"
                  type="tel"
                  name="phone"
                  placeholder="Phone Number *"
                  value={address.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div
            className="p-4 rounded-4"
            style={{
              border: "1px solid rgba(128,128,128,0.22)",
              background: "var(--card-bg-color)",
              color: "var(--text-color)",
            }}
          >
            <h4 className="fw-bold mb-3">Order Summary</h4>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Items ({cartItems.length})</span>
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

            <h5 className="fw-bold mb-2">Payment Method</h5>
            <div className="d-flex flex-column gap-2 mb-4">
              <label
                className="p-2 px-3 rounded-3 d-flex align-items-center gap-2"
                style={{
                  border: method === "cod" ? "2px solid #e63946" : "1px solid rgba(128,128,128,0.3)",
                  cursor: "pointer",
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={method === "cod"}
                  onChange={() => setMethod("cod")}
                />
                <span>Cash on Delivery (COD)</span>
              </label>

              <label
                className="p-2 px-3 rounded-3 d-flex align-items-center justify-content-between gap-2"
                style={{
                  border:
                    method === "fakepay" ? "2px solid #e63946" : "1px solid rgba(128,128,128,0.3)",
                  cursor: "pointer",
                }}
              >
                <span className="d-flex align-items-center gap-2">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={method === "fakepay"}
                    onChange={() => setMethod("fakepay")}
                  />
                  <span>Demo / Fake Pay (UPI, Card, NetBanking)</span>
                </span>
                <span className="badge bg-success">Instant</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-danger w-100 py-2 fw-bold"
              style={{ borderRadius: "12px" }}
            >
              {submitting
                ? "Placing Order..."
                : method === "fakepay"
                  ? `Proceed to Demo Payment (${currency}${cartTotal})`
                  : `Place Order (${currency}${cartTotal})`}
            </button>
          </div>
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
                  <small className="text-muted">Simulated Payment Gateway (No real charge)</small>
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
                <div className="p-3 rounded-3 mb-3 d-flex justify-content-between align-items-center bg-light">
                  <span className="fw-semibold">Payable Amount</span>
                  <strong style={{ fontSize: "1.25rem", color: "#e63946" }}>
                    {currency}
                    {cartTotal}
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
                  {cartTotal} Now (Demo)
                </button>
              </form>
            )}

            {payStage === "processing" && (
              <div className="text-center py-4">
                <div className="spinner-border text-success mb-3" role="status" />
                <h5 className="fw-bold mb-1">Verifying Demo Payment...</h5>
                <p className="text-muted m-0">Please wait a moment</p>
              </div>
            )}

            {payStage === "success" && (
              <div className="text-center py-4">
                <FaCheckCircle size={46} color="#16a34a" className="mb-3" />
                <h5 className="fw-bold text-success mb-1">Payment Successful!</h5>
                <p className="text-muted m-0">Transaction ID: {txnId}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaceOrder;
