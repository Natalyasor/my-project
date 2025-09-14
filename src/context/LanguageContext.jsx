 import { createContext, useState, useContext } from "react";
import translations from "../i18n.js"; // словник перекладів

// створюємо контекст
const LanguageContext = createContext();

// провайдер (обгортає додаток)
const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("ua"); // мова за замовчуванням

  // функція перекладу
  const t = (key) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// кастомний хук для зручності
export const useLanguage = () => useContext(LanguageContext);

// 👇 робимо LanguageProvider дефолтним експортом
export default LanguageProvider;