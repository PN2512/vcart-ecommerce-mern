import { createContext } from "react";

export const AuthContext = createContext();

const serverUrl =
  import.meta.env.VITE_API_URL ||
  (typeof window !== "undefined" && window.location.hostname === "localhost"
    ? "http://localhost:8000"
    : "https://vcart-ecommerce-backend.vercel.app");

const AuthProvider = ({ children }) => {
  return <AuthContext.Provider value={{ serverUrl }}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
