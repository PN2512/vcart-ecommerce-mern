import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import axios from "axios";
import { toast } from "react-toastify";
import { FALLBACK_PRODUCTS } from "../data/fallbackProducts";

const ShopDataContext = createContext();

export const FREE_SHIPPING_THRESHOLD = 999;

const PROMO_CODES = {
  VCART10: { type: "percent", value: 10, label: "10% OFF" },
  SAVE200: { type: "flat", value: 200, minSubtotal: 1499, label: "₹200 OFF (orders ₹1,499+)" },
  FREESHIP: { type: "freeship", value: 0, label: "Free Shipping" },
};

const ShopContext = ({ children }) => {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [currentProducts, setCurrentProducts] = useState(FALLBACK_PRODUCTS);
  const [usingFallbackCatalog, setUsingFallbackCatalog] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem("wishlist");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    return localStorage.getItem("appliedCoupon") || "";
  });

  const [localOrders, setLocalOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("vcart_local_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { serverUrl } = useContext(AuthContext);

  const currency = "₹";
  const base_delivery_fee = 65;

  const getProducts = useCallback(async () => {
    if (!serverUrl) return;
    try {
      const result = await axios.get(`${serverUrl}/api/product/getP`, {
        withCredentials: true,
        timeout: 4000,
      });
      const data = result.data?.products || result.data?.data || result.data;
      if (Array.isArray(data) && data.length > 0) {
        setProducts(data);
        setUsingFallbackCatalog(false);
      }
    } catch {
      // Keep fallback catalog silently when backend is offline
      setUsingFallbackCatalog(true);
    }
  }, [serverUrl]);

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("appliedCoupon", appliedCoupon);
    } else {
      localStorage.removeItem("appliedCoupon");
    }
  }, [appliedCoupon]);

  useEffect(() => {
    localStorage.setItem("vcart_local_orders", JSON.stringify(localOrders));
  }, [localOrders]);

  const addToCart = (product, selectedSize, qty = 1) => {
    const resolvedSize = selectedSize || product?.sizes?.[0] || "M";
    if (!resolvedSize) {
      toast.warning("Please select a size first!");
      return false;
    }

    let added = false;
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item._id === product._id && item.size === resolvedSize
      );
      if (existing) {
        const nextQty = Math.min(existing.quantity + qty, product.stock || 99);
        added = true;
        return prevCart.map((item) =>
          item._id === product._id && item.size === resolvedSize
            ? { ...item, quantity: nextQty }
            : item
        );
      }
      added = true;
      return [...prevCart, { ...product, size: resolvedSize, quantity: qty }];
    });

    if (added) {
      toast.success(`${product.name} (${resolvedSize}) added to cart`);
    }
    return added;
  };

  const removeFromCart = (id, size) => {
    setCart((prev) => prev.filter((item) => !(item._id === id && item.size === size)));
  };

  const updateQuantity = (id, size, change) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item._id === id && item.size === size) {
          const newQty = item.quantity + change;
          if (newQty < 1) return item;
          if (item.stock && newQty > item.stock) {
            toast.warning("Maximum stock reached");
            return item;
          }
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon("");
    localStorage.removeItem("cart");
    localStorage.removeItem("appliedCoupon");
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const getCartAmount = () => cartSubtotal;

  const couponInfo = appliedCoupon ? PROMO_CODES[appliedCoupon] : null;
  let discountAmount = 0;
  if (couponInfo && cartSubtotal > 0) {
    if (couponInfo.type === "percent") {
      discountAmount = Math.round((cartSubtotal * couponInfo.value) / 100);
    } else if (couponInfo.type === "flat") {
      if (!couponInfo.minSubtotal || cartSubtotal >= couponInfo.minSubtotal) {
        discountAmount = couponInfo.value;
      }
    }
  }

  const isFreeShipping =
    cartSubtotal === 0 ||
    cartSubtotal >= FREE_SHIPPING_THRESHOLD ||
    couponInfo?.type === "freeship";
  const delivery_fee = isFreeShipping ? 0 : base_delivery_fee;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount) + delivery_fee;

  const applyCoupon = (rawCode) => {
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) {
      toast.warning("Enter a promo code");
      return false;
    }
    const promo = PROMO_CODES[code];
    if (!promo) {
      toast.error("Invalid promo code. Try VCART10, SAVE200, or FREESHIP");
      return false;
    }
    if (promo.minSubtotal && cartSubtotal < promo.minSubtotal) {
      toast.warning(`Code ${code} requires a minimum order of ${currency}${promo.minSubtotal}`);
      return false;
    }
    setAppliedCoupon(code);
    toast.success(`Promo code ${code} applied (${promo.label})`);
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon("");
    toast.info("Promo code removed");
  };

  const addLocalOrder = (orderData) => {
    const newOrder = {
      _id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      status: "Order Placed",
      createdAt: new Date().toISOString(),
      ...orderData,
    };
    setLocalOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateLocalOrderStatus = (orderId, nextStatus) => {
    setLocalOrders((prev) =>
      prev.map((order) =>
        order._id === orderId ? { ...order, status: nextStatus, updatedAt: new Date().toISOString() } : order
      )
    );
    toast.success(`Order ${orderId} updated to ${nextStatus}`);
  };

  const addToWishlist = (product) => {
    const exists = wishlist.find((item) => item._id === product._id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item._id !== product._id));
      toast.info("Removed from wishlist");
      return;
    }
    setWishlist((prev) => [...prev, product]);
    toast.success("Saved to wishlist");
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item._id !== id));
  };

  const isWishlisted = (id) => wishlist.some((item) => item._id === id);

  const value = {
    products,
    currentProducts,
    setCurrentProducts,
    usingFallbackCatalog,
    currency,
    delivery_fee,
    base_delivery_fee,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    getProducts,

    cart,
    cartItems: cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartSubtotal,
    discountAmount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    cartTotal,
    getCartAmount,
    clearCart,

    localOrders,
    addLocalOrder,
    updateLocalOrderStatus,

    wishlist,
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
    wishlistCount: wishlist.length,

    quickViewProduct,
    openQuickView: (product) => setQuickViewProduct(product),
    closeQuickView: () => setQuickViewProduct(null),
    cartDrawerOpen,
    setCartDrawerOpen,
  };

  return <ShopDataContext.Provider value={value}>{children}</ShopDataContext.Provider>;
};

export default ShopContext;
export { ShopDataContext };
