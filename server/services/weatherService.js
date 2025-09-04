import axios from 'axios';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') });

const WEATHER_API_BASE_URL = 'https://api.weatherapi.com/v1';
const API_KEY = process.env.WEATHER_API_KEY;

class WeatherService {
  async getCurrentWeather(city) {
    try {
      const response = await axios.get(
        `${WEATHER_API_BASE_URL}/current.json?key=${API_KEY}&q=${city}&aqi=yes`
      );
      return response.data;
    } catch (error) {
      throw new Error(`Error fetching current weather: ${error.message}`);
    }
  }

  async getForecast(city, days = 3) {
    try {
      const response = await axios.get(
        `${WEATHER_API_BASE_URL}/forecast.json?key=${API_KEY}&q=${city}&days=${days}&aqi=yes&alerts=yes`
      );
      return response.data;
    } catch (error) {
      throw new Error(`Error fetching forecast: ${error.message}`);
    }
  }

  async searchCities(query) {
    try {
      const response = await axios.get(
        `${WEATHER_API_BASE_URL}/search.json?key=${API_KEY}&q=${query}`
      );
      return response.data;
    } catch (error) {
      throw new Error(`Error searching cities: ${error.message}`);
    }
  }

  async getAstronomy(city, date = null) {
    try {
      const dateParam = date || new Date().toISOString().split('T')[0];
      const response = await axios.get(
        `${WEATHER_API_BASE_URL}/astronomy.json?key=${API_KEY}&q=${city}&dt=${dateParam}`
      );
      return response.data;
    } catch (error) {
      throw new Error(`Error fetching astronomy data: ${error.message}`);
    }
  }
}

export default new WeatherService();