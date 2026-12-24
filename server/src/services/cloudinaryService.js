import asyncHandler from '../utils/asyncHandler.js'
import { ApiError } from '../middleware/errorHandler.js'
import { v2 as cloudinary } from 'cloudinary'

// Uploads a file buffer/data-URL to Cloudinary. Falls back to storing
// the raw value if it is already a URL (e.g. pasted link).
export const uploadToCloudinary = async (file, folder = 'lantharuma') => {
  if (!file) throw new ApiError(400, 'No file provided')
  const result = await cloudinary.uploader.upload(file, {
    folder,
    resource_type: 'auto',
    eager: file.includes?.('video') ? undefined : undefined,
  })
  return { url: result.secure_url, publicId: result.public_id }
}

export const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return
  await cloudinary.uploader.destroy(publicId)
}

export const asyncCloud = (fn) => asyncHandler(fn)
