// src/components/languages/LanguageSwitcher.jsx

import "./LanguageSwitcher.css";

function LanguageSwitcher({ language, setLanguage }) {
  return (
    <div className="language-switcher">
      <button
        className={language === "en" ? "active" : ""}
        onClick={() => setLanguage("en")}
      >
        EN
      </button>
      <button
        className={language === "ru" ? "active" : ""}
        onClick={() => setLanguage("ru")}
      >
        RU
      </button>
    </div>
  );
}

export default LanguageSwitcher;
