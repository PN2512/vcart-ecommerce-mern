import React, { useContext, useRef, useState } from "react";
import ai from "../assets/Collection/Ai_bot_.png";
import "./Ai.css";
import { ShopDataContext } from "../context/ShopContext";
import { ThemeContext } from "../context/themeContext";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import open from "../assets/Collection/Ai.mp3";

function Ai() {
  const { products, addToCart, applyCoupon, setCartDrawerOpen } = useContext(ShopDataContext);
  const { bgColor, setBgColor, setNavColor } = useContext(ThemeContext);
  const { serverUrl } = useContext(AuthContext);
  const navigate = useNavigate();

  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const speak = (message) => {
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(message);
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // ignore speech synthesis errors
    }
  };

  const runCommand = (rawText) => {
    const transcript = (rawText || "").trim().toLowerCase();
    if (!transcript) return;

    if (
      transcript.includes("home") ||
      transcript.includes("main page") ||
      transcript.includes("landing")
    ) {
      speak("Opening home page");
      navigate("/");
    } else if (transcript.includes("men") && !transcript.includes("women")) {
      speak("Opening men's collection");
      navigate("/collection?category=Men");
    } else if (transcript.includes("women")) {
      speak("Opening women's collection");
      navigate("/collection?category=Women");
    } else if (transcript.includes("kid")) {
      speak("Opening kids' collection");
      navigate("/collection?category=Kids");
    } else if (
      transcript.includes("collection") ||
      transcript.includes("shop") ||
      transcript.includes("products") ||
      transcript.includes("store")
    ) {
      speak("Opening collection page");
      navigate("/collection");
    } else if (transcript.includes("about")) {
      speak("Opening about page");
      navigate("/about");
    } else if (transcript.includes("contact")) {
      speak("Opening contact page");
      navigate("/contact");
    } else if (
      transcript.includes("cart") ||
      transcript.includes("bag") ||
      transcript.includes("kaat") ||
      transcript.includes("card")
    ) {
      speak("Opening your cart");
      setCartDrawerOpen(false);
      navigate("/cart");
    } else if (transcript.includes("wishlist") || transcript.includes("saved")) {
      speak("Opening your wishlist");
      navigate("/wishlist");
    } else if (
      transcript.includes("checkout") ||
      transcript.includes("place order") ||
      transcript.includes("payment") ||
      transcript.includes("pay")
    ) {
      speak("Opening checkout page");
      navigate("/PlaceOrder");
    } else if (transcript.includes("order")) {
      speak("Opening your orders");
      navigate("/order");
    } else if (transcript.includes("admin") || transcript.includes("dashboard")) {
      speak("Opening admin dashboard");
      navigate("/admin");
    } else if (transcript.includes("bestseller") || transcript.includes("best seller")) {
      speak("Opening best sellers");
      navigate("/bestseller");
    } else if (transcript.includes("login") || transcript.includes("sign in")) {
      speak("Opening login page");
      navigate("/login");
    } else if (transcript.includes("register") || transcript.includes("sign up")) {
      speak("Opening registration page");
      navigate("/registeration");
    } else if (transcript.includes("dark")) {
      setBgColor("#0f2027");
      setNavColor("#0f2027");
      speak("Switched to dark mode");
    } else if (transcript.includes("light")) {
      setBgColor("#ffffff");
      setNavColor("#ffffff");
      speak("Switched to light mode");
    } else if (transcript.includes("theme")) {
      const next = bgColor === "#ffffff" ? "#0f2027" : "#ffffff";
      setBgColor(next);
      setNavColor(next);
      speak("Toggled theme");
    } else if (
      transcript.includes("coupon") ||
      transcript.includes("promo") ||
      transcript.includes("discount")
    ) {
      applyCoupon("VCART10");
      speak("Applied promo code VCART10");
    } else if (transcript.startsWith("search ") || transcript.startsWith("find ")) {
      const q = transcript.replace(/^(search|find)\s+/, "").trim();
      if (q) {
        speak(`Searching for ${q}`);
        navigate(`/collection?q=${encodeURIComponent(q)}`);
      }
    } else if (transcript.includes("add") && transcript.includes("cart")) {
      const productName = transcript
        .replace("add", "")
        .replace("to cart", "")
        .replace("cart", "")
        .trim();
      const product = products.find((p) =>
        p.name.toLowerCase().includes(productName.toLowerCase())
      );
      if (product) {
        const size = product.sizes?.[0] || "M";
        addToCart(product, size, 1);
        speak(`${product.name} added to your cart`);
      } else {
        speak(`Sorry, I could not find ${productName}`);
        toast.warning(`Product "${productName}" not found`);
      }
    } else if (transcript.includes("back") || transcript.includes("previous")) {
      speak("Going back");
      navigate(-1);
    } else if (transcript.includes("scroll down")) {
      window.scrollBy({ top: 500, behavior: "smooth" });
    } else if (transcript.includes("scroll up")) {
      window.scrollBy({ top: -500, behavior: "smooth" });
    } else if (transcript.includes("top")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (
      transcript.includes("who developed") ||
      transcript.includes("who created") ||
      transcript.includes("who made")
    ) {
      speak("This website is developed by Vaibhav Deshmukh and Pravin Nagre");
    } else if (transcript.includes("logout") || transcript.includes("sign out")) {
      speak("Logging you out");
      fetch(`${serverUrl}/api/auth/userLogout`, {
        method: "POST",
        credentials: "include",
      }).finally(() => {
        window.location.href = "/login";
      });
    } else {
      speak(`Searching for ${transcript}`);
      navigate(`/collection?q=${encodeURIComponent(transcript)}`);
    }
  };

  const handleRobotClick = async () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error("Speech Recognition is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    // Request microphone access explicitly if needed so browser prompts cleanly
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch {
        toast.error("Microphone permission denied. Please allow microphone access.");
        return;
      }
    }

    try {
      const openingSound = new Audio(open);
      openingSound.play().catch(() => {});
    } catch {
      // ignore audio error
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    setListening(true);
    toast.info("Listening... say a page like 'Open home page' or 'Open cart'", {
      autoClose: 2500,
    });

    recognition.onresult = (e) => {
      setListening(false);
      const transcript = e?.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        toast.success(`Heard: "${transcript}"`, { autoClose: 1800 });
        runCommand(transcript);
      }
    };

    recognition.onerror = (e) => {
      setListening(false);
      if (e.error === "not-allowed") {
        toast.error("Microphone permission denied.");
      } else if (e.error === "no-speech") {
        toast.warning("No speech detected. Click the robot and try again.");
      } else if (e.error === "network") {
        toast.error("Voice recognition needs an internet connection.");
      } else {
        toast.error(`Voice error: ${e.error}`);
      }
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  return (
    <div
      className={`ai-container ${listening ? "is-listening" : ""}`}
      onClick={handleRobotClick}
      title={listening ? "Listening... click to stop" : "Click to speak a voice command"}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleRobotClick();
      }}
      aria-label="Voice navigation assistant"
    >
      <img src={ai} alt="AI Voice Robot" className="ai-image" />
    </div>
  );
}

export default Ai;
