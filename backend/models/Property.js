import mongoose from 'mongoose'

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Description is required']
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true
    },
    type: {
      type: String,
      enum: ['Appartement', 'Maison', 'Villa', 'Studio', 'Terrain', 'Bureau', 'Commerce'],
      required: [true, 'Property type is required']
    },
    bedrooms: {
      type: Number,
      required: true,
      min: 0
    },
    bathrooms: {
      type: Number,
      required: true,
      min: 0
    },
    area: {
      type: Number,
      required: [true, 'Area is required'],
      min: 0
    },
    images: [{
      type: String
    }],
    amenities: [{
      type: String
    }],
    promoter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['available', 'sold', 'pending'],
      default: 'available'
    },
    featured: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
)

// Index for search
propertySchema.index({ title: 'text', description: 'text', location: 'text' })

export default mongoose.model('Property', propertySchema)
