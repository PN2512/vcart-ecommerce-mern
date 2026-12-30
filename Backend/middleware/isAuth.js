import jwt from "jsonwebtoken";

const isauth = async (req, res, next) => {
  try {
    const token = req.cookies.userToken;
    if (!token) {
      return res.status(401).json({ message: "Authentication required" });
    }
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
    if (!verifyToken?.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    req.userId = verifyToken.userId;
    next();
  } catch (error) {
    console.log("isAuth error:", error.message);
    return res.status(401).json({ message: "Invalid or expired session" });
  }
};

export default isauth;
