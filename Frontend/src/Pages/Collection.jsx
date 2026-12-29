import React, { useContext, useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { FaFilter, FaList, FaThLarge, FaTimes } from "react-icons/fa";
import { ShopDataContext } from "../context/ShopContext";
import ProductCard from "../component/ProductCard";
import "./Collection.css";

const Collection = () => {
  const { products, currency, setCurrentProducts } = useContext(ShopDataContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(() => searchParams.get("q") || "");
  const [category, setCategory] = useState(() => searchParams.get("category") || "");
  const [subCategory, setSubCategory] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [onlyBestseller, setOnlyBestseller] = useState(false);
  const [price, setPrice] = useState(5000);
  const [rating, setRating] = useState(0);
  const [sort, setSort] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
    setCategory(searchParams.get("category") || "");
  }, [searchParams]);

  const categories = useMemo(
    () => [...new Set(products.map((item) => item.category).filter(Boolean))],
    [products]
  );

  const subCategories = useMemo(
    () => [...new Set(products.map((item) => item.subCategory).filter(Boolean))],
    [products]
  );

  const allSizes = useMemo(() => {
    const set = new Set();
    products.forEach((p) => (p.sizes || []).forEach((s) => set.add(s)));
    return [...set];
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (item) =>
          item.name?.toLowerCase().includes(q) ||
          item.category?.toLowerCase().includes(q) ||
          item.subCategory?.toLowerCase().includes(q)
      );
    }
    if (category) {
      list = list.filter((item) => item.category?.toLowerCase() === category.toLowerCase());
    }
    if (subCategory) {
      list = list.filter((item) => item.subCategory?.toLowerCase() === subCategory.toLowerCase());
    }
    if (selectedSize) {
      list = list.filter((item) => (item.sizes || []).includes(selectedSize));
    }
    if (onlyBestseller) {
      list = list.filter((item) => Boolean(item.bestseller));
    }
    list = list.filter((item) => Number(item.price) <= price);
    if (rating) {
      list = list.filter((item) => (item.rating || 4.5) >= rating);
    }

    if (sort === "low") list.sort((a, b) => a.price - b.price);
    else if (sort === "high") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (sort === "discount") list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    else if (sort === "new") list.reverse();

    return list;
  }, [products, search, category, subCategory, selectedSize, onlyBestseller, price, rating, sort]);

  useEffect(() => {
    if (setCurrentProducts) {
      setCurrentProducts(filtered);
    }
  }, [filtered, setCurrentProducts]);

  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setSubCategory("");
    setSelectedSize("");
    setOnlyBestseller(false);
    setPrice(5000);
    setRating(0);
    setSort("");
    setSearchParams({});
  };

  const activeChips = [
    category && { label: `Category: ${category}`, clear: () => setCategory("") },
    subCategory && { label: `Type: ${subCategory}`, clear: () => setSubCategory("") },
    selectedSize && { label: `Size: ${selectedSize}`, clear: () => setSelectedSize("") },
    onlyBestseller && { label: "Bestsellers Only", clear: () => setOnlyBestseller(false) },
    price < 5000 && { label: `Max ${currency}${price}`, clear: () => setPrice(5000) },
    rating > 0 && { label: `${rating}★+`, clear: () => setRating(0) },
    search.trim() && { label: `Search: "${search.trim()}"`, clear: () => setSearch("") },
  ].filter(Boolean);

  return (
    <div className="collectionPage container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <div>
          <h2 className="collectionTitle m-0">
            {category ? `${category}'s Collection` : "All Collections"}
          </h2>
          <p className="m-0" style={{ fontSize: "0.9rem", opacity: 0.72 }}>
            Showing {filtered.length} of {products.length} curated items
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2 align-items-center">
          <button
            type="button"
            className="btn btn-outline-secondary d-lg-none d-inline-flex align-items-center gap-2"
            onClick={() => setShowMobileFilters((v) => !v)}
          >
            <FaFilter size={13} />
            {showMobileFilters ? "Hide Filters" : "Filters"}
          </button>

          <input
            type="search"
            placeholder="Search products..."
            className="searchBar"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "0.52rem 0.9rem",
              borderRadius: "10px",
              border: "1px solid rgba(128,128,128,0.3)",
              background: "transparent",
              color: "inherit",
            }}
          />

          <select
            className="sortSelect"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{
              padding: "0.52rem 0.9rem",
              borderRadius: "10px",
              border: "1px solid rgba(128,128,128,0.3)",
              background: "var(--card-bg-color)",
              color: "var(--text-color)",
            }}
          >
            <option value="">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="discount">Biggest Discount</option>
            <option value="new">Newest Arrivals</option>
          </select>

          <div className="d-none d-sm-inline-flex border rounded-3 overflow-hidden">
            <button
              type="button"
              className={`btn btn-sm ${viewMode === "grid" ? "btn-dark" : "btn-outline-secondary border-0"}`}
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
            >
              <FaThLarge size={14} />
            </button>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === "list" ? "btn-dark" : "btn-outline-secondary border-0"}`}
              onClick={() => setViewMode("list")}
              aria-label="List view"
            >
              <FaList size={14} />
            </button>
          </div>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.clear}
              className="vc-filter-chip"
            >
              <span>{chip.label}</span>
              <FaTimes size={11} />
            </button>
          ))}
          <button
            type="button"
            onClick={resetFilters}
            style={{
              border: "none",
              background: "transparent",
              color: "#e63946",
              fontSize: "0.82rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Clear All
          </button>
        </div>
      )}

      <div className="row g-4">
        <aside className={`col-12 col-lg-3 ${showMobileFilters ? "d-block" : "d-none d-lg-block"}`}>
          <div
            className="p-3 rounded-4"
            style={{
              border: "1px solid rgba(128,128,128,0.22)",
              background: "rgba(128,128,128,0.03)",
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="m-0 fw-bold">Filters</h5>
              <button
                type="button"
                onClick={resetFilters}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#e63946",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Reset All
              </button>
            </div>

            <div className="mb-4">
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.82rem", textTransform: "uppercase" }}>
                Category
              </h6>
              <div className="d-flex flex-column gap-1">
                <label className="d-flex align-items-center gap-2" style={{ cursor: "pointer" }}>
                  <input
                    type="radio"
                    name="cat"
                    checked={category === ""}
                    onChange={() => setCategory("")}
                  />
                  <span>All Categories</span>
                </label>
                {categories.map((cat) => (
                  <label key={cat} className="d-flex align-items-center gap-2" style={{ cursor: "pointer" }}>
                    <input
                      type="radio"
                      name="cat"
                      checked={category.toLowerCase() === cat.toLowerCase()}
                      onChange={() => setCategory(cat)}
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.82rem", textTransform: "uppercase" }}>
                Type
              </h6>
              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSubCategory("")}
                  className={`vc-pill-filter ${subCategory === "" ? "is-active" : ""}`}
                >
                  All
                </button>
                {subCategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubCategory(sub)}
                    className={`vc-pill-filter ${subCategory === sub ? "is-active" : ""}`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.82rem", textTransform: "uppercase" }}>
                Size
              </h6>
              <div className="d-flex flex-wrap gap-2">
                {allSizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize((prev) => (prev === sz ? "" : sz))}
                    className={`vc-pill-filter ${selectedSize === sz ? "is-active" : ""}`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="d-flex align-items-center gap-2 fw-semibold" style={{ cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={onlyBestseller}
                  onChange={(e) => setOnlyBestseller(e.target.checked)}
                />
                <span>Bestsellers Only</span>
              </label>
            </div>

            <div className="mb-4">
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.82rem", textTransform: "uppercase" }}>
                Max Price: {currency}
                {price}
              </h6>
              <input
                type="range"
                min={500}
                max={5000}
                step={100}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-100"
              />
            </div>

            <div>
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.82rem", textTransform: "uppercase" }}>
                Minimum Rating
              </h6>
              <div className="d-flex flex-column gap-1">
                {[0, 4.5, 4].map((r) => (
                  <label key={r} className="d-flex align-items-center gap-2" style={{ cursor: "pointer" }}>
                    <input
                      type="radio"
                      name="rating"
                      checked={rating === r}
                      onChange={() => setRating(r)}
                    />
                    <span>{r === 0 ? "All Ratings" : `${r}★ & above`}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <main className="col-12 col-lg-9">
          {filtered.length === 0 ? (
            <div className="text-center py-5">
              <h4>No products match your filters</h4>
              <p className="text-muted">Try clearing some filters or searching a different keyword.</p>
              <button type="button" className="btn btn-dark mt-2" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className={viewMode === "list" ? "vc-list-grid" : "vc-responsive-grid"}>
              {filtered.map((item) => (
                <ProductCard
                  key={item._id}
                  item={item}
                  currency={currency}
                  viewMode={viewMode}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Collection;
