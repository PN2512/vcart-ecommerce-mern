import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../assets/newZoro.png";
import "./Registration.css";
import { AuthContext } from "../context/authContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/Firebase";
import { UserDataContext } from "../context/userContext";
import "../Pages/Login.css"

const Login = () => {
  const {getcurrentUser}=useContext(UserDataContext)
  const navigate = useNavigate();
  const { serverUrl } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter a valid Email";

    if (!formData.password.trim()) newErrors.password = "Password is required";
    else if (formData.password.length < 8) newErrors.password = "Password must be at least 8 characters";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      for (let key in validationErrors) {
        toast.error(validationErrors[key], { autoClose: 3000 });
      }
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${serverUrl}/api/auth/login`,
        formData,
        { withCredentials: true }
      );
      console.log(response.data);
      getcurrentUser();
      navigate("/")
      

      toast.success(`Welcome back! 🎉`, { autoClose: 4000 });
      setTimeout(() => navigate("/"), 2000); // Redirect to home after login

    } catch (error) {
      const msg = error.response?.data?.massage || "Login Failed ❌"; // match your backend typo if exists
      toast.error(msg, { autoClose: 4000 });
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async () => {
    if (!auth || !provider) {
      toast.info("Google Sign-In is not configured yet. Please sign in with email & password.");
      return;
    }
    try {
      const response = await signInWithPopup(auth, provider);
      let user = response.user;
      let name = user.displayName;
      let email = user.email;

      await axios.post(
        `${serverUrl}/api/auth/googleSignin`,
        { name, email },
        { withCredentials: true }
      );
       getcurrentUser();
      navigate("/")

      toast.success(`Welcome ${name}, signed in with Google! 🎉`, { autoClose: 4000 });
      setTimeout(() => navigate("/"), 2000);

    } catch (error) {
      console.log(`Google Error ${error}`);
      toast.error("Google Sign-in Failed ❌", { autoClose: 3000 });
    }
  };

  return (
    <>
      <ToastContainer position="top-right" />

      

      <div className="main-bg">
        <div className="signup-card">
          <h4 className="title">Login</h4>
          <p className="subtitle">Welcome back! Please login to continue</p>

          <button type="button" className="google-btn" onClick={googleLogin}>
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt="Google logo"
            />
            Continue with Google
          </button>

          <div className="divider">OR</div>

          <form onSubmit={handleSubmit} noValidate>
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
                  placeholder="Password"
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
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="login-text">
            Don't have an account?
            <span onClick={() => navigate("/registeration")}> Register</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;