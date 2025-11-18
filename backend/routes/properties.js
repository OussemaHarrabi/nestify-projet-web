import express from 'express'
import Property from '../models/Property.js'
import { protect, authorize } from '../middleware/auth.js'

const router = express.Router()

// @route   GET /api/properties
// @desc    Get all properties with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      search,
      minPrice,
      maxPrice,
      bedrooms,
      type,
      location,
      status,
      limit = 20,
      page = 1
    } = req.query

    const query = {}

    // Text search
    if (search) {
      query.$text = { $search: search }
    }

    // Price range
    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) query.price.$gte = Number(minPrice)
      if (maxPrice) query.price.$lte = Number(maxPrice)
    }

    // Bedrooms
    if (bedrooms) {
      query.bedrooms = { $gte: Number(bedrooms) }
    }

    // Type
    if (type) {
      query.type = type
    }

    // Location
    if (location) {
      query.location = { $regex: location, $options: 'i' }
    }

    // Status
    if (status) {
      query.status = status
    } else {
      query.status = 'available' // Default to available properties
    }

    const skip = (Number(page) - 1) * Number(limit)

    const properties = await Property.find(query)
      .populate('promoter', 'name email phone company')
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip(skip)

    const total = await Property.countDocuments(query)

    res.json({
      success: true,
      count: properties.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      properties
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// @route   GET /api/properties/:id
// @desc    Get single property
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'promoter',
      'name email phone company'
    )

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      })
    }

    res.json({
      success: true,
      property
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// @route   POST /api/properties
// @desc    Create property
// @access  Private (Promoter only)
router.post('/', protect, authorize('promoter', 'admin'), async (req, res) => {
  try {
    const propertyData = {
      ...req.body,
      promoter: req.user._id
    }

    const property = await Property.create(propertyData)

    res.status(201).json({
      success: true,
      property
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// @route   PUT /api/properties/:id
// @desc    Update property
// @access  Private (Promoter - own properties only)
router.put('/:id', protect, authorize('promoter', 'admin'), async (req, res) => {
  try {
    let property = await Property.findById(req.params.id)

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      })
    }

    // Check ownership (unless admin)
    if (property.promoter.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this property'
      })
    }

    property = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })

    res.json({
      success: true,
      property
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// @route   DELETE /api/properties/:id
// @desc    Delete property
// @access  Private (Promoter - own properties only)
router.delete('/:id', protect, authorize('promoter', 'admin'), async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      })
    }

    // Check ownership (unless admin)
    if (property.promoter.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this property'
      })
    }

    await property.deleteOne()

    res.json({
      success: true,
      message: 'Property deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// @route   GET /api/properties/promoter/my-properties
// @desc    Get promoter's own properties
// @access  Private (Promoter only)
router.get('/promoter/my-properties', protect, authorize('promoter', 'admin'), async (req, res) => {
  try {
    const properties = await Property.find({ promoter: req.user._id }).sort({ createdAt: -1 })

    res.json({
      success: true,
      count: properties.length,
      properties
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

export default router
