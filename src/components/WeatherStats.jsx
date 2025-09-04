import React from 'react'

const WeatherStats = ({ data }) => {
  const { current } = data

  const stats = [
    {
      icon: 'bi-droplet',
      label: 'Humedad',
      value: `${current.humidity}%`,
      color: 'text-info'
    },
    {
      icon: 'bi-wind',
      label: 'Viento',
      value: `${current.wind_kph} km/h`,
      color: 'text-success'
    },
    {
      icon: 'bi-speedometer2',
      label: 'Presión',
      value: `${current.pressure_mb} mb`,
      color: 'text-warning'
    },
    {
      icon: 'bi-eye',
      label: 'Visibilidad',
      value: `${current.vis_km} km`,
      color: 'text-purple'
    },
    {
      icon: 'bi-brightness-high',
      label: 'Índice UV',
      value: current.uv,
      color: 'text-danger'
    },
    {
      icon: 'bi-thermometer',
      label: 'Punto de rocío',
      value: `${Math.round(current.dewpoint_c)}°C`,
      color: 'text-primary'
    }
  ]

  return (
    <div className="card weather-card h-100">
      <div className="card-header">
        <h5 className="mb-0">
          <i className="bi bi-graph-up me-2"></i>
          Condiciones Actuales
        </h5>
      </div>
      <div className="card-body">
        <div className="row g-3">
          {stats.map((stat, index) => (
            <div key={index} className="col-6 col-lg-4">
              <div className="stat-item">
                <div className={`stat-icon ${stat.color}`}>
                  <i className={stat.icon}></i>
                </div>
                <div className="stat-value">
                  {stat.value}
                </div>
                <div className="stat-label">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <hr className="my-4" />
        
        <div className="row text-center">
          <div className="col-6">
            <h6 className="text-muted mb-1">Dirección del viento</h6>
            <p className="mb-0">
              <strong>{current.wind_dir}</strong>
              <br />
              <small className="text-muted">{current.wind_degree}°</small>
            </p>
          </div>
          <div className="col-6">
            <h6 className="text-muted mb-1">Ráfaga máxima</h6>
            <p className="mb-0">
              <strong>{current.gust_kph} km/h</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherStats