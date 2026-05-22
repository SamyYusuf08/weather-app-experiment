// src/services/weather.api.js

import axios from "axios";

const API_KEY = "ec5e9c4dbae80266785af51698f331fb";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const fetchWeather = async (city) => {
  const URL = `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`;

  const res = await axios.get(URL);

  return res.data;
};

// "https://api.openweathermap.org/data/2.5/weather?q=moscow&appid=ec5e9c4dbae80266785af51698f331fb&units=metric"
