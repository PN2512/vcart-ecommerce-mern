// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Add from "./pages/Add";
// import AdminOrders from "./pages/AdminOrders";
// import Login from "./pages/Login";
// import { useContext, useState } from "react";
// import { adminDataContext } from "./context/Admincontext";
// import AdminNavbar from "./component/AdminNavbar";
// import Sidebar from "./component/Sidebar";
// import ProductList from "./pages/products/ProductList";
// import Dashboard from "./pages/Dashboard";
// import AdminProfile from "./pages/AdminProfile"; // ✅ import

// function App() {
//   const { admindata } = useContext(adminDataContext);

//   // ✅ added sidebar state
//   const [sidebarOpen, setSidebarOpen] = useState(true);

//   // ✅ toggle function
//   const toggleSidebar = () => {
//     setSidebarOpen(!sidebarOpen);
//   };

//   return (
//     <>
    
//       {!admindata ? (
//         <Login />
//       ) : (
//         <>
//           {/* ✅ Navbar */}
//           <AdminNavbar toggleSidebar={toggleSidebar} />

//           {/* ✅ Sidebar */}
//           <Sidebar isOpen={sidebarOpen} />

//           {/* Your existing routes */}
//           <Routes>
            
//             <Route path='/add' element={<Add />} />
//             <Route path='/lists' element={<ProductList/>} />
//             <Route path='/orders' element={<AdminOrders />} />
//             <Route path='/navbar' element={<AdminNavbar />} />
//             <Route path="/admin/profile" element={<AdminProfile />} />

//             <Route path='/admin/login' element={<Login />} />
//             <Route path='/' element={<Dashboard/>} />
//           </Routes>
//         </>
//       )}
      
//     </>
//   );
// }

// export default App;




import { Routes, Route } from "react-router-dom";
import { useContext, useState } from "react";
import { adminDataContext } from "./context/Admincontext";

import Home from "./pages/Home";
import Add from "./pages/Add";
import AdminOrders from "./pages/AdminOrders";
import Login from "./pages/Login";
import ProductList from "./pages/products/ProductList";
import Dashboard from "./pages/Dashboard";
import AdminMessages from "./pages/AdminMessages";
import AdminProfile from "./pages/AdminProfile";
// import AdminMessages from "./pages/AdminMessages";

import AdminNavbar from "./component/AdminNavbar";
import Sidebar from "./component/Sidebar";

function App() {
  const { admindata } = useContext(adminDataContext);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      {admindata && (
        <>
          <AdminNavbar toggleSidebar={toggleSidebar} />
          <Sidebar isOpen={sidebarOpen} />
        </>
      )}

      <Routes>
        {/* login */}
        <Route path="/admin/login" element={<Login />} />

        {/* protected admin routes */}
        {admindata && (
          <>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<Add />} />
            <Route path="/lists" element={<ProductList />} />
            <Route path="/orders" element={<AdminOrders />} />
            <Route path="/admin/profile" element={<AdminProfile />} />
            <Route path="/admin/messages" element={<AdminMessages />} />
          </>
        )}

        {/* ⭐ fallback route */}
        <Route path="*" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;