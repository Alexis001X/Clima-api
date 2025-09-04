import express from 'express';
import weatherService from '../services/weatherService.js';

const router = express.Router();

router.get('/current/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const weatherData = await weatherService.getCurrentWeather(city);
    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/forecast/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const { days = 3 } = req.query;
    const forecastData = await weatherService.getForecast(city, parseInt(days));
    res.json(forecastData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Query parameter "q" is required' });
    }
    const cities = await weatherService.searchCities(q);
    res.json(cities);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/astronomy/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const { date } = req.query;
    const astronomyData = await weatherService.getAstronomy(city, date);
    res.json(astronomyData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;