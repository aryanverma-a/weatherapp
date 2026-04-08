const API_KEY = '1c3fecb8843a31d95bd810d0b1099e2d';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');

async function checkWeather(city) {
    if (!city) return;

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );

        if (response.status === 404) {
            alert("City not found!");
            return;
        }

        const data = await response.json();

        // Update UI with a smooth fade effect
        const card = document.getElementById('weather-card');
        card.style.opacity = '0';

        setTimeout(() => {
            document.getElementById('city-name').innerHTML = data.name;
            document.getElementById('temperature').innerHTML = Math.round(data.main.temp);
            document.getElementById('description').innerHTML = data.weather[0].description;
            document.getElementById('humidity').innerHTML = `${data.main.humidity}%`;
            document.getElementById('wind-speed').innerHTML = `${data.wind.speed} km/h`;
            document.getElementById('feels-like').innerHTML = `${Math.round(data.main.feels_like)}°C`;
            
            // Set current date
            const options = { weekday: 'long', month: 'short', day: 'numeric' };
            document.getElementById('date').innerHTML = new Date().toLocaleDateString('en-US', options);

            card.style.opacity = '1';
        }, 300);

    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}

searchBtn.addEventListener('click', () => {
    checkWeather(cityInput.value);
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkWeather(cityInput.value);
    }
});