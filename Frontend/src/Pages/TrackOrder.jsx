import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FaBox,
  FaCheckCircle,
  FaClipboardCheck,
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
  { key: "Order Placed", label: "Order Placed", icon: <FaClipboardCheck /> },
  { key: "Processing", label: "Processing", icon: <FaBox /> },
  { key: "Packed", label: "Packed", icon: <FaBox /> },
  { key: "Shipped", label: "Shipped", icon: <FaShippingFast /> },
  { key: "Out for Delivery", label: "Out for Delivery", icon: <FaTruck /> },
  { key: "Delivered", label: "Delivered", icon: <FaCheckCircle /> },
];

const TrackOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { serverUrl } = useContext(AuthContext);
  const { localOrders, currency } = useContext(ShopDataContext);

  const [remoteOrder, setRemoteOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lookupId, setLookupId] = useState("");

  const localMatch = localOrders.find((o) => o._id === id);

  useEffect(() => {
    let cancelled = false;
    const fetchOrder = async () => {
      if (localMatch) {
        setLoading(false);
        return;
      }
      if (!serverUrl) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${serverUrl}/api/order/track/${id}`, {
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
  }, [id, serverUrl, localMatch]);

  const order = localMatch || remoteOrder;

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
        <p>Loading live order tracking...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container py-5 text-center">
        <h3 className="fw-bold mb-2">Order Not Found</h3>
        <p style={{ opacity: 0.75 }}>
          We couldn&apos;t find an order with ID <strong>{id}</strong>.
        </p>
        <form onSubmit={handleLookup} className="d-flex justify-content-center gap-2 my-3">
          <input
            type="text"
            className="form-control"
            style={{ maxWidth: "280px" }}
            placeholder="Enter Order ID (e.g. ORD-...)"
            value={lookupId}
            onChange={(e) => setLookupId(e.target.value)}
          />
          <button type="submit" className="btn btn-dark">
            Track
          </button>
        </form>
        <Link to="/order" className="btn btn-outline-danger mt-2">
          Back to My Orders
        </Link>
      </div>
    );
  }

  const currentStepIdx = Math.max(
    0,
    STEPS.findIndex((s) => s.key.toLowerCase() === (order.status || "Order Placed").toLowerCase())
  );

  const addr = order.address || {};

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold m-0">Live Order Tracking</h2>
          <p className="m-0" style={{ opacity: 0.75, fontSize: "0.9rem" }}>
            Order ID: <strong>{order._id}</strong> &bull; Placed{" "}
            {new Date(order.date || order.createdAt || Date.now()).toLocaleString()}
          </p>
        </div>

        <form onSubmit={handleLookup} className="d-flex gap-2">
          <input
            type="text"
            className="form-control form-control-sm"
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
      <div
        className="p-4 rounded-4 mb-4"
        style={{
          border: "1px solid rgba(128,128,128,0.22)",
          background: "var(--card-bg-color)",
          color: "var(--text-color)",
        }}
      >
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
          <span className="fw-bold">Current Status:</span>
          <span className="badge bg-danger px-3 py-2" style={{ fontSize: "0.85rem" }}>
            {order.status || "Order Placed"}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "0.75rem",
          }}
        >
          {STEPS.map((step, index) => {
            const done = index <= currentStepIdx;
            const current = index === currentStepIdx;
            return (
              <div
                key={step.key}
                className="p-3 rounded-3 text-center"
                style={{
                  border: current
                    ? "2px solid #e63946"
                    : done
                      ? "1px solid rgba(22, 163, 74, 0.45)"
                      : "1px solid rgba(128,128,128,0.2)",
                  background: current
                    ? "rgba(230, 57, 70, 0.08)"
                    : done
                      ? "rgba(22, 163, 74, 0.08)"
                      : "transparent",
                  opacity: done ? 1 : 0.5,
                }}
              >
                <div
                  className="mx-auto mb-2 d-grid place-items-center rounded-circle"
                  style={{
                    width: "36px",
                    height: "36px",
                    display: "grid",
                    placeItems: "center",
                    background: done ? (current ? "#e63946" : "#16a34a") : "rgba(128,128,128,0.2)",
                    color: done ? "#fff" : "inherit",
                  }}
                >
                  {step.icon}
                </div>
                <div style={{ fontSize: "0.8rem", fontWeight: 700 }}>{step.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <div
            className="p-4 rounded-4 h-100"
            style={{
              border: "1px solid rgba(128,128,128,0.22)",
              background: "var(--card-bg-color)",
              color: "var(--text-color)",
            }}
          >
            <h4 className="fw-bold mb-3">Ordered Items ({order.items?.length || 0})</h4>
            <div className="d-flex flex-column gap-3">
              {(order.items || []).map((item, idx) => (
                <div
                  key={`${item._id}-${idx}`}
                  className="d-flex align-items-center gap-3 p-2 rounded-3"
                  style={{ border: "1px solid rgba(128,128,128,0.18)" }}
                >
                  <img
                    src={item.image?.[0]}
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
                    <small className="text-muted d-block">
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
          <div
            className="p-4 rounded-4 h-100"
            style={{
              border: "1px solid rgba(128,128,128,0.22)",
              background: "var(--card-bg-color)",
              color: "var(--text-color)",
            }}
          >
            <h4 className="fw-bold mb-3">Order &amp; Delivery Details</h4>
            <div className="d-grid gap-2 mb-3" style={{ fontSize: "0.9rem" }}>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Payment Method</span>
                <strong>{order.paymentMethod || "COD"}</strong>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Total Paid</span>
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
              <p className="mb-1 text-muted" style={{ fontSize: "0.86rem" }}>
                {addr.email}
              </p>
            )}
            {addr.phone && (
              <p className="mb-3 text-muted" style={{ fontSize: "0.86rem" }}>
                Phone: {addr.phone}
              </p>
            )}

            <h6 className="fw-bold d-flex align-items-center gap-2 mb-1">
              <FaMapMarkerAlt color="#e63946" /> Shipping Address
            </h6>
            <p className="text-muted mb-0" style={{ fontSize: "0.88rem" }}>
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
