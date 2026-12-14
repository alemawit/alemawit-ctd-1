// 1. Get HTML elements
const forecastBtn = document.getElementById("forecastBtn");
const airQualityBtn = document.getElementById("airQualityBtn");
const historicalBtn = document.getElementById("historicalBtn");
const elevationBtn = document.getElementById("elevationBtn");

const weatherTitle = document.getElementById("weatherTitle");
const weatherList = document.getElementById("weatherList");
const errorMessage = document.getElementById("errorMessage");
const historicalDate = document.getElementById("historicalDate");

// Set the latest available historical date
const today = new Date();
today.setDate(today.getDate() - 5);

// Convert the date to YYYY-MM-DD format
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

const latestHistoricalDate = formatDate(today);

// Set the date picker limits and default date
historicalDate.max = latestHistoricalDate;
historicalDate.min = "1940-01-01";
historicalDate.value = latestHistoricalDate;

// Location coordinates (Charlotte, NC)
const latitude = 35.2271;
const longitude = -80.8431;

// Clear previous information before displaying new data
function clearWeather() {
  weatherList.innerHTML = "";
  errorMessage.innerText = "";
}

// Display an error message
function showError(error) {
  errorMessage.innerText = "Sorry, something went wrong: " + error.message;
  console.error(error);
}

// 2. Weather Forecast GET request
forecastBtn.addEventListener("click", function () {
  clearWeather();
  weatherTitle.innerText = "Weather Forecast";

  fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=America%2FNew_York&forecast_days=5`,
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("Weather data could not be loaded");
      }
      return response.json();
    })

    .then((data) => {
      // Display current weather
      const current = data.current;

      let weather = document.createElement("li");
      weather.innerText = `Current Temperature: ${current.temperature_2m}°C`;
      weatherList.appendChild(weather);

      weather = document.createElement("li");
      weather.innerText = `Wind Speed: ${current.wind_speed_10m} km/h`;
      weatherList.appendChild(weather);

      // Display daily forecast
      for (let i = 0; i < data.daily.time.length; i++) {
        const dailyWeather = document.createElement("li");

        dailyWeather.innerText = `${data.daily.time[i]}: Max ${data.daily.temperature_2m_max[i]}°C, Min ${data.daily.temperature_2m_min[i]}°C`;

        weatherList.appendChild(dailyWeather);
      }
    })

    .catch((error) => {
      showError(error);
    });
});

// 3. Air Quality GET request
airQualityBtn.addEventListener("click", function () {
  clearWeather();
  weatherTitle.innerText = "Air Quality";

  fetch(
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&hourly=us_aqi,pm2_5&timezone=America%2FNew_York&forecast_hours=5`,
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("Air quality data could not be loaded");
      }
      return response.json();
    })

    .then((data) => {
      const airQuality = data.hourly;

      for (let i = 0; i < airQuality.time.length; i++) {
        const airData = document.createElement("li");

        airData.innerText = `${airQuality.time[i]}: US AQI: ${airQuality.us_aqi[i]}, PM2.5: ${airQuality.pm2_5[i]} µg/m³`;

        weatherList.appendChild(airData);
      }
    })

    .catch((error) => {
      showError(error);
    });
});

// 4. Historical Weather GET request
historicalBtn.addEventListener("click", function () {
  clearWeather();

  // Get the date selected by the user
  const selectedDate = historicalDate.value;

  // Check if the user selected a date
  if (!selectedDate) {
    showError(new Error("Please select a date."));
    return;
  }

  weatherTitle.innerText = `Historical Weather - ${selectedDate}`;

     fetch(
       `https://archive-api.open-meteo.com/v1/archive?latitude=${latitude}&longitude=${longitude}&start_date=${selectedDate}&end_date=${selectedDate}&hourly=temperature_2m,precipitation&timezone=America%2FNew_York`,
     )
       .then((response) => {
         if (!response.ok) {
           throw new Error("Historical weather data could not be loaded");
         }

         return response.json();
       })

       .then((data) => {
         const historicalWeather = data.hourly;

         for (let i = 0; i < historicalWeather.time.length; i++)  {
           const history = document.createElement("li");

           history.innerText = `${historicalWeather.time[i]}: Temperature ${
             historicalWeather.temperature_2m[i] ?? "Unavailable"
           }°C, Precipitation ${
             historicalWeather.precipitation[i] ?? "Unavailable"
           } mm`;

           weatherList.appendChild(history);
         }
       })

       .catch((error) => {
         showError(error);
       });
});

// 5. Elevation GET request
elevationBtn.addEventListener("click", function () {
  clearWeather();
  weatherTitle.innerText = "Location Elevation";

  fetch(
    `https://api.open-meteo.com/v1/elevation?latitude=${latitude}&longitude=${longitude}`,
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("Elevation data could not be loaded");
      }
      return response.json();
    })

    .then((data) => {
      const elevation = document.createElement("li");

      elevation.innerText = `Elevation: ${data.elevation[0]} meters above sea level`;

      weatherList.appendChild(elevation);
    })

    .catch((error) => {
      showError(error);
    });
});
