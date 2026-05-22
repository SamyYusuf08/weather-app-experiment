// src/components/WeatherCard.jsx

import "@/styles/app.css";
import { useState } from "react";
import { capitalize } from "../../utils/capitalize";

function WeatherCard({ handleGetWeather, textError, texts }) {
  const [city, setCity] = useState("");

  const fetchWeatherAndReset = (city) => {
    handleGetWeather(city);
    setCity("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchWeatherAndReset(city);
    }
  };

  return (
    <>
      <h1>{texts.title}</h1>
      <p>
        {texts.weatherIn} {capitalize(city) || texts.inputPlaceholder}
      </p>

      <input
        type="text"
        placeholder={texts.inputPlaceholder}
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        className="btn"
        type="button"
        onClick={() => fetchWeatherAndReset(city)}
      >
        {texts.getWeatherBtn}
      </button>
      {textError && <p className="textError">{textError}</p>}
    </>
  );
}

export default WeatherCard;
