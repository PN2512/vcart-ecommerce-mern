import React, { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaBoxOpen,
  FaCheckCircle,
  FaEdit,
  FaEye,
  FaLock,
  FaMoneyBillWave,
  FaPlus,
  FaShippingFast,
  FaSignOutAlt,
  FaSyncAlt,
  FaTrash,
  FaUsers,
} from "react-icons/fa";
import { ShopDataContext } from "../context/ShopContext";
import { AuthContext } from "../context/authContext";
import { UserDataContext } from "../context/userContext";
import { ThemeContext } from "../context/themeContext";
import { toast } from "react-toastify";
import "./AdminPanel.css";

const ORDER_STATUSES = [
  "Order Placed",
  "Processing",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const AdminPanel = () => {
  const { localOrders, updateLocalOrderStatus, currency, products, getProducts } =
    useContext(ShopDataContext);
  const { serverUrl } = useContext(AuthContext);
  const { userdata } = useContext(UserDataContext);
  const { bgColor, setBgColor, setNavColor } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Admin auth state
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard state
  const [remoteOrders, setRemoteOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("orders"); // orders | products | users
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Add / Edit product state
  const [prodName, setProdName] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodCategory, setProdCategory] = useState("Men");
  const [prodSubCategory, setProdSubCategory] = useState("Topwear");
  const [prodStock, setProdStock] = useState("10");
  const [prodSizes, setProdSizes] = useState(["S", "M", "L", "XL"]);
  const [prodBestseller, setProdBestseller] = useState(false);
  const [prodImages, setProdImages] = useState({ image1: null, image2: null, image3: null, image4: null });
  const [addingProduct, setAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productSearch, setProductSearch] = useState("");

  const checkAdminSession = async () => {
    if (!serverUrl) {
      setCheckingAuth(false);
      return;
    }
    try {
      const res = await axios.get(`${serverUrl}/api/user/getadmin`, {
        withCredentials: true,
        timeout: 5000,
      });
      if (res.data?.email) {
        setIsAdmin(true);
        setAdminEmail(res.data.email);
      } else {
        setIsAdmin(false);
      }
    } catch {
      setIsAdmin(false);
    } finally {
      setCheckingAuth(false);
    }
  };

  useEffect(() => {
    checkAdminSession();
  }, [serverUrl]);

  const fetchBackendOrders = async () => {
    if (!serverUrl || !isAdmin) return;
    setRefreshing(true);
    try {
      const res = await axios.post(
        `${serverUrl}/api/order/list`,
        {},
        { withCredentials: true, timeout: 5000 }
      );
      if (res.data?.success && Array.isArray(res.data.orders)) {
        setRemoteOrders(res.data.orders);
      }
    } catch {
      // keep local orders if request fails
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    fetchBackendOrders();
    const timer = setInterval(fetchBackendOrders, 15000);
    return () => clearInterval(timer);
  }, [serverUrl, isAdmin]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    try {
      const res = await axios.post(
        `${serverUrl}/api/auth/adminlogin`,
        { email: loginEmail, password: loginPassword },
        { withCredentials: true }
      );
      if (res.data?.success) {
        toast.success("Signed in to VCart Admin");
        setIsAdmin(true);
        setAdminEmail(loginEmail);
        setLoginPassword("");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid admin credentials");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleAdminLogout = async () => {
    try {
      await axios.post(`${serverUrl}/api/auth/adminLogout`, {}, { withCredentials: true });
    } catch {
      // ignore
    }
    setIsAdmin(false);
    setAdminEmail("");
    setRemoteOrders([]);
    toast.info("Signed out of Admin");
  };

  const allOrders = useMemo(() => {
    const map = new Map();
    [...localOrders, ...remoteOrders].forEach((o) => {
      if (o?._id) map.set(o._id, o);
    });
    return [...map.values()].sort(
      (a, b) =>
        new Date(b.date || b.createdAt || 0).getTime() -
        new Date(a.date || a.createdAt || 0).getTime()
    );
  }, [localOrders, remoteOrders]);

  const filteredOrders = useMemo(() => {
    return allOrders.filter((order) => {
      const matchesStatus =
        statusFilter === "All" ||
        (order.status || "Order Placed").toLowerCase() === statusFilter.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesStatus;
      const addr = order.address || {};
      const fullName = `${addr.firstName || ""} ${addr.lastName || ""}`.toLowerCase();
      return (
        matchesStatus &&
        (order._id?.toLowerCase().includes(q) ||
          fullName.includes(q) ||
          addr.email?.toLowerCase().includes(q) ||
          addr.city?.toLowerCase().includes(q))
      );
    });
  }, [allOrders, statusFilter, searchQuery]);

  const usersList = useMemo(() => {
    const usersMap = new Map();
    if (userdata?.email) {
      usersMap.set(userdata.email, {
        name: userdata.name || "Registered User",
        email: userdata.email,
        phone: userdata.phone || "—",
        location: "Active Account",
        ordersCount: 0,
        totalSpent: 0,
      });
    }

    allOrders.forEach((order) => {
      const addr = order.address || {};
      const key = addr.email || addr.phone || order._id;
      const existing = usersMap.get(key) || {
        name: `${addr.firstName || "Guest"} ${addr.lastName || "Customer"}`.trim(),
        email: addr.email || "—",
        phone: addr.phone || "—",
        location: [addr.city, addr.state, addr.country].filter(Boolean).join(", ") || "—",
        ordersCount: 0,
        totalSpent: 0,
      };
      existing.ordersCount += 1;
      existing.totalSpent += Number(order.amount || 0);
      usersMap.set(key, existing);
    });

    return [...usersMap.values()];
  }, [allOrders, userdata]);

  const totalRevenue = allOrders.reduce((sum, o) => sum + Number(o.amount || 0), 0);
  const deliveredCount = allOrders.filter(
    (o) => (o.status || "").toLowerCase() === "delivered"
  ).length;

  const handleStatusChange = async (order, nextStatus) => {
    const isLocal = localOrders.some((lo) => lo._id === order._id);
    if (isLocal) {
      updateLocalOrderStatus(order._id, nextStatus);
      if (selectedOrder?._id === order._id) {
        setSelectedOrder({ ...order, status: nextStatus });
      }
      return;
    }

    try {
      const res = await axios.put(
        `${serverUrl}/api/order/status`,
        { orderId: order._id, status: nextStatus },
        { withCredentials: true }
      );
      if (res.data?.success) {
        toast.success(`Order updated to ${nextStatus}`);
        fetchBackendOrders();
      }
    } catch {
      toast.error("Could not update backend order status");
    }
  };

  const toggleSize = (sz) => {
    setProdSizes((prev) =>
      prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
    );
  };

  const resetProductForm = () => {
    setEditingProduct(null);
    setProdName("");
    setProdDesc("");
    setProdPrice("");
    setProdCategory("Men");
    setProdSubCategory("Topwear");
    setProdStock("10");
    setProdSizes(["S", "M", "L", "XL"]);
    setProdBestseller(false);
    setProdImages({ image1: null, image2: null, image3: null, image4: null });
  };

  const startEditProduct = (product) => {
    setEditingProduct(product);
    setProdName(product.name || "");
    setProdDesc(product.description || "");
    setProdPrice(String(product.price ?? ""));
    setProdCategory(product.category || "Men");
    setProdSubCategory(product.subCategory || "Topwear");
    setProdStock(String(product.stock ?? 10));
    setProdSizes(Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ["S", "M", "L"]);
    setProdBestseller(Boolean(product.bestseller));
    setProdImages({ image1: null, image2: null, image3: null, image4: null });
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct && !prodImages.image1) {
      toast.warning("Please select at least the main product image (Image 1)");
      return;
    }
    setAddingProduct(true);
    try {
      const fd = new FormData();
      fd.append("name", prodName);
      fd.append("description", prodDesc);
      fd.append("price", prodPrice);
      fd.append("category", prodCategory);
      fd.append("subCategory", prodSubCategory);
      fd.append("stock", prodStock);
      fd.append("sizes", JSON.stringify(prodSizes));
      fd.append("bestseller", String(prodBestseller));
      ["image1", "image2", "image3", "image4"].forEach((key) => {
        if (prodImages[key]) fd.append(key, prodImages[key]);
      });

      if (editingProduct) {
        const res = await axios.patch(
          `${serverUrl}/api/product/pUpdate/${editingProduct._id}`,
          fd,
          { withCredentials: true, headers: { "Content-Type": "multipart/form-data" } }
        );
        if (res.data?.success || res.status === 200) {
          toast.success("Product details updated!");
          resetProductForm();
          getProducts();
        }
      } else {
        const res = await axios.post(`${serverUrl}/api/product/add`, fd, {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (res.data?.success || res.status === 201 || res.data?._id) {
          toast.success("Product added!");
          resetProductForm();
          getProducts();
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save product");
    } finally {
      setAddingProduct(false);
    }
  };

  const handleQuickStockIncrease = async (product, delta = 5) => {
    try {
      const nextStock = Math.max(0, Number(product.stock || 0) + delta);
      const fd = new FormData();
      fd.append("stock", String(nextStock));
      const res = await axios.patch(`${serverUrl}/api/product/pUpdate/${product._id}`, fd, {
        withCredentials: true,
      });
      if (res.data?.success || res.status === 200) {
        toast.success(`${product.name} stock updated to ${nextStock}`);
        getProducts();
      }
    } catch {
      toast.error("Failed to update stock");
    }
  };

  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`Remove "${product.name}" from the catalog?`)) return;
    try {
      await axios.delete(`${serverUrl}/api/product/deleteP/${product._id}`, {
        withCredentials: true,
      });
      toast.success("Product removed");
      if (editingProduct?._id === product._id) resetProductForm();
      getProducts();
    } catch {
      toast.error("Failed to delete product");
    }
  };

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.subCategory?.toLowerCase().includes(q)
    );
  }, [products, productSearch]);

  const toggleTheme = () => {
    if (bgColor === "#ffffff") {
      setBgColor("#0f2027");
      setNavColor("#0f2027");
    } else {
      setBgColor("#ffffff");
      setNavColor("#ffffff");
    }
  };

  return (
    <div className="vc-admin-shell">
      {/* Standalone Admin Header */}
      <header className="vc-admin-header">
        <div className="container vc-admin-header-inner">
          <div className="vc-admin-brand">
            <span>VCart</span>
            <span className="vc-admin-badge">ADMIN PORTAL</span>
            {isAdmin && adminEmail && (
              <small className="vc-admin-muted d-none d-sm-inline" style={{ fontSize: "0.78rem" }}>
                {adminEmail}
              </small>
            )}
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {bgColor === "#ffffff" ? "🌙 Dark" : "☀️ Light"}
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
              onClick={() => navigate("/")}
            >
              <FaArrowLeft size={12} /> Back to Store
            </button>
            {isAdmin && (
              <>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
                  onClick={() => {
                    fetchBackendOrders();
                    getProducts();
                  }}
                >
                  <FaSyncAlt className={refreshing ? "fa-spin" : ""} size={12} /> Refresh
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger d-inline-flex align-items-center gap-1"
                  onClick={handleAdminLogout}
                >
                  <FaSignOutAlt size={12} /> Logout
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Auth Loading */}
      {checkingAuth ? (
        <div className="vc-admin-login-wrap">
          <div className="vc-admin-login-card text-center">
            <div className="spinner-border text-danger mb-3" role="status" />
            <p className="m-0 vc-admin-muted">Checking admin session...</p>
          </div>
        </div>
      ) : !isAdmin ? (
        /* Dedicated Admin Login Gate */
        <div className="vc-admin-login-wrap">
          <div className="vc-admin-login-card">
            <div className="vc-admin-lock">
              <FaLock size={20} />
            </div>
            <h3 className="fw-bold mb-1">VCart Admin Sign In</h3>
            <p className="vc-admin-muted mb-4" style={{ fontSize: "0.88rem" }}>
              Sign in with your store administrator credentials to manage orders, products, and customers.
            </p>

            <form onSubmit={handleAdminLogin} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold" style={{ fontSize: "0.82rem" }}>
                  Admin Email
                </label>
                <input
                  type="email"
                  className="form-control vc-admin-input"
                  placeholder="admin@vcart.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="form-label fw-semibold" style={{ fontSize: "0.82rem" }}>
                  Admin Password
                </label>
                <input
                  type="password"
                  className="form-control vc-admin-input"
                  placeholder="Enter admin password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loggingIn}
                className="btn btn-danger fw-bold py-2 mt-1"
                style={{ borderRadius: "10px" }}
              >
                {loggingIn ? "Signing in..." : "Sign In to Admin"}
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* Authenticated Admin Dashboard */
        <main className="container py-4">
          {/* KPI Summary Cards */}
          <div className="row g-3 mb-4">
            <div className="col-6 col-lg-3">
              <div className="vc-admin-card h-100">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <small className="vc-admin-muted">Total Orders</small>
                  <FaBoxOpen color="#e63946" />
                </div>
                <h3 className="fw-bold m-0">{allOrders.length}</h3>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="vc-admin-card h-100">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <small className="vc-admin-muted">Total Revenue</small>
                  <FaMoneyBillWave color="#16a34a" />
                </div>
                <h3 className="fw-bold m-0">
                  {currency}
                  {totalRevenue.toLocaleString("en-IN")}
                </h3>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="vc-admin-card h-100">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <small className="vc-admin-muted">Products</small>
                  <FaShippingFast color="#f59e0b" />
                </div>
                <h3 className="fw-bold m-0">{products.length}</h3>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="vc-admin-card h-100">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <small className="vc-admin-muted">Delivered</small>
                  <FaCheckCircle color="#2563eb" />
                </div>
                <h3 className="fw-bold m-0">{deliveredCount}</h3>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="vc-admin-tabs mb-4">
            <button
              type="button"
              className={`btn btn-sm ${activeTab === "orders" ? "btn-danger" : "btn-outline-secondary"}`}
              onClick={() => setActiveTab("orders")}
            >
              Orders ({allOrders.length})
            </button>
            <button
              type="button"
              className={`btn btn-sm ${activeTab === "products" ? "btn-danger" : "btn-outline-secondary"}`}
              onClick={() => setActiveTab("products")}
            >
              Products ({products.length})
            </button>
            <button
              type="button"
              className={`btn btn-sm d-inline-flex align-items-center gap-1 ${
                activeTab === "users" ? "btn-danger" : "btn-outline-secondary"
              }`}
              onClick={() => setActiveTab("users")}
            >
              <FaUsers /> Customers ({usersList.length})
            </button>
          </div>

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <div className="vc-admin-card">
              <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
                <input
                  type="search"
                  className="form-control vc-admin-input"
                  style={{ maxWidth: "340px" }}
                  placeholder="Search order ID, customer, email, city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="d-flex flex-wrap gap-1">
                  {["All", ...ORDER_STATUSES].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`vc-pill-filter ${statusFilter === st ? "is-active" : ""}`}
                      onClick={() => setStatusFilter(st)}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="text-center py-5">
                  <p className="vc-admin-muted m-0">No orders match the selected filters.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle mb-0" style={{ color: "inherit" }}>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((order) => (
                        <tr key={order._id}>
                          <td>
                            <strong style={{ fontSize: "0.85rem" }}>{order._id}</strong>
                            <div className="vc-admin-muted" style={{ fontSize: "0.75rem" }}>
                              {new Date(order.date || order.createdAt || Date.now()).toLocaleDateString()}
                            </div>
                          </td>
                          <td>
                            <div className="fw-semibold" style={{ fontSize: "0.88rem" }}>
                              {order.address?.firstName} {order.address?.lastName}
                            </div>
                            <div className="vc-admin-muted" style={{ fontSize: "0.76rem" }}>
                              {order.address?.city || "—"}
                            </div>
                          </td>
                          <td>{order.items?.length || 0}</td>
                          <td className="fw-bold" style={{ color: "#e63946" }}>
                            {currency}
                            {order.amount}
                          </td>
                          <td style={{ fontSize: "0.82rem" }}>{order.paymentMethod || "COD"}</td>
                          <td>
                            <select
                              className="form-select form-select-sm vc-admin-select"
                              style={{ minWidth: "155px" }}
                              value={order.status || "Order Placed"}
                              onChange={(e) => handleStatusChange(order, e.target.value)}
                            >
                              {ORDER_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
                              onClick={() => setSelectedOrder(order)}
                            >
                              <FaEye /> View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === "products" && (
            <div className="row g-4">
              <div className="col-12 col-lg-5">
                <div className="vc-admin-card">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="fw-bold m-0 d-flex align-items-center gap-2">
                      {editingProduct ? <FaEdit color="#e63946" /> : <FaPlus color="#e63946" />}
                      {editingProduct ? "Edit Product Details" : "Add New Product"}
                    </h5>
                    {editingProduct && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        onClick={resetProductForm}
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                  <form onSubmit={handleSaveProduct} className="d-flex flex-column gap-3">
                    <input
                      className="form-control vc-admin-input"
                      placeholder="Product Name *"
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      required
                    />
                    <textarea
                      className="form-control vc-admin-input"
                      rows={3}
                      placeholder="Detailed product description *"
                      value={prodDesc}
                      onChange={(e) => setProdDesc(e.target.value)}
                      required
                    />
                    <div className="row g-2">
                      <div className="col-6">
                        <label className="form-label mb-1" style={{ fontSize: "0.75rem" }}>
                          Price (₹) *
                        </label>
                        <input
                          type="number"
                          className="form-control vc-admin-input"
                          placeholder="Price (₹) *"
                          value={prodPrice}
                          onChange={(e) => setProdPrice(e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-6">
                        <label className="form-label mb-1" style={{ fontSize: "0.75rem" }}>
                          Stock Quantity *
                        </label>
                        <input
                          type="number"
                          min="0"
                          className="form-control vc-admin-input"
                          placeholder="Stock *"
                          value={prodStock}
                          onChange={(e) => setProdStock(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="row g-2">
                      <div className="col-6">
                        <select
                          className="form-select vc-admin-select"
                          value={prodCategory}
                          onChange={(e) => setProdCategory(e.target.value)}
                        >
                          <option value="Men">Men</option>
                          <option value="Women">Women</option>
                          <option value="Kids">Kids</option>
                        </select>
                      </div>
                      <div className="col-6">
                        <select
                          className="form-select vc-admin-select"
                          value={prodSubCategory}
                          onChange={(e) => setProdSubCategory(e.target.value)}
                        >
                          <option value="Topwear">Topwear</option>
                          <option value="Bottomwear">Bottomwear</option>
                          <option value="Winterwear">Winterwear</option>
                          <option value="Summerwear">Summerwear</option>
                        </select>
                      </div>
                    </div>
                    <div className="d-flex flex-wrap gap-2 align-items-center">
                      <small className="vc-admin-muted me-1">Sizes:</small>
                      {["S", "M", "L", "XL", "XXL"].map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          className={`vc-pill-filter ${prodSizes.includes(sz) ? "is-active" : ""}`}
                          onClick={() => toggleSize(sz)}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                    <label className="d-flex align-items-center gap-2" style={{ fontSize: "0.86rem" }}>
                      <input
                        type="checkbox"
                        checked={prodBestseller}
                        onChange={(e) => setProdBestseller(e.target.checked)}
                      />
                      <span>Mark as Bestseller</span>
                    </label>
                    <div className="row g-2">
                      {["image1", "image2", "image3", "image4"].map((key, idx) => (
                        <div key={key} className="col-6">
                          <label className="form-label mb-1" style={{ fontSize: "0.72rem" }}>
                            {idx === 0
                              ? editingProduct
                                ? "Replace Main Image"
                                : "Main Image *"
                              : `Gallery Image ${idx + 1}`}
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            className="form-control form-control-sm vc-admin-input"
                            onChange={(e) =>
                              setProdImages((prev) => ({
                                ...prev,
                                [key]: e.target.files?.[0] || null,
                              }))
                            }
                            required={!editingProduct && idx === 0}
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      type="submit"
                      disabled={addingProduct}
                      className="btn btn-danger fw-bold"
                    >
                      {addingProduct
                        ? "Saving..."
                        : editingProduct
                          ? "Save Product Changes"
                          : "Add Product"}
                    </button>
                  </form>
                </div>
              </div>

              <div className="col-12 col-lg-7">
                <div className="vc-admin-card">
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                    <h5 className="fw-bold m-0">Catalog ({filteredProducts.length})</h5>
                    <input
                      type="search"
                      className="form-control form-control-sm vc-admin-input"
                      style={{ maxWidth: "230px" }}
                      placeholder="Search products..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                    />
                  </div>
                  <div className="table-responsive" style={{ maxHeight: "560px" }}>
                    <table className="table align-middle mb-0" style={{ color: "inherit" }}>
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Category</th>
                          <th>Price</th>
                          <th>Stock</th>
                          <th className="text-end">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((p) => (
                          <tr key={p._id}>
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <img
                                  src={Array.isArray(p.image) ? p.image[0] : p.image}
                                  alt={p.name}
                                  style={{
                                    width: "40px",
                                    height: "46px",
                                    objectFit: "cover",
                                    borderRadius: "6px",
                                  }}
                                />
                                <div>
                                  <div className="fw-semibold" style={{ fontSize: "0.86rem" }}>
                                    {p.name}
                                  </div>
                                  <small className="vc-admin-muted" style={{ fontSize: "0.72rem" }}>
                                    {p.subCategory}
                                  </small>
                                </div>
                              </div>
                            </td>
                            <td style={{ fontSize: "0.82rem" }}>{p.category}</td>
                            <td className="fw-bold" style={{ color: "#e63946" }}>
                              {currency}
                              {p.price}
                            </td>
                            <td>
                              <div className="d-inline-flex align-items-center gap-1">
                                <span className="fw-semibold">{p.stock ?? 0}</span>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-success py-0 px-1"
                                  style={{ fontSize: "0.72rem" }}
                                  onClick={() => handleQuickStockIncrease(p, 5)}
                                  title="Increase stock by 5"
                                >
                                  +5
                                </button>
                              </div>
                            </td>
                            <td className="text-end">
                              <div className="d-inline-flex gap-1">
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-secondary"
                                  onClick={() => startEditProduct(p)}
                                  aria-label={`Edit ${p.name}`}
                                  title="Edit product details"
                                >
                                  <FaEdit size={12} />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() => handleDeleteProduct(p)}
                                  aria-label={`Delete ${p.name}`}
                                  title="Remove product"
                                >
                                  <FaTrash size={12} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CUSTOMERS TAB */}
          {activeTab === "users" && (
            <div className="vc-admin-card">
              <h5 className="fw-bold mb-3">Customers &amp; Registered Users</h5>
              <div className="table-responsive">
                <table className="table align-middle mb-0" style={{ color: "inherit" }}>
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Location</th>
                      <th>Orders</th>
                      <th>Total Spent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.map((u, idx) => (
                      <tr key={idx}>
                        <td className="fw-semibold">{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.phone}</td>
                        <td>{u.location}</td>
                        <td>{u.ordersCount}</td>
                        <td className="fw-bold" style={{ color: "#e63946" }}>
                          {currency}
                          {u.totalSpent}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div
          className="vc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedOrder(null)}
        >
          <div className="vc-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <span className="vc-modal-kicker">Order Details</span>
                <h4 className="fw-bold m-0">{selectedOrder._id}</h4>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </button>
            </div>
            <p className="mb-2">
              <strong>Customer:</strong> {selectedOrder.address?.firstName}{" "}
              {selectedOrder.address?.lastName} ({selectedOrder.address?.email})
            </p>
            <p className="mb-3">
              <strong>Address:</strong> {selectedOrder.address?.street},{" "}
              {selectedOrder.address?.city}, {selectedOrder.address?.state} -{" "}
              {selectedOrder.address?.pincode}
            </p>
            <div className="d-flex flex-column gap-2 mb-3">
              {(selectedOrder.items || []).map((item, i) => (
                <div
                  key={i}
                  className="d-flex justify-content-between align-items-center p-2 rounded-3"
                  style={{ border: "1px solid rgba(128,128,128,0.2)" }}
                >
                  <span>
                    {item.name} (Size {item.size}) × {item.quantity}
                  </span>
                  <strong>
                    {currency}
                    {item.price * item.quantity}
                  </strong>
                </div>
              ))}
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <span>Status: {selectedOrder.status || "Order Placed"}</span>
              <strong style={{ fontSize: "1.15rem", color: "#e63946" }}>
                Total: {currency}
                {selectedOrder.amount}
              </strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
