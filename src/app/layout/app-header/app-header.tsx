import { useId, useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/components/ui/button/button";
import { LanguageSwitcher } from "@/shared/components/ui/language-switcher/language-switcher";
import { ThemeToggle } from "@/shared/components/ui/theme-toggle/theme-toggle";
import { AppNav } from "../app-nav/app-nav";
import styles from "./app-header.module.css";

export function AppHeader() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navId = useId();

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && isMenuOpen) {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  }

  return (
    <header className={styles.header} onKeyDown={handleKeyDown}>
      <p className={styles.title}>{t("app.title")}</p>

      <div className={styles.menuButton}>
        <Button
          ref={menuButtonRef}
          aria-label={t("nav.menu")}
          aria-expanded={isMenuOpen}
          aria-controls={navId}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span aria-hidden="true">{isMenuOpen ? "✕" : "☰"}</span>
        </Button>
      </div>

      <div className={styles.nav} data-open={isMenuOpen}>
        <AppNav id={navId} onNavigate={closeMenu} />
      </div>

      <div className={styles.controls}>
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}
