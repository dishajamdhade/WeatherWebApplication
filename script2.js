const apiKey = "6f8cc4b08ec8f5eec10de938b6ab1917";

function getWeather() {
    const city = document.getElementById("city").value;
    if (city === "") {
        alert("Enter city name");
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(res => res.json())
        .then(showWeather);
}

// 📍 Current Location Weather
function getLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`)
                .then(res => res.json())
                .then(showWeather);
        });
    } else {
        alert("Geolocation not supported");
    }
}

// 🌦 Display Weather
function showWeather(data) {
    document.getElementById("weatherResult").innerHTML = `
        <p><b>City:</b> ${data.name}</p>
        <p><b>Temperature:</b> ${data.main.temp} °C</p>
        <p><b>Weather:</b> ${data.weather[0].description}</p>
        <p><b>Humidity:</b> ${data.main.humidity}%</p>
    `;
}

// 🌙 Dark / Light Toggle
function toggleTheme() {
    document.body.classList.toggle("dark");
}