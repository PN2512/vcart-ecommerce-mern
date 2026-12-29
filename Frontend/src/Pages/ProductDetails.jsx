import React, { useContext, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaShieldAlt, FaShoppingBag, FaStar, FaTruck, FaUndo } from "react-icons/fa";
import { ShopDataContext } from "../context/ShopContext";
import ProductCard from "../component/ProductCard";
import { toast } from "react-toastify";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, currency, addToCart, addToWishlist, isWishlisted } =
    useContext(ShopDataContext);
  const navigate = useNavigate();

  const [mainImage, setMainImage] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  if (!products || products.length === 0) return <p className="p-5 text-center">Loading product...</p>;

  const product = products.find((p) => p._id === id);
  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h3>Product not found</h3>
        <Link to="/collection" className="btn btn-dark mt-3">
          Back to Shop
        </Link>
      </div>
    );
  }

  const displayedImage = mainImage || product.image?.[0];
  const stock = product.stock ?? 15;
  const wishlisted = isWishlisted(product._id);
  const related = products
    .filter((p) => p._id !== product._id && p.category === product.category)
    .slice(0, 4);

  const handleAddToCart = () => {
    const size = selectedSize || product.sizes?.[0];
    if (!size) {
      toast.warning("Please select a size first!");
      return false;
    }
    if (stock === 0) {
      toast.error("Product is out of stock");
      return false;
    }
    addToCart(product, size, qty);
    return true;
  };

  const handleBuyNow = () => {
    if (handleAddToCart()) {
      navigate("/PlaceOrder");
    }
  };

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb" className="mb-3" style={{ fontSize: "0.86rem" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#6b7280" }}>
          Home
        </Link>{" "}
        /{" "}
        <Link to="/collection" style={{ textDecoration: "none", color: "#6b7280" }}>
          Shop
        </Link>{" "}
        /{" "}
        <Link
          to={`/collection?category=${encodeURIComponent(product.category)}`}
          style={{ textDecoration: "none", color: "#6b7280" }}
        >
          {product.category}
        </Link>{" "}
        / <strong>{product.name}</strong>
      </nav>

      <div className="row g-4 align-items-start">
        <div className="col-12 col-lg-6">
          <div className="rounded-4 overflow-hidden mb-3" style={{ background: "var(--image-bg-color)" }}>
            <img
              src={displayedImage}
              alt={product.name}
              style={{ width: "100%", maxHeight: "540px", objectFit: "cover" }}
            />
          </div>

          <div className="d-flex gap-2 flex-wrap">
            {product.image?.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.name} ${idx + 1}`}
                onClick={() => setMainImage(img)}
                style={{
                  width: "76px",
                  height: "90px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  cursor: "pointer",
                  border:
                    displayedImage === img ? "2px solid #e63946" : "1px solid rgba(128,128,128,0.25)",
                }}
              />
            ))}
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="d-flex align-items-center gap-2 mb-2">
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#e63946",
              }}
            >
              {product.category} &bull; {product.subCategory}
            </span>
            {product.rating && (
              <span className="ms-auto d-inline-flex align-items-center gap-1 fw-semibold" style={{ fontSize: "0.88rem" }}>
                <FaStar color="#f59e0b" /> {product.rating} ({product.reviewCount || 48} reviews)
              </span>
            )}
          </div>

          <h1 className="fw-bold mb-2" style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)" }}>
            {product.name}
          </h1>

          <div className="d-flex align-items-baseline gap-3 mb-3">
            <span className="fw-bold" style={{ fontSize: "1.75rem", color: "#e63946" }}>
              {currency}
              {product.price}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-decoration-line-through text-muted" style={{ fontSize: "1.05rem" }}>
                {currency}
                {product.originalPrice}
              </span>
            )}
            {product.discount > 0 && (
              <span className="badge bg-danger">{product.discount}% OFF</span>
            )}
          </div>

          <p style={{ opacity: 0.85, lineHeight: 1.65 }}>{product.description}</p>

          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="fw-bold" style={{ fontSize: "0.9rem" }}>
                Select Size
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#e63946",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                {showSizeGuide ? "Hide Size Guide" : "Size Guide"}
              </button>
            </div>

            <div className="d-flex flex-wrap gap-2">
              {(product.sizes || ["S", "M", "L", "XL"]).map((size) => {
                const active = (selectedSize || product.sizes?.[0]) === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    style={{
                      minWidth: "52px",
                      padding: "0.5rem 0.9rem",
                      borderRadius: "10px",
                      border: active ? "2px solid #e63946" : "1px solid rgba(128,128,128,0.3)",
                      background: active ? "rgba(230, 57, 70, 0.1)" : "transparent",
                      color: "inherit",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {showSizeGuide && (
              <div
                className="mt-3 p-3 rounded-3"
                style={{
                  border: "1px solid rgba(128,128,128,0.25)",
                  fontSize: "0.82rem",
                }}
              >
                <strong>Standard Fit Guide (Inches):</strong> S (Chest 38&quot;), M (Chest 40&quot;), L (Chest 42&quot;), XL (Chest 44&quot;).
              </div>
            )}
          </div>

          <div className="d-flex align-items-center gap-3 mb-4">
            <span className="fw-bold" style={{ fontSize: "0.9rem" }}>
              Quantity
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
                onClick={() => setQty((q) => Math.min(stock, q + 1))}
                style={{ color: "inherit", border: "none" }}
              >
                +
              </button>
            </div>
            <span className="text-muted" style={{ fontSize: "0.84rem" }}>
              {stock > 0 ? `${stock} in stock` : "Out of stock"}
            </span>
          </div>

          <div className="d-flex flex-wrap gap-2 mb-4">
            <button
              type="button"
              onClick={handleAddToCart}
              className="btn btn-dark px-4 py-2 d-inline-flex align-items-center gap-2"
              style={{ borderRadius: "12px", fontWeight: 700 }}
            >
              <FaShoppingBag /> Add to Cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="btn btn-danger px-4 py-2"
              style={{ borderRadius: "12px", fontWeight: 700 }}
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => addToWishlist(product)}
              className="btn btn-outline-secondary px-3 py-2 d-inline-flex align-items-center gap-2"
              style={{ borderRadius: "12px" }}
            >
              {wishlisted ? <FaHeart color="#e63946" /> : <FaRegHeart />}
              {wishlisted ? "Saved" : "Wishlist"}
            </button>
          </div>

          <div
            className="p-3 rounded-4 d-grid gap-2"
            style={{
              border: "1px solid rgba(128,128,128,0.22)",
              fontSize: "0.86rem",
            }}
          >
            <div className="d-flex align-items-center gap-2">
              <FaTruck color="#e63946" /> Free express delivery on orders above ₹999
            </div>
            <div className="d-flex align-items-center gap-2">
              <FaUndo color="#e63946" /> 30-day easy returns &amp; instant size exchange
            </div>
            <div className="d-flex align-items-center gap-2">
              <FaShieldAlt color="#e63946" /> Cash on Delivery &amp; secure online checkout
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-5 pt-4">
          <h3 className="fw-bold mb-3">You Might Also Like</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {related.map((item) => (
              <ProductCard key={item._id} item={item} currency={currency} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
