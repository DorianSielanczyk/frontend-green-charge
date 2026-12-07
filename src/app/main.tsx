import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../styles/index.css";
import { App } from "./app";
import "../shared/lib/i18n";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
