const apiKey = "e4675b3992015fa76cd5c8c63013de55";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search-btn");
const weatherIcon = document.querySelector(".weather-icon");

async function getWeather(city) {
    try {
        const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);

        if (!response.ok) {
            alert("City nahi mili 😢");
            return;
        }

        const data = await response.json();

        document.querySelector(".city").innerText = data.name;
        document.querySelector(".temperature").innerText =
            Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerText =
            data.main.humidity + "%";
        document.querySelector(".wind").innerText =
            data.wind.speed + " km/h";

        const icon = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    } catch (error) {
        alert("Internet issue ya API error 😕");
    }
}

searchBtn.addEventListener("click", () => {
    getWeather(searchBox.value);
});

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather(searchBox.value);
    }
});