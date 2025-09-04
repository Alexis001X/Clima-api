import React from 'react'

const CurrentWeather = ({ data }) => {
  const { location, current } = data

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (timeStr) => {
    return new Date(`1970-01-01T${timeStr}`).toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="card weather-card">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-12 col-md-6">
            <div className="d-flex align-items-center mb-3">
              <i className="bi bi-geo-alt-fill text-primary me-2"></i>
              <div>
                <h3 className="mb-0">{location.name}</h3>
                <p className="text-muted mb-0">
                  {location.region}, {location.country}
                </p>
              </div>
            </div>
            
            <div className="d-flex align-items-center">
              <div className="temperature-display me-3">
                {Math.round(current.temp_c)}
                <span className="unit">°C</span>
              </div>
              <div>
                <img 
                  src={`https:${current.condition.icon}`}
                  alt={current.condition.text}
                  className="weather-icon-large"
                />
              </div>
            </div>
          </div>
          
          <div className="col-12 col-md-6">
            <div className="text-md-end">
              <p className="mb-2">
                <small className="text-muted">
                  {formatDate(location.localtime)}
                </small>
              </p>
              <p className="mb-2">
                <small className="text-muted">
                  <i className="bi bi-clock me-1"></i>
                  {formatTime(location.localtime.split(' ')[1])}
                </small>
              </p>
              <h5 className="text-primary mb-3">
                {current.condition.text}
              </h5>
              <p className="mb-1">
                <small>
                  <strong>Sensación térmica:</strong> {Math.round(current.feelslike_c)}°C
                </small>
              </p>
              <p className="mb-0">
                <small>
                  <strong>Última actualización:</strong> {formatTime(current.last_updated.split(' ')[1])}
                </small>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeather