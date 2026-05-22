// src/components/WeatCard_beforeLangs.jsx

import "@/styles/app.css";
import { useState } from "react";
import { capitalize } from "../../utils/capitalize";

function WeatherCard({ handleGetWeather, textError }) {
  const [city, setCity] = useState("");

  const fetchWeatherAndReset = (city) => {
    handleGetWeather(city);
    setCity("");
  };

  // обработка нажатия Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchWeatherAndReset(city);
    }
  };

  return (
    <>
      <h1>Weather Software</h1>
      <p>Weather in {capitalize(city) || "the city"}</p>

      <input
        type="text"
        placeholder="The city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown} // <-- нажатия Enter
      />
      <button
        className="btn"
        type="button"
        onClick={() => fetchWeatherAndReset(city)}
      >
        Get weather
      </button>
      {textError && <p className="textError">{textError}</p>}
    </>
  );
}

export default WeatherCard;

// import "@/styles/app.css";
// import { useState } from "react";

// function WeatherCard({ handleGetWeather }) {
//   const [city, setCity] = useState("");
//   const cityName = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();

//   return (
//     <>
//       <h1>Weather Software</h1>

//       {/* <p>Weather in {city === "" ? "the city" : city}</p> */}
//       <p>Weather in {city ? cityName : "the city"}</p>

//       <input
//         type="text"
//         placeholder="The city"
//         value={city ?? ""}
//         onChange={(e) => setCity(e.target.value)}
//       />
//       <button
//         className="btn"
//         type="button"
//         onClick={() => handleGetWeather(city.trim())}
//       >
//         Get weather
//       </button>

//       <p className="textError">errorText</p>
//     </>
//   );
// }

// export default WeatherCard;
