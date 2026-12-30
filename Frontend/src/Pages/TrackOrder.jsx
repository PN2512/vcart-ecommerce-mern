import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FaBox,
  FaCheckCircle,
  FaClipboardCheck,
  FaForward,
  FaMapMarkerAlt,
  FaSearch,
  FaShippingFast,
  FaTruck,
  FaUser,
} from "react-icons/fa";
import { AuthContext } from "../context/authContext";
import { ShopDataContext } from "../context/ShopContext";
import "./TrackOrder.css";

const STEPS = [
  { key: "Order Placed", label: "Order Placed", hub: "Order confirmed at VCart Store", icon: <FaClipboardCheck /> },
  { key: "Processing", label: "Processing", hub: "Quality check & invoice ready", icon: <FaBox /> },
  { key: "Packed", label: "Packed", hub: "Sealed at Mumbai Fulfillment Hub", icon: <FaBox /> },
  { key: "Shipped", label: "Shipped", hub: "In transit via VCart Express", icon: <FaShippingFast /> },
  { key: "Out for Delivery", label: "Out for Delivery", hub: "Courier partner near your area", icon: <FaTruck /> },
  { key: "Delivered", label: "Delivered", hub: "Handed over to recipient", icon: <FaCheckCircle /> },
];

const TrackOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { serverUrl } = useContext(AuthContext);
  const { localOrders, updateLocalOrderStatus, currency } = useContext(ShopDataContext);

  const [remoteOrder, setRemoteOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lookupId, setLookupId] = useState("");
  const [autoSimulate, setAutoSimulate] = useState(false);

  const decodedId = decodeURIComponent(id || "");
  const localMatch = localOrders.find((o) => o._id === decodedId);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setRemoteOrder(null);

    const fetchOrder = async () => {
      if (localMatch) {
        if (!cancelled) setLoading(false);
        return;
      }
      if (!serverUrl || !decodedId) {
        if (!cancelled) setLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${serverUrl}/api/order/track/${encodeURIComponent(decodedId)}`, {
          withCredentials: true,
          timeout: 4000,
        });
        if (!cancelled && res.data?.success) {
          setRemoteOrder(res.data.order);
        }
      } catch {
        // handled by not-found state if neither local nor remote matches
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchOrder();
    const interval = setInterval(fetchOrder, 8000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [decodedId, serverUrl, localMatch]);

  const order = localMatch || remoteOrder;

  const currentStepIdx = order
    ? Math.max(
        0,
        STEPS.findIndex((s) => s.key.toLowerCase() === (order.status || "Order Placed").toLowerCase())
      )
    : 0;

  // Optional auto-progression for local/demo orders
  useEffect(() => {
    if (!autoSimulate || !localMatch) return;
    if (currentStepIdx >= STEPS.length - 1) {
      setAutoSimulate(false);
      return;
    }
    const timer = setTimeout(() => {
      updateLocalOrderStatus(localMatch._id, STEPS[currentStepIdx + 1].key);
    }, 3000);
    return () => clearTimeout(timer);
  }, [autoSimulate, localMatch, currentStepIdx, updateLocalOrderStatus]);

  const handleAdvanceStep = () => {
    if (!localMatch || currentStepIdx >= STEPS.length - 1) return;
    updateLocalOrderStatus(localMatch._id, STEPS[currentStepIdx + 1].key);
  };

  const handleLookup = (e) => {
    e.preventDefault();
    if (lookupId.trim()) {
      navigate(`/track/${encodeURIComponent(lookupId.trim())}`);
      setLookupId("");
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-danger mb-2" role="status" />
        <p className="vc-track-muted">Loading live order tracking...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="vc-track-page container py-5 text-center">
        <div className="vc-track-card mx-auto" style={{ maxWidth: "560px" }}>
          <h3 className="fw-bold mb-2">Order Not Found</h3>
          <p className="vc-track-muted mb-3">
            We couldn&apos;t find an order with ID <strong>{decodedId}</strong>.
          </p>
          <form onSubmit={handleLookup} className="d-flex justify-content-center gap-2 my-3">
            <input
              type="text"
              className="form-control vc-track-input"
              style={{ maxWidth: "280px" }}
              placeholder="Enter Order ID (e.g. ORD-...)"
              value={lookupId}
              onChange={(e) => setLookupId(e.target.value)}
            />
            <button type="submit" className="btn btn-dark">
              Track
            </button>
          </form>

          {localOrders.length > 0 && (
            <div className="mt-3 text-start">
              <small className="vc-track-muted d-block mb-2">Your recent orders on this device:</small>
              <div className="d-flex flex-wrap gap-2">
                {localOrders.slice(0, 4).map((lo) => (
                  <button
                    key={lo._id}
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => navigate(`/track/${encodeURIComponent(lo._id)}`)}
                  >
                    {lo._id}
                  </button>
                ))}
              </div>
            </div>
          )}

          <Link to="/order" className="btn btn-outline-secondary mt-4">
            Back to My Orders
          </Link>
        </div>
      </div>
    );
  }

  const addr = order.address || {};

  return (
    <div className="vc-track-page container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <span className="vc-live-dot" />
            <small className="fw-bold text-success" style={{ letterSpacing: "0.06em" }}>
              LIVE TRACKING ACTIVE
            </small>
          </div>
          <h2 className="fw-bold m-0">Live Order Tracking</h2>
          <p className="m-0 vc-track-muted" style={{ fontSize: "0.9rem" }}>
            Order ID: <strong>{order._id}</strong> &bull; Placed{" "}
            {new Date(order.date || order.createdAt || Date.now()).toLocaleString()}
          </p>
        </div>

        <form onSubmit={handleLookup} className="d-flex gap-2">
          <input
            type="text"
            className="form-control form-control-sm vc-track-input"
            placeholder="Track another Order ID..."
            value={lookupId}
            onChange={(e) => setLookupId(e.target.value)}
          />
          <button type="submit" className="btn btn-dark btn-sm d-inline-flex align-items-center gap-1">
            <FaSearch size={12} /> Track
          </button>
        </form>
      </div>

      {/* 6-Stage Tracking Stepper */}
      <div className="vc-track-card mb-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
          <div>
            <span className="fw-bold me-2">Current Status:</span>
            <span className="badge bg-danger px-3 py-2" style={{ fontSize: "0.85rem" }}>
              {order.status || "Order Placed"}
            </span>
          </div>

          {localMatch && currentStepIdx < STEPS.length - 1 && (
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                onClick={handleAdvanceStep}
              >
                <FaForward size={11} /> Next Stage
              </button>
              <button
                type="button"
                className={`btn btn-sm ${autoSimulate ? "btn-success" : "btn-outline-secondary"}`}
                onClick={() => setAutoSimulate((prev) => !prev)}
              >
                {autoSimulate ? "Auto-Tracking On..." : "Simulate Live Updates"}
              </button>
            </div>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "0.75rem",
          }}
        >
          {STEPS.map((step, index) => {
            const done = index <= currentStepIdx;
            const current = index === currentStepIdx;
            return (
              <div
                key={step.key}
                className={`vc-track-step ${current ? "is-current" : done ? "is-done" : ""}`}
                style={{ opacity: done ? 1 : 0.55 }}
              >
                <div
                  className="mx-auto mb-2 rounded-circle"
                  style={{
                    width: "36px",
                    height: "36px",
                    display: "grid",
                    placeItems: "center",
                    background: done ? (current ? "#e63946" : "#16a34a") : "rgba(128,128,128,0.22)",
                    color: done ? "#fff" : "inherit",
                  }}
                >
                  {step.icon}
                </div>
                <div style={{ fontSize: "0.82rem", fontWeight: 700 }}>{step.label}</div>
                <div className="vc-track-muted mt-1" style={{ fontSize: "0.72rem" }}>
                  {step.hub}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <div className="vc-track-card h-100">
            <h4 className="fw-bold mb-3">Ordered Items ({order.items?.length || 0})</h4>
            <div className="d-flex flex-column gap-3">
              {(order.items || []).map((item, idx) => (
                <div key={`${item._id}-${idx}`} className="vc-track-item">
                  <img
                    src={Array.isArray(item.image) ? item.image[0] : item.image}
                    alt={item.name}
                    style={{
                      width: "70px",
                      height: "84px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                  <div className="flex-grow-1">
                    <h6 className="fw-bold mb-1">{item.name}</h6>
                    <small className="vc-track-muted d-block">
                      Size: {item.size || "M"} &bull; Qty: {item.quantity}
                    </small>
                  </div>
                  <strong style={{ color: "#e63946" }}>
                    {currency}
                    {item.price * item.quantity}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div className="vc-track-card h-100">
            <h4 className="fw-bold mb-3">Order &amp; Delivery Details</h4>
            <div className="d-grid gap-2 mb-3" style={{ fontSize: "0.9rem" }}>
              <div className="d-flex justify-content-between">
                <span className="vc-track-muted">Payment Method</span>
                <strong>{order.paymentMethod || "COD"}</strong>
              </div>
              {addr.deliverySpeed && (
                <div className="d-flex justify-content-between">
                  <span className="vc-track-muted">Delivery Speed</span>
                  <strong>{addr.deliverySpeed}</strong>
                </div>
              )}
              <div className="d-flex justify-content-between">
                <span className="vc-track-muted">Total Paid</span>
                <strong style={{ color: "#e63946" }}>
                  {currency}
                  {order.amount}
                </strong>
              </div>
            </div>

            <hr />

            <h6 className="fw-bold d-flex align-items-center gap-2 mb-2">
              <FaUser color="#e63946" /> Customer Details
            </h6>
            <p className="mb-1" style={{ fontSize: "0.9rem" }}>
              <strong>
                {addr.firstName || "Guest"} {addr.lastName || "Customer"}
              </strong>
            </p>
            {addr.email && (
              <p className="mb-1 vc-track-muted" style={{ fontSize: "0.86rem" }}>
                {addr.email}
              </p>
            )}
            {addr.phone && (
              <p className="mb-3 vc-track-muted" style={{ fontSize: "0.86rem" }}>
                Phone: {addr.phone}
              </p>
            )}

            <h6 className="fw-bold d-flex align-items-center gap-2 mb-1">
              <FaMapMarkerAlt color="#e63946" /> Shipping Address
            </h6>
            <p className="vc-track-muted mb-0" style={{ fontSize: "0.88rem" }}>
              {[addr.street, addr.city, addr.state, addr.pincode, addr.country]
                .filter(Boolean)
                .join(", ") || "Standard Delivery Address"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
