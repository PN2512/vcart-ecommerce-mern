import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AuthContext from "./context/Authcontext";
import Admincontext from "./context/Admincontext";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-loading-skeleton/dist/skeleton.css';
import { SearchProvider } from "./context/SearchContext.jsx";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthContext>
      <BrowserRouter>
        <Admincontext>
           <SearchProvider>
          <App />
          </SearchProvider>
        </Admincontext>
      </BrowserRouter>
    </AuthContext>
  </React.StrictMode>
);