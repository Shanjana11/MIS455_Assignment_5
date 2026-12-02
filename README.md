# Atlas: Country & Weather Explorer

A simple website where you search for a country and see its details and live weather. It was built as a web development assignment using plain HTML, CSS and JavaScript with no frameworks or build tools.

## Features

- Search for any country by name
- Country cards show the flag, official name, capital, currency, population, region, languages and area
- A **More Details (Weather)** button on each card shows the capital's current weather:
  - temperature and conditions
  - feels-like temperature
  - humidity and wind speed
  - today's maximum and minimum
  - sunrise and sunset
- Responsive layout built with CSS Grid and Flexbox
- Navbar and footer
- Messages for empty searches, countries not found and API errors

## Built with

- HTML5
- CSS3
- JavaScript (`fetch` API)
- [REST Countries API](https://restcountries.com/) for country data
- [Open-Meteo](https://open-meteo.com/) for weather data (no key needed)
- [Google Fonts](https://fonts.google.com/): Inter and Sora

## Project structure

```
├── index.html   # Page structure: navbar, search, results, footer
├── style.css    # Styling and responsive layout
└── script.js    # Fetches country and weather data and builds the cards
```

## How to run

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
   ```
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Search for a country, for example `Bangladesh`, then click **More Details (Weather)**.

The project already includes a REST Countries API key in `script.js` so it runs as submitted for this assignment. If you want to use your own key, get a free one at [restcountries.com/sign-up](https://restcountries.com/sign-up), add `localhost` and `127.0.0.1` to its allowed origins, and replace the value on the first line of `script.js`:

```javascript
var apiKey = "YOUR_API_KEY_HERE";
```

> **Note:** Open the page through a local server such as Live Server. Double-clicking `index.html` will not work, because the API only accepts requests from allowed origins.

## How it works

1. Clicking **Search** calls `connect()`, which requests `https://api.restcountries.com/countries/v5/name?q=...`.
2. `display()` checks the response and creates one card per country with `makeCard()`.
3. Clicking **More Details (Weather)** requests `https://api.open-meteo.com/v1/forecast` using the capital's coordinates.
4. `displayWeather()` shows the result inside the card. Clicking the button again hides it.

## Security note

The API key is included for assignment purposes only. In a real project, a key should not be stored in front-end code or committed to a public repository.

## Data sources and credits

- Country data: [REST Countries](https://restcountries.com/)
- Weather data by [Open-Meteo.com](https://open-meteo.com/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Author

Shanjana Islam
