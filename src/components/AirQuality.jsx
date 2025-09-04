import React from 'react'

const AirQuality = ({ data }) => {
  const { current } = data
  const airQuality = current.air_quality

  const getAQILevel = (aqi) => {
    if (aqi <= 50) return { level: 'Buena', class: 'good', icon: 'bi-check-circle' }
    if (aqi <= 100) return { level: 'Moderada', class: 'moderate', icon: 'bi-exclamation-circle' }
    if (aqi <= 150) return { level: 'Dañina para grupos sensibles', class: 'moderate', icon: 'bi-exclamation-triangle' }
    if (aqi <= 200) return { level: 'Dañina', class: 'poor', icon: 'bi-x-circle' }
    if (aqi <= 300) return { level: 'Muy dañina', class: 'poor', icon: 'bi-x-circle-fill' }
    return { level: 'Peligrosa', class: 'poor', icon: 'bi-exclamation-octagon-fill' }
  }

  const aqiInfo = getAQILevel(airQuality['us-epa-index'])

  const pollutants = [
    {
      name: 'CO',
      value: airQuality.co.toFixed(1),
      unit: 'μg/m³',
      fullName: 'Monóxido de carbono'
    },
    {
      name: 'NO₂',
      value: airQuality.no2.toFixed(1),
      unit: 'μg/m³',
      fullName: 'Dióxido de nitrógeno'
    },
    {
      name: 'O₃',
      value: airQuality.o3.toFixed(1),
      unit: 'μg/m³',
      fullName: 'Ozono'
    },
    {
      name: 'SO₂',
      value: airQuality.so2.toFixed(1),
      unit: 'μg/m³',
      fullName: 'Dióxido de azufre'
    },
    {
      name: 'PM2.5',
      value: airQuality.pm2_5.toFixed(1),
      unit: 'μg/m³',
      fullName: 'Partículas finas'
    },
    {
      name: 'PM10',
      value: airQuality.pm10.toFixed(1),
      unit: 'μg/m³',
      fullName: 'Partículas gruesas'
    }
  ]

  return (
    <div className="card weather-card h-100">
      <div className="card-header">
        <h5 className="mb-0">
          <i className="bi bi-lungs me-2"></i>
          Calidad del Aire
        </h5>
      </div>
      <div className="card-body">
        <div className="text-center mb-4">
          <div className={`air-quality ${aqiInfo.class} rounded-pill px-3 py-2 d-inline-block`}>
            <i className={`${aqiInfo.icon} me-2`}></i>
            <strong>{aqiInfo.level}</strong>
          </div>
          <div className="mt-2">
            <h4 className="mb-0">{airQuality['us-epa-index']}</h4>
            <small className="text-muted">Índice EPA</small>
          </div>
        </div>

        <div className="row g-2">
          {pollutants.map((pollutant, index) => (
            <div key={index} className="col-6">
              <div className="border rounded p-2 text-center">
                <div className="fw-bold text-primary">
                  {pollutant.name}
                </div>
                <div className="small">
                  {pollutant.value} <span className="text-muted">{pollutant.unit}</span>
                </div>
                <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                  {pollutant.fullName}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3">
          <small className="text-muted">
            <i className="bi bi-info-circle me-1"></i>
            Los datos de calidad del aire se actualizan cada hora
          </small>
        </div>
      </div>
    </div>
  )
}

export default AirQuality