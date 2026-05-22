// src/hooks/useCities.js

import { useState } from "react";

function useCities() {
  const [cities, setCities] = useState(() => {
    const saved = localStorage.getItem("cities"); // при инициализации читаем из localStorage
    return saved ? JSON.parse(saved) : [];
  });

  // функция добавления города
  const addCity = (weather) => {
    setCities((prev) => {
      const newCities = [weather, ...prev];
      localStorage.setItem("cities", JSON.stringify(newCities)); // сохраняем
      return newCities;
    });
  };

  // функция удаления города по имени
  const removeCity = (name) => {
    setCities((prev) => {
      const newCities = prev.filter((city) => city.name !== name);
      localStorage.setItem("cities", JSON.stringify(newCities)); // сохраняем изменения
      return newCities;
    });
  };

  return { cities, addCity, removeCity };
}

export default useCities;
