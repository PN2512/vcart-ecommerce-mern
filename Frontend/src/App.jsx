import React, { useContext } from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import Nav from "./component/Nav";
import Footer from "./component/Footer"; // add this line near your Nav import
import { ThemeContext } from "./context/themeContext";
import { UserDataContext } from "./context/userContext";
import About from "./Pages/About";
import Collection from "./Pages/Collection";
import Contact from "./Pages/Contact";
import Order from "./Pages/Order";
import PlaceOrder from "./Pages/PlaceOrder";
import ProductDetails from "./Pages/ProductDetails";   
import TrackOrder from "./Pages/TrackOrder";   

import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import Cart from "./Pages/Cart";
import Wishlist from "./Pages/Wishlist";
import BestSeller from "./component/BestSeller";
import Ai from "./component/Ai";
import ScrollToTop from "./Pages/ScrollToTop";
import QuickViewModal from "./component/QuickViewModal";
import CartDrawer from "./component/CartDrawer";
import AdminPanel from "./Pages/AdminPanel";




const App = () => {
  const { userdata } = useContext(UserDataContext);
  const { bgColor, textColor } = useContext(ThemeContext);
  const location = useLocation();

  // Pages where storefront navbar/footer/AI should be hidden
  const hideNavPaths = ["/login", "/registeration", "/signup", "/admin"];
  const isAdminPage = location.pathname.toLowerCase().startsWith("/admin");
  const showNavbar = !hideNavPaths.includes(location.pathname) && !isAdminPage;
  const showFooter = !hideNavPaths.includes(location.pathname) && !isAdminPage;
  return (
    <>
    <ScrollToTop/>
    <div
      style={{
        backgroundColor: bgColor,
        color: textColor,
        minHeight: "100vh",
        transition: "background-color 0.5s ease, color 0.5s ease",
      }}
    >
      
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
      {/* Show navbar only if not login/register page */}
      {showNavbar && <Nav />}

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/contact" element={<Contact />} />

        {/* ✅ Product Details Page */}
        <Route path="/product/:id" element={<ProductDetails />} />
  <Route path="/cart" element={<Cart/>} />
  <Route path="/wishlist" element={<Wishlist />} />
  <Route path="/bestseller" element={<BestSeller />} />
        {/* Login / Registration with after-login redirect */}
        <Route
          path="/login"
          element={
            userdata ? (
              <Navigate to={location.state?.from?.pathname || "/"} replace />
            ) : (
              <Login initialMode="login" />
            )
          }
        />

        <Route
          path="/registeration"
          element={
            userdata ? (
              <Navigate to={location.state?.from?.pathname || "/"} replace />
            ) : (
              <Login initialMode="signup" />
            )
          }
        />

        <Route
          path="/signup"
          element={
            userdata ? (
              <Navigate to={location.state?.from?.pathname || "/"} replace />
            ) : (
              <Login initialMode="signup" />
            )
          }
        />

        <Route path="/order" element={<Order />} />
        <Route path="/track/:id" element={<TrackOrder />} />
        <Route path="/PlaceOrder" element={<PlaceOrder />} />
        <Route path="/placeOrder" element={<PlaceOrder />} />
        <Route path="/admin" element={<AdminPanel />} />
{/* <Ai/> */}





        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      {!isAdminPage && <Ai />}
      <QuickViewModal />
      <CartDrawer />
      {/* Show footer only if not login/register/admin */}
      {showFooter && <Footer />}
    </div>
    </>
    
  );
};

export default App;