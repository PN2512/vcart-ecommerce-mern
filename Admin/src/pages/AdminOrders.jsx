import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import "./AdminOrders.css";

const statusOptions = [
  "order placed",
  "processing",
  "packed",
  "shipped",
  "out for delivery",
  "delivered",
  "cancelled"
];

const AdminOrders = () => {
  const { serverUrl } = useContext(AuthDataContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // For modal
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/order/all`, {
        withCredentials: true
      });
      console.log(res.data
);
      
      if (res.data.success) setOrders(res.data.orders);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(
        `${serverUrl}/api/order/status`,
        { orderId, status: newStatus },
        { withCredentials: true }
      );
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div className="admin-orders-container">
      <h2>All Orders</h2>
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Products</th>
            <th>Amount</th>
            <th>Payment</th>
            <th>Status</th>
            <th>Update Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order._id}</td>
              <td>
  <span
    className="user-name"
    onClick={() => setSelectedUser(order.address)}
    style={{ cursor: "pointer", color: "#007bff", textDecoration: "underline" }}
    title="Click to view details"
  >
    {order.address?.firstName || ""} {order.address?.lastName || ""}
  </span>
</td>
              <td>
                {order.items.map((item) => (
                  <div key={item._id}>
                    {item.name} x {item.quantity}
                  </div>
                ))}
              </td>
              <td>₹{order.amount}</td>
              <td>{order.payment ? "Paid" : "COD"}</td>
              <td>{order.status}</td>
              <td>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* User Info Modal */}
      {selectedUser && (
  <div className="modal-backdrop" onClick={() => setSelectedUser(null)}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <h3>User Details</h3>
      <p><strong>Name:</strong> {selectedUser.firstName} {selectedUser.lastName}</p>
      <p><strong>Email:</strong> {selectedUser.email}</p>
      <p><strong>Street:</strong> {selectedUser.street}</p>
      <p><strong>City:</strong> {selectedUser.city}</p>
      <p><strong>State:</strong> {selectedUser.state}</p>
      <p><strong>Postal Code:</strong> {selectedUser.pincode}</p>
      <button onClick={() => setSelectedUser(null)}>Close</button>
    </div>
  </div>
)}
    </div>
  );
};

export default AdminOrders;