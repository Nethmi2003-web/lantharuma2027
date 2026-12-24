import mongoose from 'mongoose'

const merchandiseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    nameSi: { type: String, default: '' },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    category: { type: String, default: 'Apparel' },
    stock: { type: Number, default: 0, min: 0 },
    sizes: [{ type: String }],
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export default mongoose.model('Merchandise', merchandiseSchema)
