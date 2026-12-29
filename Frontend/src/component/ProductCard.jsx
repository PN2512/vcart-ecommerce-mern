import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaHeart, FaRegHeart, FaShoppingBag, FaStar } from "react-icons/fa";
import { ShopDataContext } from "../context/ShopContext";

const ProductCard = ({ item, currency, viewMode = "grid" }) => {
  const { addToCart, addToWishlist, isWishlisted, openQuickView, setCartDrawerOpen } =
    useContext(ShopDataContext);
  const [hovered, setHovered] = useState(false);

  const primaryImg = item.image?.[0];
  const secondaryImg = item.image?.[1] || primaryImg;
  const wishlisted = isWishlisted(item._id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (addToCart(item, item.sizes?.[0] || "M", 1)) {
      setCartDrawerOpen(true);
    }
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(item);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToWishlist(item);
  };

  return (
    <Link
      to={`/product/${item._id}`}
      className={`vc-product-card ${viewMode === "list" ? "is-list" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="vc-product-media">
        <img
          src={hovered ? secondaryImg : primaryImg}
          alt={item.name}
          loading="lazy"
        />
        {item.discount > 0 && <span className="vc-badge-discount">-{item.discount}%</span>}
        {item.bestseller && <span className="vc-badge-best">Bestseller</span>}

        <div className="vc-card-icon-stack">
          <button
            type="button"
            className={`vc-wish-btn ${wishlisted ? "is-active" : ""}`}
            onClick={handleToggleWishlist}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            {wishlisted ? <FaHeart size={14} /> : <FaRegHeart size={14} />}
          </button>
          <button
            type="button"
            className="vc-wish-btn"
            onClick={handleQuickView}
            aria-label={`Quick view ${item.name}`}
          >
            <FaEye size={14} />
          </button>
        </div>

        <button type="button" className="vc-quick-add-btn" onClick={handleQuickAdd}>
          <FaShoppingBag size={13} /> Quick Add
        </button>
      </div>

      <div className="vc-product-body">
        <div className="vc-product-meta-row">
          <span className="vc-product-cat">
            {item.category}
            {item.subCategory ? ` • ${item.subCategory}` : ""}
          </span>
          {item.rating && (
            <span className="vc-product-rating">
              <FaStar size={12} color="#f59e0b" /> {item.rating}
              {item.reviewCount ? ` (${item.reviewCount})` : ""}
            </span>
          )}
        </div>

        <h3 className="vc-product-title">
          {viewMode === "list" || item.name.length <= 44
            ? item.name
            : `${item.name.slice(0, 44)}...`}
        </h3>

        {viewMode === "list" && item.description && (
          <p className="text-muted mb-2" style={{ fontSize: "0.86rem" }}>
            {item.description}
          </p>
        )}

        <div className="vc-product-price-row">
          <strong className="vc-price-now">
            {currency}
            {item.price}
          </strong>
          {item.originalPrice > item.price && (
            <span className="vc-price-was">
              {currency}
              {item.originalPrice}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
