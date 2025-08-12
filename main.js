async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const resultDiv = document.getElementById("weatherResult");

    if (!city) {
        resultDiv.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    try {
        const response = await fetch(`https://goweather.xyz/weather/${city}`);
        const data = await response.json();

        if (!data.temperature) {
            resultDiv.innerHTML = `<p>City not found. Try again.</p>`;
            return;
        }

        resultDiv.innerHTML = `
            <h2>${city}</h2>
            <p>🌡 Temperature: ${data.temperature}</p>
            <p>💨 Wind: ${data.wind}</p>
            <p>📅 Description: ${data.description}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = `<p>Error fetching weather data.</p>`;
        console.error(error);
    }
}
