// src/App.jsx
import { useState, useEffect } from "react";

import useCities from "./hooks/useCities";
import useWeather from "./hooks/useWeather";
import useLanguage from "./hooks/useLanguage";

import texts from "./constants/texts";

import WeatherCard from "./components/form/WeatherCard";
import Weather from "./components/views/Weather";
import LanguageSwitcher from "./components/languages/LanguageSwitcher";

function App() {
  const { cities, addCity, removeCity } = useCities();
  const { getWeather, error } = useWeather(addCity);

  // const { language, setLanguage, texts } = useLanguage();
  const { language, setLanguage } = useLanguage();

  return (
    <>
      <div>
        <LanguageSwitcher language={language} setLanguage={setLanguage} />
        <div className="wrapper">
          <WeatherCard
            handleGetWeather={getWeather}
            textError={error}
            texts={texts[language]}
          />
          <Weather
            cities={cities}
            removeCity={removeCity}
            texts={texts[language]}
          />
        </div>
      </div>
    </>
  );
}

export default App;
