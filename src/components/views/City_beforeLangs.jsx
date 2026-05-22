// src/components/City.jsx
import "@/styles/app.css";

// import sun from "@/assets/sun.svg";
// import cloud from "@/assets/cloud.svg";

function City({ city, removeCity }) {
  return (
    <div className="city-block">
      <button
        className="remove-btn"
        onClick={() => removeCity(city.name)}
        title="Delete the city"
      >
        ×
      </button>

      <h3>{city.name}</h3>
      <p>Temperature: {city.temp} °C</p>
      <p>Feels like: {city.feels} °C</p>
    </div>
  );
}

export default City;

//1st before localStorage
// function City({ city }) {
//   return (
//     <div className="city-block">
//       <h3>{city.name}</h3>
//       <p>Temperature: {city.temp} °C</p>
//       <p>Feels like: {city.feels} °C</p>
//     </div>
//   );
// }
// export default City;
