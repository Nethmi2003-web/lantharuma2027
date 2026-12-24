import mongoose from 'mongoose'

const performerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    nameSi: { type: String, default: '' },
    category: { type: String, required: true, trim: true },
    bio: { type: String, default: '' },
    bioSi: { type: String, default: '' },
    image: { type: String, default: '' },
    performanceDate: { type: Date, default: null },
    stage: { type: String, default: '' },
    order: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export default mongoose.model('Performer', performerSchema)
