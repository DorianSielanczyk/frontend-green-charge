import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  applyTheme,
  getInitialTheme,
  saveTheme,
  type Theme,
} from "../../../lib/theme";
import { Button } from "../button/button";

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
      {t("theme.dark")}
    </Button>
  );
}
