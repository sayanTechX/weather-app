const apikey = "d4299fe0b08c065d762234f1eb9d832d"; // 🔑 Put your real API key

const cityinput = document.getElementById("city");
const weatherCard = document.getElementById("weatherCard");
const errorDiv = document.getElementById("error");
const loading = document.getElementById("loading");

// ✅ Enter key support
cityinput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

// ✅ Main function
async function getWeather() {
    const city = cityinput.value.trim();

    if (!city) {
        showError("Please enter a city name.");
        return;
    }

    showLoading();

    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`
        );

        const data = await res.json();

        console.log(data); // 🔍 Debugging (VERY IMPORTANT)

        // ✅ Fix: cod can be string or number
        if (data.cod != 200) {
            showError(data.message || "City not found.");
            return;
        }

        showWeather(data);

    } catch (error) {
        console.error(error);
        showError("Something went wrong. Please try again.");
    }
}

// ✅ Show weather
function showWeather(data) {
    hideAll();

    weatherCard.classList.remove("hidden");

    const icon = data.weather[0].icon;

    weatherCard.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
        <h1>${data.main.temp}°C</h1>
        <p>${data.weather[0].main}</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
}

// ❌ Show error
function showError(message) {
    hideAll();
    errorDiv.classList.remove("hidden");
    errorDiv.innerText = message;
}

// ⏳ Show loading
function showLoading() {
    hideAll();
    loading.classList.remove("hidden");
    loading.innerText = "Loading...";
}

// 🧹 Hide all
function hideAll() {
    weatherCard.classList.add("hidden");
    errorDiv.classList.add("hidden");
    loading.classList.add("hidden");
}