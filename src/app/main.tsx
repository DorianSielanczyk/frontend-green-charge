import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/index.css";
import "@/shared/lib/i18n";
import { applyTheme, getInitialTheme } from "@/shared/lib/theme";
import { App } from "./app";

applyTheme(getInitialTheme());

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
