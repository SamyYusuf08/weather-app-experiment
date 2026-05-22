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

//2nd before localStorage
// import { useState } from "react";

// function useCities() {
//   const [cities, setCities] = useState([]);

//   const addCity = (weather) => {
//     setCities((prev) => [weather, ...prev]);
//   };
//   return { cities, addCity };
// }
// export default useCities;

//1st before useWeather
// function useCities() {
//   const [cities, setCities] = useState([
//     // { name: "New York", temp: 20, feels: 18 },
//     // { name: "London", temp: 15, feels: 15 },
//   ]);
//   const addCity = (city, res) => {
//     setCities((cities) => [
//       {
//         name: city,
//         temp: res.data.main.temp,
//         feels: res.data.main.feels_like,
//       },
//       ...cities,
//     ]);
//   };
//   return { cities, addCity };
// }
