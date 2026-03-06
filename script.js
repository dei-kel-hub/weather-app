const apiKey = "864af31f7a6cf077f9feb21cc426855d";

document.getElementById("search-btn").addEventListener("click", function() {
  const city = document.getElementById("city-input").value.trim();
  if (city) fetchWeather(city);
});

document.getElementById("city-input").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    const city = document.getElementById("city-input").value.trim();
    if (city) fetchWeather(city);
  }
});

async function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      document.getElementById("weather-card").classList.add("hidden");
      document.getElementById("error-msg").classList.remove("hidden");
      return;
    }

    document.getElementById("error-msg").classList.add("hidden");
    document.getElementById("weather-card").classList.remove("hidden");

    document.getElementById("city-name").textContent = data.name + ", " + data.sys.country;
    document.getElementById("temperature").textContent = "🌡️ " + data.main.temp + "°C";
    document.getElementById("description").textContent = "☁️ " + data.weather[0].description;
    document.getElementById("humidity").textContent = "💧 Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").textContent = "💨 Wind: " + data.wind.speed + " m/s";

  } catch {
    document.getElementById("error-msg").classList.remove("hidden");
  }
}