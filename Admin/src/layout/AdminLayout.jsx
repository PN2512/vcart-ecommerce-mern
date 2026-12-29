import React, { useState } from "react";
import AdminNavbar from "../components/AdminNavbar";
import Sidebar from "../components/Sidebar";

const AdminLayout = ({ children }) => {

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div>

      {/* Navbar */}
      <AdminNavbar toggleSidebar={toggleSidebar} />

      <div style={{ display: "flex" }}>

        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} />

        {/* Page Content */}
        <div className="admin-content" style={{ flex: 1 }}>
          {children}
        </div>

      </div>

    </div>
  );
};

export default AdminLayout;