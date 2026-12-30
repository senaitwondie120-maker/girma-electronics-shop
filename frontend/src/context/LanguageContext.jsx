import { createContext, useContext, useEffect, useState } from "react";
import { CATEGORY_LABELS, STATUS_LABELS, translations } from "../i18n/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("girma_lang");
      return saved === "en" ? "en" : "am";
    } catch {
      return "am";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("girma_lang", lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "am" ? "en" : "am"));
  const t = (key) => translations[lang][key] ?? translations.en[key] ?? key;
  const statusLabel = (status) => STATUS_LABELS[lang][status] || status;
  const categoryLabel = (cat) => CATEGORY_LABELS[lang][cat] || cat;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, statusLabel, categoryLabel }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
