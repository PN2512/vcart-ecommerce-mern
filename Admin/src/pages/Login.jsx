import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/lightLogo.png"
import  "../pages/Login.css"
import axios from "axios"
import { adminDataContext  } from "../context/Admincontext";
import { AuthDataContext } from "../context/Authcontext";
const Login = () => {
  const navigate = useNavigate();
  const {admindata,getadmin}=useContext(adminDataContext)


  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  let {serverUrl}=useContext(AuthDataContext)

  const adminLogin = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const result = await axios.post(
      `${serverUrl}/api/auth/adminlogin`,
      { email, password },
      { withCredentials: true }
    );

    console.log(result.data);

    if (result.data.success) {
      getadmin()
      navigate("/"); // redirect after login
    }

    setEmail("");
    setPassword("");
    setLoading(false);

  } catch (error) {
    setLoading(false);
    console.log("Full Error:", error);
    console.log("Backend Response:", error.response?.data);

    alert(error.response?.data?.message || "Login failed"); // show error to user
  }
};

  return (
    <>
      <div className="top-nav">
        <div className="brand" onClick={() => navigate("/")}>
          <img src={logo} alt="logo" className="img-logo" />
        </div>
      </div>

      <div className="main-bg">
        <div className="signup-card">
          <h4 className="title">Admin Login</h4>
          <p className="subtitle">
            Welcome to Zoro! Apply for admin login
          </p>

          <form onSubmit={adminLogin}>
            <div className="input-group-custom">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                name="name"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group-custom">
              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
               name="password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="register-btn"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;