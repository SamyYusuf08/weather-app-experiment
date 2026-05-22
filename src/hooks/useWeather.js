// src/hooks/useWeather.js

import { fetchWeather } from "../services/weather.api";
import { capitalize } from "../utils/capitalize";
import { useState } from "react";

function useWeather(addCity) {
  const [error, setError] = useState(""); // новое состояние для ошибки

  const getWeather = async (city) => {
    const cityTrim = city.trim();
    setError(""); // сбрасываем ошибку перед запросом

    if (!city) return;

    if (!cityTrim) {
      setError("Please enter the name of the city.");
      return;
    }

    if (cityTrim.length === 1) {
      setError("The name of the city must contain at least 2 letters.");
      return;
    }

    try {
      const data = await fetchWeather(cityTrim);

      // name: city.charAt(0).toUpperCase() + city.slice(1).toLowerCase(),
      addCity({
        name: capitalize(cityTrim), // автоматически Capitalize
        temp: data.main.temp,
        feels: data.main.feels_like,
      });

      setError(""); // сбрасываем ошибку при успешном запросе
    } catch (err) {
      setError("The city was not found.");
      console.log(err);
    }
  };

  return { getWeather, error };
}

export default useWeather;
