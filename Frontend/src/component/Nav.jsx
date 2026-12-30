import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser, FaHeart, FaSearch } from "react-icons/fa";
import logo from "../assets/Collection/logo-.png";
import "./Nav.css";
import { UserDataContext } from "../context/userContext";
import { ThemeContext } from "../context/themeContext";
import { AuthContext } from "../context/authContext";
import { ShopDataContext } from "../context/ShopContext";

const Nav = () => {
  const { userdata, setUserdata } = useContext(UserDataContext);
  const navigate = useNavigate();
  const { cartCount, wishlistCount, setCartDrawerOpen } = useContext(ShopDataContext);
  const { bgColor, setBgColor, navColor, setNavColor } = useContext(ThemeContext);
  const { serverUrl } = useContext(AuthContext);

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".position-relative")) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector(".custom-navbar");
      if (navbar) {
        if (window.scrollY > 50) navbar.classList.add("navbar-scrolled");
        else navbar.classList.remove("navbar-scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch(`${serverUrl}/api/auth/userLogout`, {
        method: "POST",
        credentials: "include",
      });
      setUserdata(null);
      setShowUserMenu(false);
      navigate("/login");
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/collection?q=${encodeURIComponent(q)}` : "/collection");
    setMobileMenuOpen(false);
  };

  const getContrastColor = (color) => {
    if (!color) return "#000";
    let r = 0,
      g = 0,
      b = 0;
    if (color.startsWith("#") && color.length === 7) {
      r = parseInt(color.slice(1, 3), 16);
      g = parseInt(color.slice(3, 5), 16);
      b = parseInt(color.slice(5, 7), 16);
    } else if (color.startsWith("rgb")) {
      const vals = color.match(/\d+/g);
      if (vals) [r, g, b] = vals.map(Number);
    }
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 125 ? "#111827" : "#ffffff";
  };

  useEffect(() => {
    localStorage.setItem("bgColor", bgColor);
    localStorage.setItem("navColor", navColor);
  }, [bgColor, navColor]);

  const fg = getContrastColor(navColor);

  return (
    <>
      <div className="vc-announcement-bar">
        Free Express Shipping on orders above <strong>₹999</strong> &bull; Use code{" "}
        <strong>VCART10</strong> for 10% OFF
      </div>
      <nav
        className="navbar navbar-expand-lg custom-navbar sticky-top"
        style={{ background: navColor, color: fg, transition: "all 0.35s ease" }}
      >
        <div className="container">
          <div className="row align-items-center w-100">
            <div className="col-6 col-lg-2">
              <Link className="navbar-brand" to="/" style={{ color: fg }}>
                <img src={logo} alt="VCart logo" className="img-logo" />
              </Link>
            </div>

            <div className="col-6 d-lg-none d-flex justify-content-end">
              <button
                type="button"
                className={`vc-burger-btn ${mobileMenuOpen ? "is-open" : ""}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{ color: fg }}
                aria-label="Toggle navigation"
                aria-expanded={mobileMenuOpen}
              >
                <span className="vc-burger-line" />
                <span className="vc-burger-line" />
                <span className="vc-burger-line" />
              </button>
            </div>

            <div className={`col-12 col-lg-10 vc-nav-collapse ${mobileMenuOpen ? "d-block is-open" : "d-none d-lg-block"}`}>
              <div className="row w-100 align-items-center m-0">
                <div className="col-12 col-lg-5 px-0 px-lg-2">
                  <ul className="navbar-nav mx-auto gap-1 gap-lg-2 text-center text-lg-start vc-mobile-nav-list">
                    <li className="nav-item">
                      <Link className="nav-link vc-nav-item-link" to="/" style={{ color: fg }} onClick={() => setMobileMenuOpen(false)}>
                        Home
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link vc-nav-item-link" to="/collection" style={{ color: fg }} onClick={() => setMobileMenuOpen(false)}>
                        Shop
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link vc-nav-item-link" to="/order" style={{ color: fg }} onClick={() => setMobileMenuOpen(false)}>
                        Orders
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link vc-nav-item-link" to="/admin" style={{ color: fg }} onClick={() => setMobileMenuOpen(false)}>
                        Admin
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link vc-nav-item-link" to="/about" style={{ color: fg }} onClick={() => setMobileMenuOpen(false)}>
                        About
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link vc-nav-item-link" to="/contact" style={{ color: fg }} onClick={() => setMobileMenuOpen(false)}>
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="col-12 col-lg-7 px-0 px-lg-2">
                  <div className="vc-nav-right-group d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center justify-content-lg-end gap-3 mt-3 mt-lg-0">
                    <form className="vc-nav-search" onSubmit={handleSearchSubmit}>
                      <input
                        type="search"
                        placeholder="Search jackets, shirts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        aria-label="Search products"
                      />
                      <button type="submit" className="vc-nav-search-btn" aria-label="Search">
                        <FaSearch size={13} />
                      </button>
                    </form>

                    <div className="vc-nav-action-icons d-flex align-items-center justify-content-center gap-4 gap-lg-3">
                      <div
                        className="cart-wrapper"
                        onClick={() => {
                          navigate("/wishlist");
                          setMobileMenuOpen(false);
                        }}
                        style={{ cursor: "pointer" }}
                        title="Wishlist"
                      >
                        <FaHeart className="nav-icon" style={{ color: fg }} />
                        {wishlistCount > 0 && <span className="cart-badge">{wishlistCount}</span>}
                      </div>

                      <div className="position-relative">
                        {userdata?.name ? (
                          <div className="user-avatar" onClick={() => setShowUserMenu(!showUserMenu)}>
                            {userdata.name.charAt(0).toUpperCase()}
                          </div>
                        ) : (
                          <FaUser
                            className="nav-icon"
                            style={{ color: fg, cursor: "pointer" }}
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            title="Account"
                          />
                        )}

                        {showUserMenu && (
                          <div className="user-menu">
                            {!userdata ? (
                              <>
                                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                                  Login
                                </Link>
                                <Link to="/registeration" onClick={() => setMobileMenuOpen(false)}>
                                  Register
                                </Link>
                              </>
                            ) : (
                              <>
                                <Link to="/order" onClick={() => setMobileMenuOpen(false)}>
                                  My Orders
                                </Link>
                                <span
                                  onClick={() => {
                                    handleLogout();
                                    setMobileMenuOpen(false);
                                  }}
                                >
                                  Logout
                                </span>
                              </>
                            )}
                          </div>
                        )}
                      </div>

                      <div
                        className="cart-wrapper"
                        onClick={() => {
                          setCartDrawerOpen(true);
                          setMobileMenuOpen(false);
                        }}
                        style={{ cursor: "pointer" }}
                        title="Shopping Cart"
                      >
                        <FaShoppingCart className="nav-icon" style={{ color: fg }} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (bgColor === "#ffffff") {
                            setBgColor("#0f2027");
                            setNavColor("#0f2027");
                          } else {
                            setBgColor("#ffffff");
                            setNavColor("#ffffff");
                          }
                        }}
                        style={{
                          cursor: "pointer",
                          fontSize: "16px",
                          color: fg,
                          background: "transparent",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "5px 10px",
                          borderRadius: "8px",
                          border: `1px solid ${fg}`,
                        }}
                        aria-label="Toggle color theme"
                      >
                        {bgColor === "#ffffff" ? "🌙" : "☀️"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Nav;
