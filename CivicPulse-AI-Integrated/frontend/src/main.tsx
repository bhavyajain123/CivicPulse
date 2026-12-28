
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { SERVER_URL } from "./services/api";
import "./styles/globals.css";

// Free hosting sleeps when idle; start waking it as soon as the site opens.
fetch(`${SERVER_URL}/health`, { mode: "no-cors" }).catch(() => {});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
