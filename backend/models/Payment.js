import { Schema, model } from 'mongoose'

const paymentSchema = new Schema(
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
      enum: ['paid', 'pending', 'failed'],
      default: 'paid',
    },
  },
  { timestamps: true }
)

export const PaymentModel = model('Payment', paymentSchema)
