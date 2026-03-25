import { Schema, model } from 'mongoose'

const purchaseSchema = new Schema(
  {
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true },
    planType: {
      type: String,
      enum: ['full', '6months', '12months'],
      required: true,
    },
    amount: { type: Number, required: true },
    discountPercent: { type: Number, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    receiptImageUrl: { type: String, required: true },
    approvedAt: { type: Date },
  },
  { timestamps: true }
)

export const PurchaseModel = model('Purchase', purchaseSchema)
