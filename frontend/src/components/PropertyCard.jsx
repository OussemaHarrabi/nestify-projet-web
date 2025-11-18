import React from 'react'
import { Link } from 'react-router-dom'
import { FiMapPin } from 'react-icons/fi'
import { IoBed } from 'react-icons/io5'
import { MdBathtub } from 'react-icons/md'
import { BiArea } from 'react-icons/bi'

const PropertyCard = ({ property }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-TN').format(price)
  }

  return (
    <Link to={`/properties/${property._id}`} className="card overflow-hidden group">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.images?.[0] || '/placeholder-property.jpg'}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
          <span className="text-primary-500 font-bold">{formatPrice(property.price)} DT</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-1">
          {property.title}
        </h3>
        
        <div className="flex items-center text-gray-600 mb-4">
          <FiMapPin size={16} className="mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>

        <div className="flex items-center justify-between text-gray-600 text-sm">
          <div className="flex items-center space-x-1">
            <IoBed size={18} />
            <span>{property.bedrooms} ch</span>
          </div>
          <div className="flex items-center space-x-1">
            <MdBathtub size={18} />
            <span>{property.bathrooms} sdb</span>
          </div>
          <div className="flex items-center space-x-1">
            <BiArea size={18} />
            <span>{property.area} m²</span>
          </div>
        </div>

        {property.promoter && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Par <span className="font-semibold text-gray-700">{property.promoter.name}</span>
            </p>
          </div>
        )}
      </div>
    </Link>
  )
}

export default PropertyCard
