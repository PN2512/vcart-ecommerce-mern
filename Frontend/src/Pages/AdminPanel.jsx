import React, { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaBoxOpen,
  FaCheckCircle,
  FaEye,
  FaMoneyBillWave,
  FaShippingFast,
  FaSyncAlt,
  FaUsers,
} from "react-icons/fa";
import { ShopDataContext } from "../context/ShopContext";
import { AuthContext } from "../context/authContext";
import { UserDataContext } from "../context/userContext";
import { toast } from "react-toastify";

const ORDER_STATUSES = [
  "Order Placed",
  "Processing",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const AdminPanel = () => {
  const { localOrders, updateLocalOrderStatus, currency } = useContext(ShopDataContext);
  const { serverUrl } = useContext(AuthContext);
  const { userdata } = useContext(UserDataContext);
  const navigate = useNavigate();

  const [remoteOrders, setRemoteOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("orders"); // orders | users
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBackendOrders = async () => {
    if (!serverUrl) return;
    setRefreshing(true);
    try {
      const res = await axios.post(
        `${serverUrl}/api/order/list`,
        {},
        { withCredentials: true, timeout: 4000 }
      );
      if (res.data?.success && Array.isArray(res.data.orders)) {
        setRemoteOrders(res.data.orders);
      }
    } catch {
      // keep local orders when backend is offline or admin auth isn't active
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBackendOrders();
    const timer = setInterval(fetchBackendOrders, 10000);
    return () => clearInterval(timer);
  }, [serverUrl]);

  const allOrders = useMemo(() => {
    const map = new Map();
    [...localOrders, ...remoteOrders].forEach((o) => {
      if (o?._id) map.set(o._id, o);
    });
    return [...map.values()].sort(
      (a, b) =>
        new Date(b.date || b.createdAt || 0).getTime() -
        new Date(a.date || a.createdAt || 0).getTime()
    );
  }, [localOrders, remoteOrders]);

  const filteredOrders = useMemo(() => {
    return allOrders.filter((order) => {
      const matchesStatus =
        statusFilter === "All" ||
        (order.status || "Order Placed").toLowerCase() === statusFilter.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesStatus;
      const addr = order.address || {};
      const fullName = `${addr.firstName || ""} ${addr.lastName || ""}`.toLowerCase();
      return (
        matchesStatus &&
        (order._id?.toLowerCase().includes(q) ||
          fullName.includes(q) ||
          addr.email?.toLowerCase().includes(q) ||
          addr.city?.toLowerCase().includes(q))
      );
    });
  }, [allOrders, statusFilter, searchQuery]);

  const usersList = useMemo(() => {
    const usersMap = new Map();
    if (userdata?.email) {
      usersMap.set(userdata.email, {
        name: userdata.name || "Registered User",
        email: userdata.email,
        phone: userdata.phone || "—",
        location: "Active Account",
        ordersCount: 0,
        totalSpent: 0,
      });
    }

    allOrders.forEach((order) => {
      const addr = order.address || {};
      const key = addr.email || addr.phone || order._id;
      const existing = usersMap.get(key) || {
        name: `${addr.firstName || "Guest"} ${addr.lastName || "Customer"}`.trim(),
        email: addr.email || "—",
        phone: addr.phone || "—",
        location: [addr.city, addr.state, addr.country].filter(Boolean).join(", ") || "—",
        ordersCount: 0,
        totalSpent: 0,
      };
      existing.ordersCount += 1;
      existing.totalSpent += Number(order.amount || 0);
      usersMap.set(key, existing);
    });

    return [...usersMap.values()];
  }, [allOrders, userdata]);

  const totalRevenue = allOrders.reduce((sum, o) => sum + Number(o.amount || 0), 0);
  const deliveredCount = allOrders.filter(
    (o) => (o.status || "").toLowerCase() === "delivered"
  ).length;

  const handleStatusChange = async (order, nextStatus) => {
    const isLocal = localOrders.some((lo) => lo._id === order._id);
    if (isLocal) {
      updateLocalOrderStatus(order._id, nextStatus);
      if (selectedOrder?._id === order._id) {
        setSelectedOrder({ ...order, status: nextStatus });
      }
      return;
    }

    try {
      const res = await axios.post(
        `${serverUrl}/api/order/status`,
        { orderId: order._id, status: nextStatus },
        { withCredentials: true }
      );
      if (res.data?.success) {
        toast.success(`Order ${order._id} updated to ${nextStatus}`);
        fetchBackendOrders();
      }
    } catch {
      toast.error("Could not update backend order status");
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <span
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#e63946",
            }}
          >
            Live Store Management
          </span>
          <h2 className="fw-bold m-0">Admin Dashboard</h2>
        </div>

        <button
          type="button"
          className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-2"
          onClick={fetchBackendOrders}
          disabled={refreshing}
        >
          <FaSyncAlt className={refreshing ? "fa-spin" : ""} /> Refresh Live Data
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <div
            className="p-3 rounded-4"
            style={{ border: "1px solid rgba(128,128,128,0.22)", background: "var(--card-bg-color)", color: "var(--text-color)" }}
          >
            <div className="d-flex align-items-center gap-2 text-muted mb-1" style={{ fontSize: "0.82rem" }}>
              <FaBoxOpen color="#e63946" /> Total Orders
            </div>
            <h3 className="fw-bold m-0">{allOrders.length}</h3>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div
            className="p-3 rounded-4"
            style={{ border: "1px solid rgba(128,128,128,0.22)", background: "var(--card-bg-color)", color: "var(--text-color)" }}
          >
            <div className="d-flex align-items-center gap-2 text-muted mb-1" style={{ fontSize: "0.82rem" }}>
              <FaMoneyBillWave color="#16a34a" /> Total Revenue
            </div>
            <h3 className="fw-bold m-0">
              {currency}
              {totalRevenue}
            </h3>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div
            className="p-3 rounded-4"
            style={{ border: "1px solid rgba(128,128,128,0.22)", background: "var(--card-bg-color)", color: "var(--text-color)" }}
          >
            <div className="d-flex align-items-center gap-2 text-muted mb-1" style={{ fontSize: "0.82rem" }}>
              <FaCheckCircle color="#0284c7" /> Delivered
            </div>
            <h3 className="fw-bold m-0">{deliveredCount}</h3>
          </div>
        </div>
        <div className="col-6 col-lg-3">
          <div
            className="p-3 rounded-4"
            style={{ border: "1px solid rgba(128,128,128,0.22)", background: "var(--card-bg-color)", color: "var(--text-color)" }}
          >
            <div className="d-flex align-items-center gap-2 text-muted mb-1" style={{ fontSize: "0.82rem" }}>
              <FaUsers color="#9333ea" /> Customers
            </div>
            <h3 className="fw-bold m-0">{usersList.length}</h3>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <div className="d-flex gap-2">
          <button
            type="button"
            className={`btn btn-sm px-3 fw-semibold ${activeTab === "orders" ? "btn-dark" : "btn-outline-secondary"}`}
            onClick={() => setActiveTab("orders")}
          >
            Live Order History ({allOrders.length})
          </button>
          <button
            type="button"
            className={`btn btn-sm px-3 fw-semibold ${activeTab === "users" ? "btn-dark" : "btn-outline-secondary"}`}
            onClick={() => setActiveTab("users")}
          >
            User &amp; Customer Details ({usersList.length})
          </button>
        </div>

        {activeTab === "orders" && (
          <div className="d-flex flex-wrap gap-2">
            <input
              type="search"
              className="form-control form-control-sm"
              style={{ width: "220px" }}
              placeholder="Search Order ID, name, city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="form-select form-select-sm"
              style={{ width: "170px" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Orders Table */}
      {activeTab === "orders" && (
        <div
          className="p-3 rounded-4 table-responsive"
          style={{
            border: "1px solid rgba(128,128,128,0.22)",
            background: "var(--card-bg-color)",
            color: "var(--text-color)",
          }}
        >
          {filteredOrders.length === 0 ? (
            <div className="text-center py-5 text-muted">
              No orders found. Place an order on checkout to see it live here!
            </div>
          ) : (
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Live Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const addr = order.address || {};
                  return (
                    <tr key={order._id}>
                      <td>
                        <strong>{order._id}</strong>
                        <div className="text-muted" style={{ fontSize: "0.76rem" }}>
                          {new Date(order.date || order.createdAt || Date.now()).toLocaleDateString()}
                        </div>
                      </td>
                      <td>
                        <strong>
                          {addr.firstName || "Guest"} {addr.lastName || "Customer"}
                        </strong>
                        <div className="text-muted" style={{ fontSize: "0.78rem" }}>
                          {addr.city || "—"}, {addr.phone || "—"}
                        </div>
                      </td>
                      <td>{order.items?.length || 0} item(s)</td>
                      <td>
                        <strong style={{ color: "#e63946" }}>
                          {currency}
                          {order.amount}
                        </strong>
                      </td>
                      <td>
                        <span style={{ fontSize: "0.82rem" }}>{order.paymentMethod || "COD"}</span>
                      </td>
                      <td>
                        <select
                          className="form-select form-select-sm"
                          value={order.status || "Order Placed"}
                          onChange={(e) => handleStatusChange(order, e.target.value)}
                          style={{ minWidth: "150px" }}
                        >
                          {ORDER_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-dark d-inline-flex align-items-center gap-1"
                            onClick={() => setSelectedOrder(order)}
                          >
                            <FaEye size={12} /> Details
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                            onClick={() => navigate(`/track/${order._id}`)}
                          >
                            <FaShippingFast size={12} /> Track
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Users / Customers Table */}
      {activeTab === "users" && (
        <div
          className="p-3 rounded-4 table-responsive"
          style={{
            border: "1px solid rgba(128,128,128,0.22)",
            background: "var(--card-bg-color)",
            color: "var(--text-color)",
          }}
        >
          {usersList.length === 0 ? (
            <div className="text-center py-5 text-muted">
              No customer records yet.
            </div>
          ) : (
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Location</th>
                  <th>Orders</th>
                  <th>Total Spent</th>
                </tr>
              </thead>
              <tbody>
                {usersList.map((u, idx) => (
                  <tr key={`${u.email}-${idx}`}>
                    <td>
                      <strong>{u.name}</strong>
                    </td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td>{u.location}</td>
                    <td>{u.ordersCount}</td>
                    <td>
                      <strong style={{ color: "#e63946" }}>
                        {currency}
                        {u.totalSpent}
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div
          className="vc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Order Details"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="vc-modal-card"
            style={{ width: "min(640px, 100%)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h4 className="fw-bold m-0">Order {selectedOrder._id}</h4>
                <small className="text-muted">
                  Status: <strong>{selectedOrder.status || "Order Placed"}</strong> &bull;{" "}
                  {selectedOrder.paymentMethod || "COD"}
                </small>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </button>
            </div>

            <div className="p-3 rounded-3 mb-3 bg-light" style={{ fontSize: "0.88rem" }}>
              <strong>Customer &amp; Shipping:</strong>
              <div>
                {selectedOrder.address?.firstName} {selectedOrder.address?.lastName} (
                {selectedOrder.address?.phone || "No phone"})
              </div>
              <div className="text-muted">
                {selectedOrder.address?.email} &bull;{" "}
                {[
                  selectedOrder.address?.street,
                  selectedOrder.address?.city,
                  selectedOrder.address?.state,
                  selectedOrder.address?.pincode,
                  selectedOrder.address?.country,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </div>
            </div>

            <div className="d-flex flex-column gap-2 mb-3">
              {(selectedOrder.items || []).map((item, i) => (
                <div
                  key={i}
                  className="d-flex align-items-center gap-3 p-2 rounded-3 border"
                >
                  <img
                    src={item.image?.[0]}
                    alt={item.name}
                    style={{ width: "54px", height: "64px", objectFit: "cover", borderRadius: "8px" }}
                  />
                  <div className="flex-grow-1">
                    <strong>{item.name}</strong>
                    <div className="text-muted" style={{ fontSize: "0.82rem" }}>
                      Size: {item.size || "M"} &bull; Qty: {item.quantity}
                    </div>
                  </div>
                  <strong>
                    {currency}
                    {item.price * item.quantity}
                  </strong>
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-between align-items-center">
              <strong style={{ fontSize: "1.1rem" }}>
                Total: <span style={{ color: "#e63946" }}>{currency}{selectedOrder.amount}</span>
              </strong>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  const id = selectedOrder._id;
                  setSelectedOrder(null);
                  navigate(`/track/${id}`);
                }}
              >
                Open Live Tracker
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
