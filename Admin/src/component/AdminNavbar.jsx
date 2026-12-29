// import React, { useContext, useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./AdminNavbar.css";

// import {
//   FaBars,
//   FaBell,
//   FaSearch,
//   FaMoon,
//   FaSun
// } from "react-icons/fa";

// import axios from "axios";
// import { adminDataContext } from "../context/Admincontext";

// /* ✅ Added SearchContext */
// import { SearchContext } from "../context/SearchContext";
// import { AuthDataContext } from "../context/Authcontext";

// const AdminNavbar = ({ toggleSidebar }) => {

//   const { serverUrl } = useContext(AuthDataContext);
  
//   const { getadmin, admindata } = useContext(adminDataContext);

//   /* ✅ Added search context */
//   const { setSearch } = useContext(SearchContext);

//   const [profileOpen, setProfileOpen] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);

//   const navigate = useNavigate();
//   const profileRef = useRef();

//   /* ✅ Restore sidebar state after page change */
//   useEffect(() => {

//     const sidebarState = localStorage.getItem("sidebar");

//     if (sidebarState === "closed") {
//       document.body.classList.add("sidebar-collapsed");
//     }

//   }, []);

//   /* ✅ Close dropdown when clicking outside */
//   useEffect(() => {

//     const handleClickOutside = (event) => {
//       if (profileRef.current && !profileRef.current.contains(event.target)) {
//         setProfileOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };

//   }, []);

//   const toggleTheme = () => {
//     setDarkMode(!darkMode);
//     document.body.classList.toggle("dark-mode");
//   };

//   const logoutAdmin = async () => {
//     try {

//       alert("are you sure");

//       await axios.post(`${serverUrl}/api/auth/logOut`, null, {
//         withCredentials: true,
//       });

//       getadmin();
//       navigate("/admin/login", { replace: true });

//     } catch (error) {
//       console.error("Logout error:", error);
//     }
//   };

//   /* ✅ Sidebar toggle FIX */
//  const handleSidebarToggle = () => {

//   if (window.innerWidth <= 1024) {

//     // MOBILE
//     document.body.classList.toggle("sidebar-open");

//   } else {

//     // DESKTOP
//     const collapsed = document.body.classList.toggle("sidebar-collapsed");

//     if (collapsed) {
//       localStorage.setItem("sidebar", "closed");
//     } else {
//       localStorage.setItem("sidebar", "open");
//     }

//   }

// };

//   return (

//     <nav className="admin-navbar">

//       {/* LEFT */}
//       <div className="nav-left">

//         <button className="menu-btn" onClick={handleSidebarToggle}>
//           <FaBars className="fabtn"/>
//         </button>

//         <div className="logo">ClothAdmin</div>

//       </div>

//       {/* SEARCH */}
//       <div className="nav-center">

//         <div className="search-box">

//           <FaSearch />

//           <input
//             type="text"
//             placeholder="Search products, orders, users..."
//             onChange={(e) => setSearch(e.target.value)}  /* ✅ Connected */
//           />

//         </div>

//       </div>

//       {/* RIGHT */}
//       <div className="nav-right">

//         {/* NOTIFICATION */}
//         <div className="icon-box">

//           <FaBell />

//           <span className="badge">5</span>

//         </div>

//         {/* DARK MODE */}
//         <button className="icon-btn" onClick={toggleTheme}>
//           {darkMode ? <FaSun /> : <FaMoon />}
//         </button>

//         {/* PROFILE */}
//       {/* PROFILE */}
// <div
//   className="profile"
//   ref={profileRef}
//   onClick={() => setProfileOpen(!profileOpen)}
// >
//   <img
//     src={admindata?.avatar || "https://i.pravatar.cc/40"}
//     alt="admin"
//   />

//   {profileOpen && (
//     <div className="profile-dropdown">

//       <div className="profile-header">
//         <img
//           src={admindata?.avatar || "https://i.pravatar.cc/40"}
//           alt="admin"
//         />

//         <div>
//           <h4>{admindata?.name || "Admin"}</h4>
//           <p>{admindata?.email || "admin@email.com"}</p>
//         </div>
//       </div>

//       <hr />

//       {/* PROFILE PAGE */}
//       <Link to="/admin/profile" onClick={() => setProfileOpen(false)}>
//   My Profile
// </Link>

//       <Link to="/settings" onClick={() => setProfileOpen(false)}>
//         Account Settings
//       </Link>

//       <button
//         onClick={() => {
//           logoutAdmin();
//           setProfileOpen(false);
//         }}
//         className="logout"
//       >
//         Logout
//       </button>

