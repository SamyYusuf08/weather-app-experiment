// src/components/Weat_beforeLangsjsx.jsx

import "@/styles/app.css";
import City from "../City";

function Weather({ cities = [], removeCity }) {
  return (
    <div className="info_block">
      <h2 className="info-title">
        {/* {cities.length > 0 ? "Все города" : "Список городов пуст"} */}
        {cities.length > 0 ? "All cities" : "The list of cities is empty"}
      </h2>

      {cities.length > 0 ? (
        <div className="cities-container">
          {cities.map((el, index) => (
            <City key={index} city={el} removeCity={removeCity} />
          ))}
        </div>
      ) : (
        // <p className="empty-text">
        //   Добавьте хотя бы один город, чтобы увидеть погоду.
        // </p>
        <p className="empty-text">Add at least one city to see the weather.</p>
      )}
    </div>
  );
}

export default Weather;

// 1st before scroll
// function Weather({ cities = [], removeCity }) {
//   return (
//     <div className="info_block">
//       <h2 className="info-title">
//       </h2>

//       {cities.map((el, index) => (
//         <City key={index} city={el} removeCity={removeCity} />
//       ))}
//     </div>
//   );
// }
