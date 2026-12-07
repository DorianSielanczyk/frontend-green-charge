import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../../locales/en.json";
import pl from "../../locales/pl.json";

const STORAGE_KEY = "language";

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
  localStorage.setItem(STORAGE_KEY, lng);
});

i18n.use(initReactI18next).init({
  resources: {
    pl: { translation: pl },
    en: { translation: en },
  },
  lng: localStorage.getItem(STORAGE_KEY) ?? "pl",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});
