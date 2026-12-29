import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

import {
  FaTachometerAlt,
  FaPlusCircle,
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaTags,
  FaChartBar,
  FaCog
} from "react-icons/fa";

const Sidebar = () => {

 const handleMenuClick = () => {

  if (window.innerWidth <= 1024) {
    document.body.classList.remove("sidebar-open");
  }

};

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>Admin</h2>
      </div>

      <nav className="sidebar-menu">

        <Link to="/" className="sidebar-item" onClick={handleMenuClick}>
          <FaTachometerAlt />
          <span>Dashboard</span>
        </Link>

        <Link to="/add" className="sidebar-item" onClick={handleMenuClick}>
          <FaPlusCircle />
          <span>Add Product</span>
        </Link>

        <Link to="/lists" className="sidebar-item" onClick={handleMenuClick}>
          <FaBoxOpen />
          <span>Product List</span>
        </Link>

        <Link to="/orders" className="sidebar-item" onClick={handleMenuClick}>
          <FaShoppingCart />
          <span>Orders</span>
        </Link>

        <Link to="/customers" className="sidebar-item" onClick={handleMenuClick}>
          <FaUsers />
          <span>Customers</span>
        </Link>

        <Link to="/categories" className="sidebar-item" onClick={handleMenuClick}>
          <FaTags />
          <span>Categories</span>
        </Link>

        <Link to="/analytics" className="sidebar-item" onClick={handleMenuClick}>
          <FaChartBar />
          <span>Analytics</span>
        </Link>

        <Link to="/settings" className="sidebar-item" onClick={handleMenuClick}>
          <FaCog />
          <span>Settings</span>
        </Link>

      </nav>
    </aside>
  );
};

export default Sidebar;