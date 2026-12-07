import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "../../../shared/components/language-switcher/language-switcher";
import { ThemeToggle } from "../../../shared/components/theme-toggle/theme-toggle";
import styles from "./app-header.module.css";

export function AppHeader() {
  const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <p className={styles.title}>{t("app.title")}</p>
      <div className={styles.controls}>
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}
