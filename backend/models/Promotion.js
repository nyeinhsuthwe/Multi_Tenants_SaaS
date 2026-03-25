import { Schema, model } from 'mongoose'

const promotionSchema = new Schema(
  {
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true },
    title: { type: String, required: true },
    description: { type: String },
    discountType: { type: String, enum: ['percent', 'amount'], default: 'percent' },
    discountValue: { type: Number, required: true },
    minOrderAmount: { type: Number, default: 0 },
    startAt: { type: Date },
    endAt: { type: Date },
    isActive: { type: Boolean, default: true },
    imageUrl: { type: String },
  },
  { timestamps: true }
)

export const PromotionModel = model('Promotion', promotionSchema)
