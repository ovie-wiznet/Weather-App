const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

const API_KEY = "YOUR_API_KEY_HERE"; // Replace with your OpenWeatherMap API key

searchBtn.addEventListener("click", function() {
    const city = cityInput.value;
    if (city.trim() === "") {
        alert("Please enter a city name");
        return;
    }

    weatherResult.innerHTML = "Loading...";
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`)
        .then(response => response.json())
        .then(data => {
            if(data.cod === "404") {
                weatherResult.innerHTML = "City not found";
                return;
            }
            weatherResult.innerHTML = `
                <h2>${data.name}</h2>
                <p>Temperature: ${data.main.temp}°C</p>
                <p>Description: ${data.weather[0].description}</p>
            `;
        })
        .catch(error => {
            weatherResult.innerHTML = "Fetching weather ⛅...";
            console.error(error);
        });
});