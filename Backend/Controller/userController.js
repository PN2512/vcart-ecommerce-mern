import User from "../model/usermodel.js";

const getcurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ massage: "User not found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    console.log("getcurrentUser error:", error.message);
    return res.status(500).json({ massage: "Failed to fetch user" });
  }
};

export const getAdmin = async (req, res) => {
  try {
    const adminEmail = req.adminEmail;
    if (!adminEmail) {
      return res.status(404).json({ message: "User not Found" });
    }
    return res.status(200).json({
      email: adminEmail,
      role: "admin",
    });
  } catch (error) {
    console.log("getAdmin error:", error.message);
    return res.status(500).json({ message: "Failed to fetch admin" });
  }
};

export default getcurrentUser;
