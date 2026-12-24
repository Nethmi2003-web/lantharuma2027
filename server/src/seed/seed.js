import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from '../config/db.js'
import Admin from '../models/Admin.js'
import Event from '../models/Event.js'
import Performer from '../models/Performer.js'
import Gallery from '../models/Gallery.js'
import Sponsor from '../models/Sponsor.js'
import Merchandise from '../models/Merchandise.js'
import Announcement from '../models/Announcement.js'

// Seeds placeholder content. All data is clearly marked as placeholder —
// replace via the admin dashboard with official information.
const seed = async () => {
  await connectDB()

  const existingAdmin = await Admin.findOne({ email: 'admin@lantharuma.local' })
  if (!existingAdmin) {
    await Admin.create({
      name: 'Super Admin',
      email: 'admin@lantharuma.local',
      password: 'ChangeMe123!',
      role: 'super_admin',
    })
    console.log('Created default admin: admin@lantharuma.local / ChangeMe123!')
  }

  if ((await Event.countDocuments()) === 0) {
    await Event.create({
      title: 'ලන්තෑරුම 2027',
      titleSi: 'Lantharuma 2027',
      tagline: '[Placeholder] The lantern-lit celebration returns.',
      description: '[Placeholder] Official event description will be published here once confirmed by the organizing committee.',
      venue: '[Placeholder Venue]',
      venueSi: '[Placeholder Venue (SI)]',
      highlights: ['[Placeholder] Live performances', '[Placeholder] Cultural showcases', '[Placeholder] Food & craft stalls'],
      contactEmail: 'contact@lantharuma.example',
      socialLinks: {},
      isPublished: true,
    })
    console.log('Seeded placeholder event')
  }

  if ((await Performer.countDocuments()) === 0) {
    await Performer.insertMany([
      { name: '[Placeholder Performer]', category: 'Music', bio: 'Details to be announced.', isPublished: true, order: 1 },
      { name: '[Placeholder Performer]', category: 'Dance', bio: 'Details to be announced.', isPublished: true, order: 2 },
    ])
    console.log('Seeded placeholder performers')
  }

  if ((await Gallery.countDocuments()) === 0) {
    await Gallery.create({ title: '[Placeholder] Event photo', mediaType: 'image', url: '', category: 'General', isPublished: false })
    console.log('Seeded placeholder gallery entry (unpublished)')
  }

  if ((await Sponsor.countDocuments()) === 0) {
    await Sponsor.create({ name: '[Placeholder Sponsor]', tier: 'partner', logo: '', isPublished: false })
    console.log('Seeded placeholder sponsor (unpublished)')
  }

  if ((await Merchandise.countDocuments()) === 0) {
    await Merchandise.create({ name: '[Placeholder] Event T-Shirt', price: 0, image: '', category: 'Apparel', isPublished: false })
    console.log('Seeded placeholder merchandise (unpublished)')
  }

  if ((await Announcement.countDocuments()) === 0) {
    await Announcement.create({
      title: 'Welcome to ලන්තෑරුම 2027',
      message: '[Placeholder] Official announcements will appear here.',
      type: 'info',
      isActive: true,
    })
    console.log('Seeded placeholder announcement')
  }

  await mongoose.disconnect()
  console.log('Seed complete')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
