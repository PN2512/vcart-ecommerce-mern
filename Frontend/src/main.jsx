import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import UserDataProvider from "./context/userContext.jsx";  
import AuthProvider from "./context/authContext.jsx";
import ShopProvider from "./context/ShopContext.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import { ThemeProvider } from "./context/themeContext.jsx";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <UserDataProvider>
        <ThemeProvider>
          <ShopProvider>
            <App />
          </ShopProvider>
        </ThemeProvider>
      </UserDataProvider>
    </AuthProvider>
  </BrowserRouter>
);