import { useLanguage } from "../context/LanguageContext";

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex space-x-2">
      <button
        onClick={() => setLang("ua")}
        className={`px-3 py-1 rounded transition ${
          lang === "ua"
            ? "bg-dunkel-pink text-milch font-bold"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
      >
        UA
      </button>
      
      <button
        onClick={() => setLang("en")}
        className={`px-3 py-1 rounded transition ${
          lang === "en"
            ? "bg-dunkel-pink text-milch font-bold"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;