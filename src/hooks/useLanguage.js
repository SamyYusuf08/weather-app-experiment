//   src//hooks/useLanguage.js

import { useEffect, useState } from "react";

function useLanguage(defaultLang = "ru") {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("language") || defaultLang,
  );

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  return {
    language,
    setLanguage,
  };
}

export default useLanguage;
