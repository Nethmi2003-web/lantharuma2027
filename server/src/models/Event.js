import mongoose from 'mongoose'

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    titleSi: { type: String, default: '' },
    tagline: { type: String, default: '' },
    description: { type: String, default: '' },
    descriptionSi: { type: String, default: '' },
    date: { type: Date, default: null },
    endDate: { type: Date, default: null },
    venue: { type: String, default: '' },
    venueSi: { type: String, default: '' },
    heroImage: { type: String, default: '' },
    heroVideo: { type: String, default: '' },
    highlights: [{ type: String }],
    socialLinks: {
      facebook: { type: String, default: '' },
      instagram: { type: String, default: '' },
      youtube: { type: String, default: '' },
      tiktok: { type: String, default: '' },
    },
    contactEmail: { type: String, default: '' },
    contactPhone: { type: String, default: '' },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export default mongoose.model('Event', eventSchema)
