import asyncHandler from '../utils/asyncHandler.js'
import { ApiError } from '../middleware/errorHandler.js'
import Event from '../models/Event.js'
import Performer from '../models/Performer.js'
import Gallery from '../models/Gallery.js'
import Sponsor from '../models/Sponsor.js'
import Merchandise from '../models/Merchandise.js'
import Announcement from '../models/Announcement.js'
import { resolveMediaUrl } from './crudFactory.js'

export const getEvent = asyncHandler(async (req, res) => {
  const event = await Event.findOne()
  res.json({ success: true, data: event })
})

export const updateEvent = asyncHandler(async (req, res) => {
  const body = { ...req.body }
  if (body.heroImage) body.heroImage = await resolveMediaUrl(body.heroImage, 'lantharuma/hero')
  if (body.heroVideo) body.heroVideo = await resolveMediaUrl(body.heroVideo, 'lantharuma/videos')
  let event = await Event.findOne()
  if (!event) {
    event = await Event.create(body)
  } else {
    Object.assign(event, body)
    await event.save()
  }
  res.json({ success: true, data: event })
})

export const getStats = asyncHandler(async (req, res) => {
  const [performers, gallery, sponsors, merch, announcements, admins] = await Promise.all([
    Performer.countDocuments(),
    Gallery.countDocuments(),
    Sponsor.countDocuments(),
    Merchandise.countDocuments(),
    Announcement.countDocuments({ isActive: true }),
    (await import('../models/Admin.js')).default.countDocuments(),
  ])
  res.json({
    success: true,
    data: { performers, gallery, sponsors, merch, announcements, admins },
  })
})
