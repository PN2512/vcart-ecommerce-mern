import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Order.css";
import { AuthContext } from "../context/authContext";
import { ShopDataContext } from "../context/ShopContext";

const Order = () => {
  const [remoteOrders, setRemoteOrders] = useState([]);
  const { serverUrl } = useContext(AuthContext);
  const { localOrders, currency } = useContext(ShopDataContext);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!serverUrl) return;
      try {
        const res = await axios.post(
          `${serverUrl}/api/order/userorder`,
          {},
          { withCredentials: true, timeout: 4000 }
        );
        if (!cancelled && res.data?.success && Array.isArray(res.data.orders)) {
          setRemoteOrders(res.data.orders);
        }
      } catch {
        // Use local orders when offline or unauthenticated
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [serverUrl]);

  const orders = [...localOrders, ...remoteOrders];

  return (
    <div className="orders-page container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">My Orders</h2>
        <button
          type="button"
          className="btn btn-dark btn-sm"
          onClick={() => navigate("/collection")}
        >
          Continue Shopping
        </button>
      </div>

      {orders.length === 0 && (
        <div className="text-center py-5">
          <p className="no-orders">You have no orders yet.</p>
        </div>
      )}

      {orders.map((order, index) => (
        <div key={order._id || index} className="order-card">
          <div className="order-header">
            <p>
              Order ID: <strong>{order._id}</strong>
            </p>
            <p>
              Status:{" "}
              <span className={`status ${order.status || "pending"}`}>
                {order.status || "Order Placed"}
              </span>
            </p>
          </div>

          <div className="order-items">
            {(order.items || []).map((item, i) => (
              <div key={i} className="order-item">
                <img src={item.image?.[0]} alt={item.name} />
                <div className="order-info">
                  <h4>{item.name}</h4>
                  {item.size && <p>Size: {item.size}</p>}
                  <p>Quantity: {item.quantity}</p>
                  <p>
                    Price: {currency}
                    {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="order-footer">
            <p>Payment: {order.paymentMethod || "COD"}</p>
            <p>Date: {new Date(order.date || order.createdAt || Date.now()).toLocaleDateString()}</p>
            <p>
              Total:{" "}
              <strong>
                {currency}
                {order.amount}
              </strong>
            </p>
            <button
              type="button"
              className="track-btn"
              onClick={() => navigate(`/track/${order._id}`)}
            >
              Track Order
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Order;
