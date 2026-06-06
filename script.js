// DOM Elements selection
const container = document.getElementById("container");
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const resetBtn = document.getElementById("reset-btn");
const themeBtn = document.getElementById("theme-btn");

const loadingMsg = document.getElementById("loading-msg");
const errorMsg = document.getElementById("error-msg");
const weatherDetails = document.getElementById("weather-details");

const weatherCity = document.getElementById("weather-city");
const weatherTemp = document.getElementById("weather-temp");
const weatherDesc = document.getElementById("weather-desc");
const weatherHumidity = document.getElementById("weather-humidity");
const forecastList = document.getElementById("forecast-list");

// States (Variables)
let currentCity = localStorage.getItem("savedCity") || "Delhi";
let isDark = false;

// Initial Value Set in Input
cityInput.value = currentCity;

// API Call Function
async function getWeather(searchCity = cityInput.value) {
    if (searchCity.trim() === "") {
        showError("Please Enter City Name");
        weatherDetails.style.display = "none";
        return;
    }

    try {
        // Loading Start
        loadingMsg.style.display = "block";
        errorMsg.style.display = "none";
        weatherDetails.style.display = "none";

        // Fetching Data
        const res = await fetch(`https://wttr.in/${searchCity}?format=j1`);
        if (!res.ok) throw new Error("Network response error");
        
        const data = await res.json();
        
        // UI Render Function Call
        renderWeather(data, searchCity);
        
        // Save to LocalStorage
        localStorage.setItem("savedCity", searchCity);
        
    } catch (err) {
        showError("Something went wrong");
    } finally {
        // Loading End
        loadingMsg.style.display = "none";
    }
}

// Render Weather Data to DOM
function renderWeather(data, city) {
    const current = data.current_condition[0];
    
    weatherCity.innerText = city;
    weatherTemp.innerText = `${current.temp_C}°C`;
    weatherDesc.innerText = current.weatherDesc[0].value;
    weatherHumidity.innerText = `Humidity: ${current.humidity}%`;

    // Forecast Loop
    forecastList.innerHTML = ""; // Clear old forecast
    data.weather.forEach((day, i) => {
        const dayCard = document.createElement("div");
        dayCard.className = "day-card";
        dayCard.innerHTML = `
            <span>Day ${i + 1}</span>
            <span>${day.avgtempC}°C</span>
        `;
        forecastList.appendChild(dayCard);
    });

    weatherDetails.style.display = "block";
}

// Error Handler
function showError(message) {
    errorMsg.innerText = message;
    errorMsg.style.display = "block";
}

// Event Listeners

// Search Button Click
searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

// Reset Button Click
resetBtn.addEventListener("click", () => {
    cityInput.value = "";
    weatherDetails.style.display = "none";
    errorMsg.style.display = "none";
    localStorage.removeItem("savedCity");
});

// Input change hooks (hiding error while typing)
cityInput.addEventListener("input", () => {
    errorMsg.style.display = "none";
});

// Enter key support
cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value);
    }
});

// Dark/Light Mode Toggle
themeBtn.addEventListener("click", () => {
    isDark = !isDark;
    if (isDark) {
        container.classList.add("dark");
        themeBtn.innerText = "☀ Light";
    } else {
        container.classList.remove("dark");
        themeBtn.innerText = "🌙 Dark";
    }
});

// Page Load (Equivalent to useEffect empty dependency array)
window.addEventListener("DOMContentLoaded", () => {
    getWeather(currentCity);
});