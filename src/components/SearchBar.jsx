import React, { useState } from 'react'

const SearchBar = ({ onSearch, loading }) => {
  const [city, setCity] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (city.trim() && !loading) {
      onSearch(city.trim())
    }
  }

  return (
    <div className="search-container">
      <h2 className="text-center mb-4">
        <i className="bi bi-geo-alt me-2"></i>
        Buscar Ciudad
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="row g-3 align-items-end">
          <div className="col-12 col-md-8">
            <label htmlFor="cityInput" className="form-label">
              Nombre de la ciudad
            </label>
            <input
              type="text"
              className="form-control form-control-lg"
              id="cityInput"
              placeholder="Ej: Madrid, Barcelona, Lima..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              disabled={loading}
            />
          </div>
          
          <div className="col-12 col-md-4">
            <button 
              type="submit" 
              className="btn btn-primary btn-lg w-100"
              disabled={loading || !city.trim()}
            >
              {loading ? (
                <>
                  <div className="spinner-border spinner-border-sm me-2" role="status">
                    <span className="visually-hidden">Cargando...</span>
                  </div>
                  Buscando...
                </>
              ) : (
                <>
                  <i className="bi bi-search me-2"></i>
                  Buscar
                </>
              )}
            </button>
          </div>
        </div>
      </form>
      
      <div className="text-center mt-3">
        <small className="text-muted">
          Introduce el nombre de cualquier ciudad para ver su información climática
        </small>
      </div>
    </div>
  )
}

export default SearchBar