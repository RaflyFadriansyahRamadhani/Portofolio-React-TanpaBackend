import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { content } from "./content";

const LanguageContext = createContext(null);

function detectLanguage() {
  try {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (requested === "id" || requested === "en") return requested;
  } catch (error) {
    /* no URL to read; fall through */
  }

  try {
    const stored = localStorage.getItem("lang");
    if (stored === "id" || stored === "en") return stored;
  } catch (error) {
    /* storage can be blocked; fall through to the browser language */
  }

  const candidates =
    typeof navigator === "undefined"
      ? []
      : [navigator.language, ...(navigator.languages || [])].filter(Boolean);

  const prefersIndonesian = candidates.some((code) =>
    String(code).toLowerCase().startsWith("id")
  );

  return prefersIndonesian ? "id" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch (error) {
      /* the choice still holds for this visit */
    }
  }, [lang]);

  const changeLanguage = useCallback((next) => {
    setLang(next === "id" ? "id" : "en");
  }, []);

  const value = useMemo(
    () => ({ lang, setLang: changeLanguage, t: content[lang] }),
    [lang, changeLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLang must be used inside LanguageProvider");
  return context;
}
