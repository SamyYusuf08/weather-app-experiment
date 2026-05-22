// src/components/Weather.jsx

// src/components/Weather.jsx

import "@/styles/app.css";
import City from "../City";

function Weather({ cities = [], removeCity, texts }) {
  return (
    <div className="info_block">
      <h2 className="info-title">
        {cities.length > 0 ? texts.allCities : texts.emptyList}
      </h2>

      {cities.length > 0 ? (
        <div className="cities-container">
          {cities.map((el, index) => (
            <City key={index} city={el} removeCity={removeCity} texts={texts} />
          ))}
        </div>
      ) : (
        <p className="empty-text">{texts.addCity}</p>
      )}
    </div>
  );
}

export default Weather;
