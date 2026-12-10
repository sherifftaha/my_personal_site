import { createContext, useContext, useEffect, useState } from "react";
import { content } from "./data";

const LANGS = ["en", "ar"];
const STORAGE_KEY = "lang";

// Order: ?lang= in the link, then the visitor's earlier choice, then the browser language.
const initialLang = () => {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (LANGS.includes(fromUrl)) return fromUrl;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    // Storage can be blocked; fall through to the browser language.
  }
  const browser = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];
  return browser.some((code) => code?.toLowerCase().startsWith("ar")) ? "ar" : "en";
};

const LangContext = createContext(null);

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(initialLang);
  const t = content[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  const toggle = () => {
    const next = lang === "ar" ? "en" : "ar";
    setLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore: the choice just won't be remembered.
    }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(null, "", url);
  };

  return <LangContext.Provider value={{ lang, t, toggle }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