//     </div>
//   )}
// </div>

//       </div>

//     </nav>

//   );
// };

// export default AdminNavbar;



import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminNavbar.css";

import {
  FaBars,
  FaBell,
  FaSearch,
  FaMoon,
  FaSun
} from "react-icons/fa";

import axios from "axios";
import { adminDataContext } from "../context/Admincontext";
import { SearchContext } from "../context/SearchContext";
import { AuthDataContext } from "../context/Authcontext";

const AdminNavbar = ({ toggleSidebar }) => {

  const { serverUrl } = useContext(AuthDataContext);
  const { getadmin, admindata } = useContext(adminDataContext);
  const { setSearch } = useContext(SearchContext);
const { setadmindata } = useContext(adminDataContext);
  const [profileOpen, setProfileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  /* ⭐ message count state */
  const [messageCount, setMessageCount] = useState(0);

  const navigate = useNavigate();
  const profileRef = useRef();

  /* ⭐ fetch unread message count */
//   const fetchUnreadCount = async () => {
//     try {
//      const res = await axios.get(
//   `${serverUrl}/api/contact/getUnreadMessagesCount`,
//   { withCredentials: true }
// );
// console.log("API RESPONSE:", res.data);

//       if (res.data.success) {
//         setMessageCount(res.data.count);
//       }
//     } catch (error) {
//   console.log(
//     "Error fetching count:",
//     error.response?.data || error.message
//   );
// }
//   };

  /* ⭐ auto refresh count every 5 sec */
  // useEffect(() => {
  //   fetchUnreadCount();
  //   const interval = setInterval(fetchUnreadCount, 5000);
  //   return () => clearInterval(interval);
  // }, []);

  useEffect(() => {
    const sidebarState = localStorage.getItem("sidebar");
    if (sidebarState === "closed") {
      document.body.classList.add("sidebar-collapsed");
    }
  }, []);

  useEffect(() => {

    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };

  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode");
  };

 
const logoutAdmin = async () => {
  try {

    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    await axios.post(`${serverUrl}/api/auth/adminLogout`, {}, {
      withCredentials: true,
    });

    setadmindata(null);

    navigate("/admin/login", { replace: true });

  } catch (error) {
    console.error("Logout error:", error);
  }
};
 const handleSidebarToggle = () => {

  if (window.innerWidth <= 1024) {
    document.body.classList.toggle("sidebar-open");
  } else {

    const collapsed = document.body.classList.toggle("sidebar-collapsed");

    if (collapsed) {
      localStorage.setItem("sidebar", "closed");
    } else {
      localStorage.setItem("sidebar", "open");
    }

  }

};

  return (

    <nav className="admin-navbar">

      <div className="nav-left">

        <button className="menu-btn" onClick={handleSidebarToggle}>
          <FaBars className="fabtn"/>
        </button>

        <div className="logo">ClothAdmin</div>

      </div>

      <div className="nav-center">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search products, orders, users..."
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      <div className="nav-right">

        {/* ⭐ MESSAGE NOTIFICATION */}
        <div
          className="icon-box"
          onClick={() => {
  navigate("/admin/messages");
  setMessageCount(0);
}}
          style={{ cursor: "pointer" }}
        >

          <FaBell />

          {messageCount > 0 && (
            <span className="badge">{messageCount}</span>
          )}

        </div>

        <button className="icon-btn" onClick={toggleTheme}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

<div
  className="profile"
  ref={profileRef}
  onClick={() => setProfileOpen(!profileOpen)}
>
  <img
    src={admindata?.avatar || "https://i.pravatar.cc/40"}
    alt="admin"
  />

  {profileOpen && (
    <div className="profile-dropdown">

      <div className="profile-header">
        <img
          src={admindata?.avatar || "https://i.pravatar.cc/40"}
          alt="admin"
        />

        <div>
          <h4>{admindata?.name || "Admin"}</h4>
          <p>{admindata?.email || "admin@email.com"}</p>
        </div>
      </div>

      <hr />

      <Link to="/admin/profile" onClick={() => setProfileOpen(false)}>
        My Profile
      </Link>

      <Link to="/settings" onClick={() => setProfileOpen(false)}>
        Account Settings
      </Link>

<button
  onClick={() => {
    logoutAdmin();
    setProfileOpen(false);
  }}
  className="logout"
>
  Logout
</button>

    </div>
  )}
</div>

      </div>

    </nav>

  );
};

export default AdminNavbar;
