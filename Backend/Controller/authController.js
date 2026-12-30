import User from "../model/usermodel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import { genToken, genToken1 } from "../Config/token.js";

const isProd =
  process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

const getCookieOptions = (maxAgeMs) => ({
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
  path: "/",
  maxAge: maxAgeMs,
});

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  cartData: user.cartData || {},
});

// ================= REGISTER CONTROLLER =================
export const registeration = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ massage: "All fields are required" });
    }

    if (!validator.isEmail(String(email))) {
      return res.status(400).json({ massage: "Enter Valid Email" });
    }

    if (String(password).length < 8) {
      return res.status(400).json({ massage: "Enter a Strong PassWord" });
    }

    const exituser = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (exituser) {
      return res.status(400).json({ massage: "User Already Exits" });
    }

    const hashpassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: String(name).trim(),
      email: String(email).toLowerCase().trim(),
      password: hashpassword,
    });

    const userToken = await genToken(user._id);
    res.cookie("userToken", userToken, getCookieOptions(7 * 24 * 60 * 60 * 1000));

    return res.status(201).json(sanitizeUser(user));
  } catch (error) {
    console.log("registeration Error:", error.message);
    return res.status(500).json({ massage: "Registration failed" });
  }
};

// ================= LOGIN CONTROLLER =================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ massage: "Email and password are required" });
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({ massage: "User not Found" });
    }

    if (!user.password) {
      return res.status(400).json({ massage: "Please sign in with Google" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ massage: "Incorrect Password" });
    }

    const userToken = await genToken(user._id);
    res.cookie("userToken", userToken, getCookieOptions(7 * 24 * 60 * 60 * 1000));

    return res.status(200).json(sanitizeUser(user));
  } catch (error) {
    console.log("Login Error:", error.message);
    return res.status(500).json({ massage: "Login Error" });
  }
};

export const userLogout = async (_req, res) => {
  try {
    res.clearCookie("userToken", {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      path: "/",
    });

    return res.status(200).json({
      message: "User logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Logout failed",
    });
  }
};

export const adminLogout = async (_req, res) => {
  try {
    res.clearCookie("adminToken", {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      path: "/",
    });

    return res.status(200).json({
      message: "Admin logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Admin logout failed",
    });
  }
};

// ================= GOOGLE LOGIN CONTROLLER =================
export const googleSignin = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!email || !validator.isEmail(String(email))) {
      return res.status(400).json({ massage: "Valid email is required" });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      user = await User.create({
        name: name ? String(name).trim() : normalizedEmail.split("@")[0],
        email: normalizedEmail,
      });
    }

    const userToken = await genToken(user._id);
    res.cookie("userToken", userToken, getCookieOptions(24 * 60 * 60 * 1000));

    return res.status(200).json(sanitizeUser(user));
  } catch (error) {
    console.log("Google Login error:", error.message);
    return res.status(500).json({ massage: "Google Login error" });
  }
};

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    if (
      email.trim() === process.env.ADMIN_EMAIL.trim() &&
      password.trim() === process.env.ADMIN_PASSWORD.trim()
    ) {
      const adminToken = await genToken1(email);
      res.cookie("adminToken", adminToken, getCookieOptions(24 * 60 * 60 * 1000));

      return res.status(200).json({
        success: true,
        message: "Admin login successful",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  } catch (error) {
    console.log("Admin login error:", error.message);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
