// Dashboard.jsx
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthDataContext } from "../context/Authcontext";
import "./Dashboard.css";

const Dashboard = () => {
  const { serverUrl } = useContext(AuthDataContext);

  const [stats, setStats] = useState({
    users: 0,
    orders: 0,
    revenue: 0,
    latestOrders: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/dashboard`, {
        withCredentials: true,
      });
// console.log(res.data)

      if (res.data.success) {
        setStats(res.data.stats);
      }
      setLoading(false);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setLoading(false);
    }
  };
  

  useEffect(() => {
  if (serverUrl) {
    fetchStats();
  }
}, [serverUrl]);

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div className="dashboard-container">
      <h2>Admin Dashboard</h2>

      <div className="stats-cards">
        <div className="card">
          <h3>Total Users</h3>
          <p>{stats.users}</p>
        </div>
        <div className="card">
          <h3>Total Orders</h3>
          <p>{stats.orders}</p>
        </div>
        <div className="card">
          <h3>Total Revenue</h3>
          <p>₹{stats.revenue}</p>
        </div>
      </div>

      <div className="latest-orders">
        <h3 className="text-center fw-bold">Latest Orders</h3>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>User</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
     <tbody>
  {stats.latestOrders.map((order) => (
    <tr key={order._id}>
      <td>{order._id}</td>
      <td>{order.userName}</td> {/* now shows real username */}
      <td>₹{order.amount}</td>
      <td>{order.status}</td>
      <td>{new Date(order.date).toLocaleDateString()}</td>
    </tr>
  ))}
</tbody>
          
        </table>
      </div>
    </div>
  );
};

export default Dashboard;