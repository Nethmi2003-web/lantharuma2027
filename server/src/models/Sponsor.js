import mongoose from 'mongoose'

const sponsorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    tier: { type: String, enum: ['platinum', 'gold', 'silver', 'partner', 'media'], default: 'partner' },
    logo: { type: String, required: true },
    website: { type: String, default: '' },
    description: { type: String, default: '' },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export default mongoose.model('Sponsor', sponsorSchema)
