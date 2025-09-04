import React from 'react'
import CurrentWeather from './CurrentWeather'
import WeatherStats from './WeatherStats'
import ForecastSection from './ForecastSection'
import AirQuality from './AirQuality'

const WeatherDashboard = ({ data }) => {
  const { current, forecast } = data

  return (
    <div className="weather-dashboard">
      <div className="row g-4">
        <div className="col-12">
          <CurrentWeather data={current} />
        </div>
        
        <div className="col-12 col-lg-8">
          <WeatherStats data={current} />
        </div>
        
        <div className="col-12 col-lg-4">
          <AirQuality data={current} />
        </div>
        
        <div className="col-12">
          <ForecastSection data={forecast} />
        </div>
      </div>
    </div>
  )
}

export default WeatherDashboard