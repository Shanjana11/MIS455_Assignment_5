var apiKey = "rc_live_477cabbf002e4b95bce48c3a42d7d167";

// Get the HTML elements
var searchBox = document.getElementById("searchBox");
var message = document.getElementById("message");
var displayArea = document.getElementById("displayArea");

// Get country data from the API
function connect() {
    var term = searchBox.value.trim();
    if (term == "") {
        message.textContent = "Please type a country name first.";
        return;
    }

    message.textContent = "Searching...";
    displayArea.textContent = "";

    var url = "https://api.restcountries.com/countries/v5/name?q=" + encodeURIComponent(term) + "&limit=12";

    fetch(url, { headers: { "Authorization": "Bearer " + apiKey } })
        .then(res => res.json())
        .then(display)
        .catch(error => {
            console.error(error);
            message.textContent = "Could not connect to the Countries API. Open the site with Live Server " +
                "and add 127.0.0.1 / localhost to your key's allowed origins.";
        });
}

// Check the data and show the countries
function display(data) {
    displayArea.textContent = "";

    if (data.errors) {
        message.textContent = "API error: " + data.errors[0].message;
        return;
    }
    if (!data.data || !data.data.objects) {
        message.textContent = "Unexpected response from the API. See the Console (F12).";
        console.log(data);
        return;
    }

    var countries = data.data.objects;
    if (countries.length == 0) {
        message.textContent = "Country not found. Please check the spelling.";
        return;
    }

    message.textContent = countries.length + " result(s) found";
    countries.forEach(country => displayArea.appendChild(makeCard(country)));
}

// Join a list into one line of text (works for an array or an object)
function listText(list, makeText) {
    var items = Object.values(list || {});
    return items.length ? items.map(makeText).join(", ") : "N/A";
}

// Create one country card
function makeCard(country) {
    var cap = country.capitals && country.capitals[0];
    var capital = cap && cap.name ? cap.name : "N/A";

    var place = (cap && cap.coordinates) || country.coordinates || {};
    var lat = place.lat;
    var lon = place.lng;

    var currency = listText(country.currencies, c => c.name + (c.symbol ? " (" + c.symbol + ")" : ""));
    var languages = listText(country.languages, l => l.name);
    var population = country.population != undefined ? country.population.toLocaleString() : "N/A";
    var area = country.area && country.area.kilometers != undefined
        ? country.area.kilometers.toLocaleString() + " km²" : "N/A";
    var flagUrl = country.flag && country.flag.url_png ? country.flag.url_png : "";

    var card = document.createElement("div");
    card.classList.add("innerStyle");
    card.innerHTML = `
        <img src="${flagUrl}" alt="Flag of ${country.names.common}">
        <div class="card-body">
            <h2>${country.names.common}</h2>
            <p class="official">${country.names.official || ""}</p>

            <div class="info"><span>Capital</span> <b>${capital}</b></div>
            <div class="info"><span>Currency</span> <b>${currency}</b></div>
            <div class="info"><span>Population</span> <b>${population}</b></div>
            <div class="info"><span>Region</span> <b>${country.region || "N/A"}</b></div>
            <div class="info"><span>Languages</span> <b>${languages}</b></div>
            <div class="info"><span>Area</span> <b>${area}</b></div>

            <button class="details-btn">More Details (Weather)</button>
            <div class="weather-box"></div>
        </div>
    `;

    var button = card.querySelector(".details-btn");
    var box = card.querySelector(".weather-box");
    button.addEventListener("click", () => showWeather(lat, lon, capital, box, button));
    return card;
}

// Show or hide the weather of a card
function showWeather(lat, lon, capital, box, button) {
    if (box.style.display == "block") {
        box.style.display = "none";
        button.textContent = "More Details (Weather)";
        return;
    }

    box.style.display = "block";
    button.textContent = "Hide Details";

    if (lat == undefined || lon == undefined) {
        box.textContent = "Weather location is not available for this country.";
        return;
    }
    if (box.dataset.loaded) return; // already loaded once

    box.textContent = "Loading weather...";

    var url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code` +
        `&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            displayWeather(data, box, capital);
            box.dataset.loaded = "yes";
        })
        .catch(error => {
            console.error(error);
            box.textContent = "Weather data not available right now.";
        });
}

// Put the weather data inside the card
function displayWeather(data, box, capital) {
    var now = data.current;
    var today = data.daily;
    var weather = weatherType(now.weather_code);

    box.innerHTML = `
        <h3>Weather in ${capital}</h3>
        <div class="weather-main">
            <div class="weather-icon">${weather[1]}</div>
            <div>
                <div class="temp">${now.temperature_2m}°C</div>
                <div class="weather-type">${weather[0]}</div>
            </div>
        </div>
        <div class="weather-grid">
            <div class="weather-item">Feels Like <b>${now.apparent_temperature}°C</b></div>
            <div class="weather-item">Humidity <b>${now.relative_humidity_2m}%</b></div>
            <div class="weather-item">Wind Speed <b>${now.wind_speed_10m} km/h</b></div>
            <div class="weather-item">Max / Min <b>${today.temperature_2m_max[0]}° / ${today.temperature_2m_min[0]}°</b></div>
            <div class="weather-item">Sunrise <b>${today.sunrise[0].slice(11)}</b></div>
            <div class="weather-item">Sunset <b>${today.sunset[0].slice(11)}</b></div>
        </div>
    `;
}

// Change the weather code into text and an icon
function weatherType(code) {
    if (code == 0) return ["Clear Sky", "☀️"];
    if (code <= 2) return ["Partly Cloudy", "⛅"];
    if (code == 3) return ["Overcast", "☁️"];
    if (code <= 48) return ["Foggy", "🌫️"];
    if (code <= 57) return ["Drizzle", "🌦️"];
    if (code <= 67) return ["Rain", "🌧️"];
    if (code <= 77) return ["Snow", "❄️"];
    if (code <= 82) return ["Rain Showers", "🌧️"];
    if (code <= 86) return ["Snow Showers", "🌨️"];
    return ["Thunderstorm", "⛈️"];
}

document.getElementById("year").textContent = new Date().getFullYear();