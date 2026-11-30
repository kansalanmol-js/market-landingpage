import { createContext, useContext, useState, type ReactNode } from "react";
import { translate, type Language } from "../utils/Lang";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  tr: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  toggleLang: () => {},
  tr: (text) => text,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>("en");

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "hi" : "en"));
  };

  const tr = (text: string) => translate(text, lang);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, tr }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
