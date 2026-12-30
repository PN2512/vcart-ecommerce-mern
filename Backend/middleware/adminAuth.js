import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  try {
    const token = req.cookies.adminToken;
    if (!token) {
      return res.status(401).json({ message: "Not authorized. Login again." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res.status(403).json({ message: "Access denied. Not admin." });
    }

    req.adminEmail = decoded.email;
    next();
  } catch (error) {
    console.log("Admin Auth Error:", error.message);
    return res.status(401).json({ message: "Invalid or expired admin session." });
  }
};

export default adminAuth;
