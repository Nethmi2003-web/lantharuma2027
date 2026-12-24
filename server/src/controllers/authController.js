import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'
import asyncHandler from '../utils/asyncHandler.js'
import { ApiError } from '../middleware/errorHandler.js'

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) throw new ApiError(400, 'Email and password are required')
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password')
  if (!admin || !(await admin.comparePassword(password))) {
    throw new ApiError(401, 'Invalid credentials')
  }
  if (!admin.isActive) throw new ApiError(403, 'Account is deactivated')
  res.json({
    success: true,
    data: { token: signToken(admin._id), admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role } },
  })
})

export const me = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.admin })
})

export const listAdmins = asyncHandler(async (req, res) => {
  const admins = await Admin.find().sort({ createdAt: -1 })
  res.json({ success: true, data: admins })
})

export const createAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body
  if (!name || !email || !password) throw new ApiError(400, 'Name, email and password are required')
  const exists = await Admin.findOne({ email: email.toLowerCase() })
  if (exists) throw new ApiError(409, 'Email already registered')
  const admin = await Admin.create({ name, email, password, role: role || 'content_manager' })
  res.status(201).json({ success: true, data: admin })
})

export const updateAdmin = asyncHandler(async (req, res) => {
  const { name, email, role, isActive, password } = req.body
  const admin = await Admin.findById(req.params.id)
  if (!admin) throw new ApiError(404, 'Admin not found')
  if (name) admin.name = name
  if (email) admin.email = email.toLowerCase()
  if (role) admin.role = role
  if (typeof isActive === 'boolean') admin.isActive = isActive
  if (password) admin.password = password
  await admin.save()
  res.json({ success: true, data: admin })
})

export const deleteAdmin = asyncHandler(async (req, res) => {
  if (req.params.id === String(req.admin._id)) throw new ApiError(400, 'You cannot delete your own account')
  const admin = await Admin.findByIdAndDelete(req.params.id)
  if (!admin) throw new ApiError(404, 'Admin not found')
  res.json({ success: true, message: 'Deleted' })
})

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body
  const admin = await Admin.findById(req.admin._id).select('+password')
  if (!(await admin.comparePassword(currentPassword))) throw new ApiError(401, 'Current password is incorrect')
  admin.password = newPassword
  await admin.save()
  res.json({ success: true, message: 'Password updated' })
})
