import React, { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { FiSearch, FiFilter } from 'react-icons/fi'
import PropertyCard from '../components/PropertyCard'

const Properties = () => {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    type: ''
  })
  const API_URL = import.meta.env.VITE_API_BASE_URL

  useEffect(() => {
    fetchProperties()
  }, [])

  const fetchProperties = async () => {
    try {
      const queryParams = new URLSearchParams()
      if (filters.search) queryParams.append('search', filters.search)
      if (filters.minPrice) queryParams.append('minPrice', filters.minPrice)
      if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice)
      if (filters.bedrooms) queryParams.append('bedrooms', filters.bedrooms)
      if (filters.type) queryParams.append('type', filters.type)

      const response = await axios.get(`${API_URL}/api/properties?${queryParams}`)
      setProperties(response.data.properties || [])
    } catch (error) {
      console.error('Error fetching properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchProperties()
  }

  return (
    <>
      <Helmet>
        <title>Propriétés à Vendre en Tunisie | Tunisia Real Estate</title>
        <meta name="description" content="Parcourez notre sélection de propriétés à vendre en Tunisie. Maisons, appartements, villas et plus." />
      </Helmet>

      <div className="bg-gray-50 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Propriétés à Vendre
            </h1>
            <p className="text-gray-600">
              {properties.length} propriété{properties.length !== 1 ? 's' : ''} disponible{properties.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-airbnb shadow-airbnb p-6 mb-8">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <input
                  type="text"
                  name="search"
                  placeholder="Rechercher..."
                  value={filters.search}
                  onChange={handleFilterChange}
                  className="input-field"
                />
                <input
                  type="number"
                  name="minPrice"
                  placeholder="Prix min (DT)"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  className="input-field"
                />
                <input
                  type="number"
                  name="maxPrice"
                  placeholder="Prix max (DT)"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  className="input-field"
                />
                <select
                  name="bedrooms"
                  value={filters.bedrooms}
                  onChange={handleFilterChange}
                  className="input-field"
                >
                  <option value="">Chambres</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
                <select
                  name="type"
                  value={filters.type}
                  onChange={handleFilterChange}
                  className="input-field"
                >
                  <option value="">Type</option>
                  <option value="Appartement">Appartement</option>
                  <option value="Maison">Maison</option>
                  <option value="Villa">Villa</option>
                  <option value="Studio">Studio</option>
                </select>
              </div>
              <button type="submit" className="btn-primary w-full md:w-auto">
                <FiSearch className="inline mr-2" />
                Rechercher
              </button>
            </form>
          </div>

          {/* Properties Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="card p-4 animate-pulse">
                  <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-airbnb">
              <p className="text-gray-500 text-lg">Aucune propriété trouvée</p>
              <p className="text-gray-400 mt-2">Essayez de modifier vos critères de recherche</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Properties
