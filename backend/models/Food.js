import { Schema, model } from 'mongoose'

const foodSchema = new Schema(
  {
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    isAvailable: { type: Boolean, default: true },
    imageUrl: { type: String },
  },
  { timestamps: true }
)

export const FoodModel = model('Food', foodSchema)
