import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import axios from 'axios'
import { FiSearch, FiMapPin, FiHome, FiTrendingUp } from 'react-icons/fi'
import PropertyCard from '../components/PropertyCard'

const Home = () => {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const API_URL = import.meta.env.VITE_API_BASE_URL

  useEffect(() => {
    fetchFeaturedProperties()
  }, [])

  const fetchFeaturedProperties = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/properties?limit=6`)
      setProperties(response.data.properties || [])
    } catch (error) {
      console.error('Error fetching properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/properties?search=${searchQuery}`
    }
  }

  return (
    <>
      <Helmet>
        <title>Tunisia Real Estate - Immobilier Tunisien</title>
        <meta name="description" content="Découvrez les meilleures propriétés en Tunisie. Achat de maisons, appartements et villas par des promoteurs certifiés." />
      </Helmet>

      {/* Hero Section - Airbnb Style */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-primary-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Trouvez votre propriété idéale en{' '}
              <span className="text-primary-500">Tunisie</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              Des milliers de propriétés de qualité proposées par des promoteurs certifiés
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 bg-white rounded-airbnb shadow-airbnb-hover p-2">
                <div className="flex-1 flex items-center px-4 py-3 border-r border-gray-200">
                  <FiMapPin className="text-gray-400 mr-3" size={20} />
                  <input
                    type="text"
                    placeholder="Ville ou région..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full outline-none text-gray-700"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-airbnb font-semibold transition-all flex items-center justify-center space-x-2"
                >
                  <FiSearch size={20} />
                  <span>Rechercher</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiHome className="text-primary-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Propriétés Vérifiées</h3>
              <p className="text-gray-600">
                Toutes nos propriétés sont vérifiées et proposées par des promoteurs certifiés
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiMapPin className="text-primary-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Partout en Tunisie</h3>
              <p className="text-gray-600">
                Des propriétés dans toutes les régions : Tunis, Sousse, Sfax, Hammamet et plus
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTrendingUp className="text-primary-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Prix en Dinars</h3>
              <p className="text-gray-600">
                Tous les prix affichés en dinars tunisiens (DT) pour plus de transparence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Propriétés en Vedette</h2>
              <p className="text-gray-600">Découvrez nos meilleures offres</p>
            </div>
            <Link
              to="/properties"
              className="text-primary-500 hover:text-primary-600 font-semibold flex items-center space-x-2"
            >
              <span>Voir tout</span>
              <span>→</span>
            </Link>
          </div>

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
            <div className="text-center py-12">
              <p className="text-gray-500">Aucune propriété disponible pour le moment</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Vous êtes promoteur ?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Rejoignez notre plateforme et commencez à vendre vos propriétés dès aujourd'hui
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-primary-500 hover:bg-gray-50 px-8 py-4 rounded-airbnb font-semibold text-lg transition-all shadow-airbnb-hover"
          >
            Créer un compte promoteur
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
