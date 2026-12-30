import React, { useState, useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Registration.css";
import { AuthContext } from "../context/authContext";
import { toast } from "react-toastify";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/Firebase";
import { UserDataContext } from "../context/userContext";

const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  "277186421866-vb7lp7c573v21fm034diei1750vdjlob.apps.googleusercontent.com";

const decodeJwtPayload = (token) => {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
  return JSON.parse(jsonPayload);
};

const Registration = () => {
  const navigate = useNavigate();
  const { serverUrl } = useContext(AuthContext);
  const { getcurrentUser } = useContext(UserDataContext);
  const googleBtnRef = useRef(null);
  const gsiInitialized = useRef(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const completeGoogleBackendSignup = async (name, email) => {
    await axios.post(
      `${serverUrl}/api/auth/googleSignin`,
      { name, email },
      { withCredentials: true }
    );
    await getcurrentUser();
    toast.success(`Welcome ${name || ""}, signed in with Google!`, { autoClose: 3000 });
    navigate("/");
  };

  useEffect(() => {
    if (auth && provider) return;
    const initGsi = () => {
      if (!window.google?.accounts?.id || gsiInitialized.current || !googleBtnRef.current) {
        return false;
      }
      gsiInitialized.current = true;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          try {
            const payload = decodeJwtPayload(response.credential);
            await completeGoogleBackendSignup(payload.name, payload.email);
          } catch {
            toast.error("Google Sign-up Failed", { autoClose: 3000 });
          }
        },
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: "outline",
        size: "large",
        width: 340,
        text: "signup_with",
        shape: "pill",
      });
      return true;
    };

    if (!initGsi()) {
      const timer = setInterval(() => {
        if (initGsi()) clearInterval(timer);
      }, 300);
      return () => clearInterval(timer);
    }
  }, [serverUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter Valid Email";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    else if (formData.password.length < 8)
      newErrors.password = "Password must be at least 8 characters";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      for (const key in validationErrors) {
        toast.error(validationErrors[key], { autoClose: 3000 });
      }
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        `${serverUrl}/api/auth/registeration`,
        {
          name: formData.fullName,
          email: formData.email,
          password: formData.password,
        },
        { withCredentials: true }
      );
      await getcurrentUser();
      toast.success(`Welcome ${formData.fullName}, account created!`, { autoClose: 3000 });
      navigate("/");
    } catch (error) {
      const msg = error.response?.data?.massage || error.response?.data?.message;
      if (msg) {
        toast.error(msg, { autoClose: 4000 });
        if (msg.toLowerCase().includes("already exits")) {
          setTimeout(() => navigate("/login"), 2000);
        }
      } else {
        toast.error("Registration Failed", { autoClose: 4000 });
      }
    } finally {
      setLoading(false);
    }
  };

  const googleSignup = async () => {
    if (auth && provider) {
      try {
        const response = await signInWithPopup(auth, provider);
        await completeGoogleBackendSignup(response.user.displayName, response.user.email);
      } catch {
        toast.error("Google Sign-in Failed", { autoClose: 3000 });
      }
      return;
    }

    if (window.google?.accounts?.id) {
      window.google.accounts.id.prompt();
    } else {
      toast.info("Google Sign-In is loading. Please try again in a moment.");
    }
  };

  return (
    <div className="main-bg">
      <div className="signup-card">
        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            className="auth-tab-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
          <button type="button" className="auth-tab-btn is-active">
            Sign Up
          </button>
        </div>

        <h4 className="title">Create Account</h4>
        <p className="subtitle">Join VCart and start shopping</p>

        {auth && provider ? (
          <button type="button" className="google-btn" onClick={googleSignup}>
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt="Google logo"
            />
            Continue with Google
          </button>
        ) : (
          <div className="d-flex justify-content-center mb-2">
            <div ref={googleBtnRef} />
          </div>
        )}

        <div className="divider">OR</div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="input-group-custom">
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
            />
            {errors.fullName && <span className="error-text">{errors.fullName}</span>}
          </div>

          <div className="input-group-custom">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="input-group-custom">
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password (min 8 chars)"
              />
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="login-text">
          Already have an account?
          <span onClick={() => navigate("/login")}> Login</span>
        </p>

        <button type="button" className="back-store-link" onClick={() => navigate("/")}>
          ← Back to VCart Store
        </button>
      </div>
    </div>
  );
};

export default Registration;
