const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

const API_KEY = process.env.WEATHER_API_KEY;

app.get("/api/weather", async (req, res) => {
  const city = String(req.query.city || "").trim();
  if (!city) return res.status(400).json({ error: "Enter a city name." });

  const params = new URLSearchParams({ q: city, appid: API_KEY, units: "metric" });
  const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`);
  const data = await response.json();

  res.status(response.status).json(data);
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));
