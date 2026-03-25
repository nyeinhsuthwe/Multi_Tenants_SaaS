import { Schema, model } from 'mongoose'

const itemSchema = new Schema(
  {
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
  },
  { _id: false }
)

const orderSchema = new Schema(
  {
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true },
    orderNo: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'preparing', 'delivered', 'cancelled'],
      default: 'pending',
    },
    items: { type: [itemSchema], default: [] },
    total: { type: Number, required: true },
  },
  { timestamps: true }
)

export const OrderModel = model('Order', orderSchema)
