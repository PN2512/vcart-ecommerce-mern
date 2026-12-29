import React from "react";
import { Link } from "react-router-dom";
import { FaShippingFast, FaUndoAlt, FaShieldAlt, FaHeadset, FaArrowRight } from "react-icons/fa";
import menImg from "../assets/jacket for men.jpg";
import womenImg from "../assets/jacket for women.jpg";
import kidsImg from "../assets/jacket for kids.jpg";
import "./TrustStrip.css";

const TrustStrip = () => {
  const perks = [
    {
      icon: <FaShippingFast size={22} />,
      title: "Free Express Shipping",
      desc: "On all orders above ₹999",
    },
    {
      icon: <FaUndoAlt size={20} />,
      title: "30-Day Easy Returns",
      desc: "Hassle-free size exchanges",
    },
    {
      icon: <FaShieldAlt size={20} />,
      title: "100% Secure Checkout",
      desc: "COD & encrypted payments",
    },
    {
      icon: <FaHeadset size={20} />,
      title: "24/7 Style Support",
      desc: "Dedicated care for every order",
    },
  ];

  const categories = [
    {
      title: "Men's Collection",
      subtitle: "Jackets, Oxfords & Chinos",
      image: menImg,
      to: "/collection?category=Men",
    },
    {
      title: "Women's Collection",
      subtitle: "Tailored Outerwear & Tops",
      image: womenImg,
      to: "/collection?category=Women",
    },
    {
      title: "Kids' Wear",
      subtitle: "Puffers, Sets & Joggers",
      image: kidsImg,
      to: "/collection?category=Kids",
    },
  ];

  return (
    <section className="vc-trust-section">
      <div className="container">
        <div className="vc-perks-grid">
          {perks.map((perk) => (
            <div key={perk.title} className="vc-perk-card">
              <div className="vc-perk-icon">{perk.icon}</div>
              <div>
                <h4>{perk.title}</h4>
                <p>{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="vc-cat-header">
          <div>
            <span className="vc-cat-kicker">Curated Departments</span>
            <h2>Shop by Category</h2>
          </div>
          <Link to="/collection" className="vc-cat-viewall">
            View All Products <FaArrowRight size={13} />
          </Link>
        </div>

        <div className="vc-cat-grid">
          {categories.map((cat) => (
            <Link key={cat.title} to={cat.to} className="vc-cat-card">
              <img src={cat.image} alt={cat.title} loading="lazy" />
              <div className="vc-cat-overlay">
                <span>{cat.subtitle}</span>
                <h3>{cat.title}</h3>
                <span className="vc-cat-cta">
                  Shop Now <FaArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
