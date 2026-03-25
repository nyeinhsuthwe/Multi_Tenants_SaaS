import { Schema, model } from 'mongoose'

const planSchema = new Schema(
  {
    type: {
      type: String,
      enum: ['full', '6months', '12months'],
      required: true,
    },
    price: { type: Number, required: true },
    discountPercent: { type: Number, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
  },
  { _id: false }
)

const tenantSchema = new Schema(
  {
    companyName: { type: String, required: true },
    companyEmail: { type: String, required: true, unique: true },
    status: {
      type: String,
      enum: ['pending', 'active', 'suspended'],
      default: 'pending',
    },
    logoUrl: { type: String },
    plan: { type: planSchema, required: false },
    approvedByPlatform: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export const TenantModel = model('Tenant', tenantSchema)
