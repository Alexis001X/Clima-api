import React, { useState } from 'react'
import SearchBar from './components/SearchBar'
import WeatherDashboard from './components/WeatherDashboard'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleCitySearch = async (city) => {
    setLoading(true)
    setError(null)
    
    try {
      const [currentResponse, forecastResponse] = await Promise.all([
        fetch(`/api/weather/current/${encodeURIComponent(city)}`),
        fetch(`/api/weather/forecast/${encodeURIComponent(city)}?days=3`)
      ])

      if (!currentResponse.ok || !forecastResponse.ok) {
        throw new Error('Ciudad no encontrada')
      }

      const currentData = await currentResponse.json()
      const forecastData = await forecastResponse.json()

      setWeatherData({
        current: currentData,
        forecast: forecastData
      })
    } catch (err) {
      setError(err.message)
      setWeatherData(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand">
            <i className="bi bi-cloud-sun me-2"></i>
            Dashboard Climático
          </span>
        </div>
      </nav>

      <main className="container-fluid py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <SearchBar onSearch={handleCitySearch} loading={loading} />
            
            {error && (
              <div className="alert alert-danger mt-3" role="alert">
                <i className="bi bi-exclamation-triangle me-2"></i>
                {error}
              </div>
            )}

            {weatherData && (
              <WeatherDashboard data={weatherData} />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App