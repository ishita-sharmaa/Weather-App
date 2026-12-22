# Weather App

Search any city and see its current weather, with a background that changes by condition.

**Live demo:** https://weather-app-bawx.onrender.com/
(Free hosting, so the first load can take up to a minute.)

## How it works
The page asks my small Express server for the weather, and the server asks OpenWeather using an API key stored as an environment variable, so the key never reaches the browser.

## Built with
HTML, CSS, JavaScript, Node.js, Express, OpenWeather API

## Run it locally
    npm install
    WEATHER_API_KEY=your_key node server.js
