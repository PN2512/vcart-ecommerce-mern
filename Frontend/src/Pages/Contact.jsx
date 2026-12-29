import React, { useContext, useState } from "react";
import { ThemeContext } from "../context/themeContext";
import { useNavigate } from "react-router-dom";
import "./Contact.css";
import { AuthContext } from "../context/authContext";
import axios from "axios";
const Contact = () => {
  const { bgColor } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [showChat, setShowChat] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const {serverUrl}=useContext(AuthContext)


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    alert("Thank you! We received your message.");
    setFormData({ name: "", email: "", subject: "", message: "" });

    try {
    const res = await axios.post(
      `${serverUrl}/api/contact/send`,
      formData
    );

    if (res.data.success) {
      alert("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }
  } catch (error) {
    alert("Failed to send message");
  }
  };

  // Dynamic text color
  const getContrastColor = (color) => {
    if (!color) return "#000";
    let r = 0,
      g = 0,
      b = 0;
    if (color.startsWith("#") && color.length === 7) {
      r = parseInt(color.slice(1, 3), 16);
      g = parseInt(color.slice(3, 5), 16);
      b = parseInt(color.slice(5, 7), 16);
    }
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 125 ? "#000" : "#fff";
  };

  const textColor = getContrastColor(bgColor);

  // Quick links for chat navigation
  const quickLinks = [
    { label: "Men", path: "/men" },
    { label: "Women", path: "/women" },
    { label: "Kids", path: "/kids" },
    { label: "Collections", path: "/collection" },
  ];

  return (
    <div
      className="contact-page"
      style={{ background: bgColor, color: textColor }}
    >
      {/* Hero Section */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We're here to help. Reach out to us anytime!</p>
      </div>

      {/* Info Boxes */}
      <div className="contact-info">
        <div className="info-box">
          <h3>📍 Address</h3>
          <p>123 Fashion Street, Pune, India</p>
        </div>
        <div className="info-box">
          <h3>📧 Email</h3>
          <p>support@yourbrand.com</p>
        </div>
        <div className="info-box">
          <h3>📞 Phone</h3>
          <p>+91 98765 43210</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-form-wrapper">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>

      {/* Map Section */}
      <div className="contact-map">
        <iframe
          title="Our Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.0!2d73.0!3d18.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c123456789ab%3A0xabcdef123456789!2sFashion%20Street%2C%20Pune!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* Floating Chat Button */}
      <div className="chat-button-wrapper">
        <button
          className="chat-btn"
          onClick={() => setShowChat(!showChat)}
          title="Chat with us"
        >
          💬 Help
        </button>

        {showChat && (
          <div className="chat-window">
            <div className="chat-header">
              <h4>Customer Support</h4>
              <span
                className="close-chat"
                onClick={() => setShowChat(false)}
              >
                ×
              </span>
            </div>
            <div className="chat-body">
              <p>Hi! How can we help you today?</p>
              <div className="chat-quick-links">
                {quickLinks.map((link) => (
                  <button
                    key={link.label}
                    className="quick-link-btn"
                    onClick={() => {
                      navigate(link.path);
                      setShowChat(false);
                    }}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="chat-input">
              <input type="text" placeholder="Type your message..." />
              <button>Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;