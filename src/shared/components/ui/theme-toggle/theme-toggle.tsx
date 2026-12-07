import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  applyTheme,
  getInitialTheme,
  saveTheme,
  type Theme,
} from "../../../lib/theme";
import { Button } from "../button/button";
import styles from "./theme-toggle.module.css";

export function ThemeToggle() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  function handleClick() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    saveTheme(next);
  }

  return (
    <Button aria-pressed={theme === "dark"} onClick={handleClick}>
      <span aria-hidden="true">{theme === "dark" ? "🌙" : "☀️"}</span>
      <span className={styles.label}>{t("theme.dark")}</span>
    </Button>
  );
}
