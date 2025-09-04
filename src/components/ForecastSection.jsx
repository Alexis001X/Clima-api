import React from 'react'

const ForecastSection = ({ data }) => {
  const { forecast } = data

  const getDayName = (dateStr) => {
    const date = new Date(dateStr)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Hoy'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Mañana'
    } else {
      return date.toLocaleDateString('es-ES', { weekday: 'long' })
    }
  }

  const getDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short'
    })
  }

  return (
    <div className="card weather-card">
      <div className="card-header">
        <h5 className="mb-0">
          <i className="bi bi-calendar3 me-2"></i>
          Pronóstico de 3 días
        </h5>
      </div>
      <div className="card-body">
        <div className="row g-3">
          {forecast.forecastday.map((day, index) => (
            <div key={index} className="col-12 col-md-4">
              <div className="forecast-item">
                <div className="forecast-day text-capitalize">
                  {getDayName(day.date)}
                </div>
                <div className="text-muted small mb-2">
                  {getDate(day.date)}
                </div>
                
                <div className="d-flex align-items-center justify-content-center mb-2">
                  <img 
                    src={`https:${day.day.condition.icon}`}
                    alt={day.day.condition.text}
                    className="weather-icon me-2"
                  />
                  <div className="text-center">
                    <div className="forecast-temps">
                      <span className="max-temp">{Math.round(day.day.maxtemp_c)}°</span>
                      <span className="mx-1">/</span>
                      <span className="min-temp">{Math.round(day.day.mintemp_c)}°</span>
                    </div>
                  </div>
                </div>
                
                <div className="small text-center mb-3">
                  {day.day.condition.text}
                </div>
                
                <div className="row g-1 small">
                  <div className="col-6">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-droplet text-info me-1"></i>
                      <span>{day.day.avghumidity}%</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-wind text-success me-1"></i>
                      <span>{day.day.maxwind_kph} km/h</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-umbrella text-primary me-1"></i>
                      <span>{day.day.daily_chance_of_rain}%</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-brightness-high text-warning me-1"></i>
                      <span>UV {day.day.uv}</span>
                    </div>
                  </div>
                </div>
                
                {day.day.daily_chance_of_rain > 50 && (
                  <div className="mt-2">
                    <small className="badge bg-info">
                      <i className="bi bi-cloud-rain me-1"></i>
                      Probable lluvia
                    </small>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <hr className="my-4" />
        
        <div className="row text-center">
          <div className="col-12">
            <h6 className="text-muted mb-3">Resumen del período</h6>
          </div>
          <div className="col-4">
            <div className="small text-muted">Temp. máxima</div>
            <div className="fw-bold text-danger">
              {Math.max(...forecast.forecastday.map(day => day.day.maxtemp_c))}°C
            </div>
          </div>
          <div className="col-4">
            <div className="small text-muted">Temp. mínima</div>
            <div className="fw-bold text-primary">
              {Math.min(...forecast.forecastday.map(day => day.day.mintemp_c))}°C
            </div>
          </div>
          <div className="col-4">
            <div className="small text-muted">Viento máximo</div>
            <div className="fw-bold text-success">
              {Math.max(...forecast.forecastday.map(day => day.day.maxwind_kph))} km/h
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForecastSection