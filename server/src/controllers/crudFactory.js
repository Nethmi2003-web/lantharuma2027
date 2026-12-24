import asyncHandler from '../utils/asyncHandler.js'
import { ApiError } from '../middleware/errorHandler.js'
import cloudinary from '../config/cloudinary.js'

// Resolves a field value that may be a plain URL or a base64 data URL,
// uploading data URLs to Cloudinary. Returns the stored URL string.
export const resolveMediaUrl = async (value, folder = 'lantharuma') => {
  if (!value || typeof value !== 'string') return value || ''
  if (!value.startsWith('data:')) return value
  const result = await cloudinary.uploader.upload(value, { folder, resource_type: 'auto' })
  return result.secure_url
}

// Generic CRUD factory for simple content models.
// opts: { searchFields: [], populate: '', sort: {} }
export const createCrud = (Model, opts = {}) => {
  const { searchFields = [], sort = { order: 1, createdAt: -1 } } = opts

  const list = asyncHandler(async (req, res) => {
    const { page = 1, limit = 50, search = '', published, ...filters } = req.query
    const query = {}
    if (published !== undefined) query.isPublished = published === 'true'
    Object.keys(filters).forEach((k) => {
      if (Model.schema.path(k)) query[k] = filters[k]
    })
    if (search && searchFields.length) {
      query.$or = searchFields.map((f) => ({ [f]: { $regex: search, $options: 'i' } }))
    }
    const skip = (Number(page) - 1) * Number(limit)
    const [items, total] = await Promise.all([
      Model.find(query).sort(sort).skip(skip).limit(Number(limit)),
      Model.countDocuments(query),
    ])
    res.json({ success: true, data: items, pagination: { page: Number(page), limit: Number(limit), total } })
  })

  const get = asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id)
    if (!item) throw new ApiError(404, 'Item not found')
    res.json({ success: true, data: item })
  })

  const create = asyncHandler(async (req, res) => {
    const item = await Model.create(req.body)
    res.status(201).json({ success: true, data: item })
  })

  const update = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!item) throw new ApiError(404, 'Item not found')
    res.json({ success: true, data: item })
  })

  const remove = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id)
    if (!item) throw new ApiError(404, 'Item not found')
    res.json({ success: true, message: 'Deleted' })
  })

  return { list, get, create, update, remove }
}
