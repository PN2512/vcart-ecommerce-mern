import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterest, FaArrowUp } from "react-icons/fa";
import logo from "../assets/Collection/logo-.png";
import "./Footer.css";
import { ThemeContext } from "../context/themeContext";

const Footer = () => {
  const { bgColor } = useContext(ThemeContext);

  // Dynamic text color based on bg
  const getContrastColor = (color) => {
    if (!color) return "#000";
    let r = 0, g = 0, b = 0;
    if (color.startsWith("#") && color.length === 7) {
      r = parseInt(color.slice(1, 3), 16);
      g = parseInt(color.slice(3, 5), 16);
      b = parseInt(color.slice(5, 7), 16);
    } else if (color.startsWith("rgb")) {
      const vals = color.match(/\d+/g);
      if (vals) [r, g, b] = vals.map(Number);
    }
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 125 ? "#000000" : "#ffffff";
  };

  const textColor = getContrastColor(bgColor);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Scroll to section by id
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer" style={{ background: bgColor, color: textColor }}>
      <div className="footer-top">
        {/* Company Info */}
        <div className="footer-col">
          <Link to="/" className="footer-logo">
            <img src={logo} alt="Logo" />
          </Link>
          <p className="footer-desc">
            Discover premium clothing, accessories, and latest trends. Shop effortlessly with style.
          </p>
          <div className="footer-socials">
            <a href="#" style={{ color: textColor }}><FaFacebookF /></a>
            <a href="#" style={{ color: textColor }}><FaTwitter /></a>
            <a href="#" style={{ color: textColor }}><FaInstagram /></a>
            <a href="#" style={{ color: textColor }}><FaPinterest /></a>
          </div>
        </div>

        {/* Quick Category Links */}
        <div className="footer-col">
          <h4 style={{ color: textColor }}>Categories</h4>
          <ul>
            <li><span onClick={() => scrollToSection("home")} style={{ cursor: "pointer" }}>Home</span></li>
            <li><span onClick={() => scrollToSection("men")} style={{ cursor: "pointer" }}>Men</span></li>
            <li><span onClick={() => scrollToSection("women")} style={{ cursor: "pointer" }}>Women</span></li>
            <li><span onClick={() => scrollToSection("kids")} style={{ cursor: "pointer" }}>Kids</span></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className="footer-col">
          <h4 style={{ color: textColor }}>Customer Service</h4>
          <ul>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/returns">Returns</Link></li>
            <li><Link to="/shipping">Shipping</Link></li>
            <li><Link to="/support">Support</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-col">
          <h4 style={{ color: textColor }}>Newsletter</h4>
          <p style={{ color: textColor }}>Subscribe for latest deals & updates</p>
          <div className="footer-newsletter">
            <input type="email" placeholder="Your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom" style={{ color: textColor }}>
        <p>© {new Date().getFullYear()} Your Brand Name. All rights reserved.</p>
      </div>

      {/* Back to Top Button */}
      <button
        className="back-to-top"
        onClick={scrollToTop}
        style={{
          background: "#ffcc00",
          color: "#000",
          borderRadius: "50%",
          width: "45px",
          height: "45px",
          border: "none",
          position: "fixed",
          bottom: "40px",
          right: "40px",
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "18px",
          zIndex: 999,
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <FaArrowUp />
      </button>
    </footer>
  );
};

export default Footer;