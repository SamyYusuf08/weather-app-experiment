// src/components/City.jsx

import "@/styles/app.css";

import sun from "@/assets/sun-regular.svg";
import cloud from "@/assets/cloud-regular.svg";
import cloudsun from "@/assets/cloud-sun-solid.svg";

function City({ city, removeCity, texts }) {
  // const weatherIcon = city.temp > 20 ? sun : city.temp < 12 ? cloud : null;
  const weatherIcon = city.temp > 20 ? sun : city.temp < 12 ? cloud : cloudsun;
  return (
    <div className="city-block">
      {weatherIcon && (
        <img src={weatherIcon} alt="weather icon" className="weather-icon" />
      )}

      <button
        className="remove-btn"
        onClick={() => removeCity(city.name)}
        title={texts.deleteCity}
      >
        ×
      </button>

      <h3>{city.name}</h3>
      <p>
        {texts.temperature}: {city.temp} °C
      </p>
      <p>
        {texts.feels_like}: {city.feels} °C
      </p>
    </div>
  );
}

export default City;

//   const iconMap = {
//     Clear: sun,
//     Clouds: cloud,
//     Rain: rain,
//     Drizzle: rain,
//     Snow: snow,
//   };
//   const weatherIcon = iconMap[city.weatherMain];
