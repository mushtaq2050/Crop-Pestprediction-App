import axios from "axios";

export const getWeather = async (location) => {
  try {
    const apiKey = process.env.OPENWEATHER_API_KEY; // your API key here
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`;

    const response = await axios.get(url);
    const { temp, humidity } = response.data.main;

    return {
      temp,
      humidity,
    };
  } catch (err) {
    console.error("Weather fetch error:", err.message);
    return { temp: 25, humidity: 60 }; // default values if API fails
  }
};
