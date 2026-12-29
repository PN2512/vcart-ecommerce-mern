import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaShoppingBag, FaStar, FaTimes } from "react-icons/fa";
import { ShopDataContext } from "../context/ShopContext";

const QuickViewModal = () => {
  const {
    quickViewProduct,
    closeQuickView,
    currency,
    addToCart,
    addToWishlist,
    isWishlisted,
    setCartDrawerOpen,
  } = useContext(ShopDataContext);
  const navigate = useNavigate();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImg, setSelectedImg] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes?.[0] || "M");
      setSelectedImg(quickViewProduct.image?.[0] || "");
      setQty(1);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const wishlisted = isWishlisted(quickViewProduct._id);

  const handleAdd = () => {
    if (addToCart(quickViewProduct, selectedSize, qty)) {
      closeQuickView();
      setCartDrawerOpen(true);
    }
  };

  return (
    <div
      className="vc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
      onClick={closeQuickView}
    >
      <div className="vc-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="vc-modal-close"
          onClick={closeQuickView}
          aria-label="Close quick view"
        >
          <FaTimes size={16} />
        </button>

        <div className="vc-modal-grid">
          <div className="vc-modal-media">
            <img
              src={selectedImg || quickViewProduct.image?.[0]}
              alt={quickViewProduct.name}
              className="vc-modal-main-img"
            />
            {quickViewProduct.image?.length > 1 && (
              <div className="vc-modal-thumbs">
                {quickViewProduct.image.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${quickViewProduct.name} ${i + 1}`}
                    onClick={() => setSelectedImg(img)}
                    className={
                      (selectedImg || quickViewProduct.image?.[0]) === img ? "is-active" : ""
                    }
                  />
                ))}
              </div>
            )}
          </div>

          <div className="vc-modal-info">
            <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
              <span className="vc-modal-kicker">
                {quickViewProduct.category} &bull; {quickViewProduct.subCategory}
              </span>
              {quickViewProduct.rating && (
                <span className="d-inline-flex align-items-center gap-1 fw-semibold" style={{ fontSize: "0.85rem" }}>
                  <FaStar color="#f59e0b" /> {quickViewProduct.rating}
                </span>
              )}
            </div>

            <h3 className="fw-bold mb-2">{quickViewProduct.name}</h3>

            <div className="d-flex align-items-baseline gap-2 mb-3">
              <strong style={{ fontSize: "1.45rem", color: "#e63946" }}>
                {currency}
                {quickViewProduct.price}
              </strong>
              {quickViewProduct.originalPrice > quickViewProduct.price && (
                <span className="text-decoration-line-through text-muted">
                  {currency}
                  {quickViewProduct.originalPrice}
                </span>
              )}
              {quickViewProduct.discount > 0 && (
                <span className="badge bg-danger">-{quickViewProduct.discount}%</span>
              )}
            </div>

            <p style={{ fontSize: "0.9rem", opacity: 0.85 }}>{quickViewProduct.description}</p>

            <div className="mb-3">
              <span className="d-block fw-bold mb-2" style={{ fontSize: "0.84rem" }}>
                Select Size
              </span>
              <div className="d-flex flex-wrap gap-2">
                {(quickViewProduct.sizes || ["S", "M", "L", "XL"]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`vc-size-pill ${selectedSize === s ? "is-active" : ""}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="fw-bold" style={{ fontSize: "0.84rem" }}>
                Qty
              </span>
              <div className="d-inline-flex align-items-center border rounded-3">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ color: "inherit", border: "none" }}
                >
                  -
                </button>
                <span className="px-3 fw-bold">{qty}</span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setQty((q) => Math.min(quickViewProduct.stock || 20, q + 1))}
                  style={{ color: "inherit", border: "none" }}
                >
                  +
                </button>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-dark flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2"
                style={{ borderRadius: "10px", fontWeight: 700 }}
                onClick={handleAdd}
              >
                <FaShoppingBag /> Add to Cart
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                style={{ borderRadius: "10px" }}
                onClick={() => addToWishlist(quickViewProduct)}
                aria-label="Toggle wishlist"
              >
                {wishlisted ? <FaHeart color="#e63946" /> : <FaRegHeart />}
              </button>
            </div>

            <button
              type="button"
              className="btn btn-link p-0 mt-3"
              style={{ color: "#e63946", fontWeight: 600, fontSize: "0.86rem" }}
              onClick={() => {
                const id = quickViewProduct._id;
                closeQuickView();
                navigate(`/product/${id}`);
              }}
            >
              View Full Product Details &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
