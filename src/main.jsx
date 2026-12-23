import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./style.css";
import "./portfolio.css";

hydrateRoot(
  document.getElementById("root"),
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  });
}
