import { useTranslation } from "react-i18next";
import { Button } from "../button/button";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const nextLanguage = i18n.resolvedLanguage === "pl" ? "en" : "pl";

  return (
    <Button
      aria-label={t("language.switch")}
      onClick={() => i18n.changeLanguage(nextLanguage)}
    >
      {nextLanguage.toUpperCase()}
    </Button>
  );
}
