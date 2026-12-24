import { Router } from 'express'
import Performer from '../models/Performer.js'
import Gallery from '../models/Gallery.js'
import Sponsor from '../models/Sponsor.js'
import Merchandise from '../models/Merchandise.js'
import Announcement from '../models/Announcement.js'
import Event from '../models/Event.js'
import { createCrud, resolveMediaUrl } from '../controllers/crudFactory.js'
import { getEvent, updateEvent, getStats } from '../controllers/eventController.js'
import asyncHandler from '../utils/asyncHandler.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()

// ---------- Public ----------
const publicEvent = asyncHandler(async (req, res) => {
  const event = await Event.findOne()
  res.json({ success: true, data: event })
})
router.get('/public/event', publicEvent)
router.get('/public/performers', asyncHandler(async (req, res) => {
  const data = await Performer.find({ isPublished: true }).sort({ order: 1 })
  res.json({ success: true, data })
}))
router.get('/public/gallery', asyncHandler(async (req, res) => {
  const data = await Gallery.find({ isPublished: true }).sort({ order: 1 })
  res.json({ success: true, data })
}))
router.get('/public/sponsors', asyncHandler(async (req, res) => {
  const data = await Sponsor.find({ isPublished: true }).sort({ order: 1 })
  res.json({ success: true, data })
}))
router.get('/public/merchandise', asyncHandler(async (req, res) => {
  const data = await Merchandise.find({ isPublished: true }).sort({ order: 1 })
  res.json({ success: true, data })
}))
router.get('/public/announcements', asyncHandler(async (req, res) => {
  const now = new Date()
  const data = await Announcement.find({
    isActive: true,
    $or: [{ startsAt: null }, { startsAt: { $lte: now } }],
    $and: [{ $or: [{ expiresAt: null }, { expiresAt: { $gte: now } }] }],
  }).sort({ createdAt: -1 })
  res.json({ success: true, data })
}))

// ---------- Admin ----------
const contentRoles = ['super_admin', 'content_manager', 'sponsor_manager', 'merchandise_manager']
router.use(protect)

router.get('/stats', getStats)
router.get('/event', getEvent)
router.put('/event', authorize('super_admin', 'content_manager'), updateEvent)

// Performers – content roles
const performers = createCrud(Performer, { searchFields: ['name', 'nameSi', 'category'], sort: { order: 1, createdAt: -1 } })
router.get('/performers', authorize(...contentRoles), performers.list)
router.get('/performers/:id', authorize(...contentRoles), performers.get)
router.post('/performers', authorize('super_admin', 'content_manager'), performers.create)
router.put('/performers/:id', authorize('super_admin', 'content_manager'), performers.update)
router.delete('/performers/:id', authorize('super_admin', 'content_manager'), performers.remove)

// Gallery – content roles
const gallery = createCrud(Gallery, { searchFields: ['title', 'category'], sort: { order: 1, createdAt: -1 } })
router.get('/gallery', authorize(...contentRoles), gallery.list)
router.get('/gallery/:id', authorize(...contentRoles), gallery.get)
router.post('/gallery', authorize('super_admin', 'content_manager'), asyncHandler(async (req, res) => {
  const body = { ...req.body }
  if (body.url) body.url = await resolveMediaUrl(body.url, 'lantharuma/gallery')
  if (body.thumbnail) body.thumbnail = await resolveMediaUrl(body.thumbnail, 'lantharuma/gallery')
  const item = await Gallery.create(body)
  res.status(201).json({ success: true, data: item })
}))
router.put('/gallery/:id', authorize('super_admin', 'content_manager'), asyncHandler(async (req, res) => {
  const body = { ...req.body }
  if (body.url) body.url = await resolveMediaUrl(body.url, 'lantharuma/gallery')
  if (body.thumbnail) body.thumbnail = await resolveMediaUrl(body.thumbnail, 'lantharuma/gallery')
  const item = await Gallery.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true })
  res.json({ success: true, data: item })
}))
router.delete('/gallery/:id', authorize('super_admin', 'content_manager'), gallery.remove)

// Sponsors – sponsor roles
const sponsors = createCrud(Sponsor, { searchFields: ['name'], sort: { order: 1, createdAt: -1 } })
router.get('/sponsors', authorize(...contentRoles), sponsors.list)
router.get('/sponsors/:id', authorize(...contentRoles), sponsors.get)
router.post('/sponsors', authorize('super_admin', 'sponsor_manager'), asyncHandler(async (req, res) => {
  const body = { ...req.body }
  if (body.logo) body.logo = await resolveMediaUrl(body.logo, 'lantharuma/sponsors')
  const item = await Sponsor.create(body)
  res.status(201).json({ success: true, data: item })
}))
router.put('/sponsors/:id', authorize('super_admin', 'sponsor_manager'), asyncHandler(async (req, res) => {
  const body = { ...req.body }
  if (body.logo) body.logo = await resolveMediaUrl(body.logo, 'lantharuma/sponsors')
  const item = await Sponsor.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true })
  res.json({ success: true, data: item })
}))
router.delete('/sponsors/:id', authorize('super_admin', 'sponsor_manager'), sponsors.remove)

// Merchandise – merch roles
const merch = createCrud(Merchandise, { searchFields: ['name', 'nameSi', 'category'], sort: { order: 1, createdAt: -1 } })
router.get('/merchandise', authorize(...contentRoles), merch.list)
router.get('/merchandise/:id', authorize(...contentRoles), merch.get)
router.post('/merchandise', authorize('super_admin', 'merchandise_manager'), asyncHandler(async (req, res) => {
  const body = { ...req.body }
  if (body.image) body.image = await resolveMediaUrl(body.image, 'lantharuma/merch')
  const item = await Merchandise.create(body)
  res.status(201).json({ success: true, data: item })
}))
router.put('/merchandise/:id', authorize('super_admin', 'merchandise_manager'), asyncHandler(async (req, res) => {
  const body = { ...req.body }
  if (body.image) body.image = await resolveMediaUrl(body.image, 'lantharuma/merch')
  const item = await Merchandise.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true })
  res.json({ success: true, data: item })
}))
router.delete('/merchandise/:id', authorize('super_admin', 'merchandise_manager'), merch.remove)

// Announcements – content roles
const announcements = createCrud(Announcement, { sort: { createdAt: -1 } })
router.get('/announcements', authorize(...contentRoles), announcements.list)
router.get('/announcements/:id', authorize(...contentRoles), announcements.get)
router.post('/announcements', authorize('super_admin', 'content_manager'), announcements.create)
router.put('/announcements/:id', authorize('super_admin', 'content_manager'), announcements.update)
router.delete('/announcements/:id', authorize('super_admin', 'content_manager'), announcements.remove)

export default router
