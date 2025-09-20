// start js , we have to  access every element first ..
document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-messag");

  // api keys from open weather and forecasting , i have made an account in that and using my api keys from it, it will give us the result..
  const API_KEY = "YOUR_API_KEY_HERE"; //env variables

  // if no city name then just return , don't do anything
  getWeatherBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) return;

    // it may throw an error..
    // server/database is always in another continent..

    // try karo ke  sare function run ho jaye , agar nahi hue to catch the error
    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
    } catch (error) {
      showError();
    }
  });

  async function fetchWeatherData(city) {
    //gets the data
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    // fetching data from api request and getting response
    const response = await fetch(url);
    console.log(typeof response);
    console.log("RESPONSE", response);

    if (!response.ok) {
      throw new Error(" City Not found");
    }

    // this waits for the response to be parsed(converting data from strings ) as json(objects )...
    const data = await response.json();
    return data;
  }
  // till now we have featched data successfully , and now  displaying the data..

  function displayWeatherData(data) {
    console.log(data);

    // doing destructuring to  display  the data properly...
    const { name, main, weather } = data;

    //  now displaying one by one..
    cityNameDisplay.textContent = name;
    temperatureDisplay.textContent = `Temperature : ${main.temp}`;
    descriptionDisplay.textContent = `Weather : ${weather[0].description}`;

    //unlock the display
    // weather info contains all the info(name , temperature , description )

    // abhi content aa gya hai so ,  removing class of weatherinfo because  content is present and hiding error message..
    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

  //   called this function from upper part for catching an error..
  function showError() {
    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }
});

// completed this project2
