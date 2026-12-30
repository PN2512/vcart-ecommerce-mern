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

const Registration = () => {
  const navigate = useNavigate();
  const { serverUrl } = useContext(AuthContext);
const {getcurrentUser}=useContext(UserDataContext)
  const [formData, setFormData] = useState({
    fullName: "",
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
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter Valid Email";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    else if (formData.password.length < 8) newErrors.password = "Enter a Strong PassWord";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    // Show client-side validation errors
    if (Object.keys(validationErrors).length > 0) {
      for (let key in validationErrors) {
        toast.error(validationErrors[key], { autoClose: 3000 });
      }
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${serverUrl}/api/auth/registeration`,
        {
          name: formData.fullName,
          email: formData.email,
          password: formData.password
        },
        { withCredentials: true }
      );
getcurrentUser();
navigate("/")
      // Success
      toast.success(`Dear ${formData.fullName}, your account has been created successfully! 🎉`, { autoClose: 4000 });
      setTimeout(() => navigate("/login"), 4000);

    } catch (error) {
      // Handle backend messages
      const msg = error.response?.data?.massage; // Note: your backend uses "massage"
      if (msg) {
        toast.error(msg, { autoClose: 4000 });

        // If user already exists, redirect to login
        if (msg.toLowerCase().includes("already exits")) {
          setTimeout(() => navigate("/login"), 4000);
        }
      } else {
        toast.error("Registration Failed ❌", { autoClose: 4000 });
      }
    } finally {
      setLoading(false);
    }
  };

  const googleSignup = async () => {
    if (!auth || !provider) {
      toast.info("Google Sign-In is not configured yet. Please register with email & password.");
      return;
    }
    try {
      const response = await signInWithPopup(auth, provider);
      let user = response.user;
      let name = user.displayName;
      let email = user.email;

      const result = await axios.post(
        `${serverUrl}/api/auth/googleSignin`,
        { name, email },
        { withCredentials: true }
      );
     await getcurrentUser();
navigate("/")

      toast.success(`Welcome ${name}, signed in with Google! 🎉`, { autoClose: 4000 });

    // Redirect to homepage after successful login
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
          <h4 className="title">Create Account</h4>
          <p className="subtitle">Start your journey with us</p>

          <button type="button" className="google-btn" onClick={googleSignup}>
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
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          <p className="login-text">
            Already have an account?
            <span onClick={() => navigate("/login")}> Login</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Registration;