import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import axios from 'axios'
import { FiMapPin, FiArrowLeft, FiPhone, FiMail } from 'react-icons/fi'
import { IoBed } from 'react-icons/io5'
import { MdBathtub } from 'react-icons/md'
import { BiArea } from 'react-icons/bi'
import { toast } from 'react-toastify'

const PropertyDetails = () => {
  const { id } = useParams()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentImage, setCurrentImage] = useState(0)
  const API_URL = import.meta.env.VITE_API_BASE_URL

  useEffect(() => {
    fetchProperty()
  }, [id])

  const fetchProperty = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/properties/${id}`)
      setProperty(response.data.property)
    } catch (error) {
      console.error('Error fetching property:', error)
      toast.error('Propriété introuvable')
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-TN').format(price)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Propriété introuvable</h2>
          <Link to="/properties" className="text-primary-500 hover:text-primary-600">
            Retour aux propriétés
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{property.title} | Tunisia Real Estate</title>
        <meta name="description" content={property.description} />
      </Helmet>

      <div className="bg-gray-50 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            to="/properties"
            className="inline-flex items-center text-gray-600 hover:text-primary-500 mb-6"
          >
            <FiArrowLeft className="mr-2" />
            Retour aux propriétés
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="bg-white rounded-airbnb overflow-hidden shadow-airbnb mb-6">
                <div className="relative h-96">
                  <img
                    src={property.images?.[currentImage] || '/placeholder-property.jpg'}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {property.images && property.images.length > 1 && (
                  <div className="flex gap-2 p-4 overflow-x-auto">
                    {property.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${property.title} ${index + 1}`}
                        onClick={() => setCurrentImage(index)}
                        className={`w-20 h-20 object-cover rounded-lg cursor-pointer ${
                          currentImage === index ? 'ring-2 ring-primary-500' : ''
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Property Info */}
              <div className="bg-white rounded-airbnb shadow-airbnb p-6 mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{property.title}</h1>
                
                <div className="flex items-center text-gray-600 mb-6">
                  <FiMapPin size={20} className="mr-2" />
                  <span className="text-lg">{property.location}</span>
                </div>

                <div className="flex items-center space-x-8 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center space-x-2">
                    <IoBed size={24} className="text-gray-400" />
                    <span className="text-lg font-semibold">{property.bedrooms} Chambres</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MdBathtub size={24} className="text-gray-400" />
                    <span className="text-lg font-semibold">{property.bathrooms} Salles de bain</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BiArea size={24} className="text-gray-400" />
                    <span className="text-lg font-semibold">{property.area} m²</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {property.description}
                  </p>
                </div>

                {property.amenities && property.amenities.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-3">Équipements</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {property.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center text-gray-600">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Price Card */}
              <div className="bg-white rounded-airbnb shadow-airbnb p-6 sticky top-24">
                <div className="mb-6">
                  <p className="text-gray-600 text-sm mb-1">Prix</p>
                  <p className="text-3xl font-bold text-primary-500">
                    {formatPrice(property.price)} DT
                  </p>
                </div>

                {property.promoter && (
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Promoteur</h3>
                    <div className="mb-4">
                      <p className="font-semibold text-lg text-gray-900">{property.promoter.name}</p>
                      {property.promoter.company && (
                        <p className="text-sm text-gray-600">{property.promoter.company}</p>
                      )}
                    </div>
                    
                    <div className="space-y-3">
                      {property.promoter.phone && (
                        <a
                          href={`tel:${property.promoter.phone}`}
                          className="flex items-center space-x-2 text-gray-600 hover:text-primary-500"
                        >
                          <FiPhone size={18} />
                          <span>{property.promoter.phone}</span>
                        </a>
                      )}
                      {property.promoter.email && (
                        <a
                          href={`mailto:${property.promoter.email}`}
                          className="flex items-center space-x-2 text-gray-600 hover:text-primary-500"
                        >
                          <FiMail size={18} />
                          <span>{property.promoter.email}</span>
                        </a>
                      )}
                    </div>

                    <button className="btn-primary w-full mt-6">
                      Contacter le promoteur
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default PropertyDetails
