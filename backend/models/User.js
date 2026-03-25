import { Schema, model } from 'mongoose'

const userSchema = new Schema(
  {
    tenantId: {
      type: Schema.Types.ObjectId,
      ref: 'Tenant',
      required: function requiredTenantId() {
        return this.role === 'tenant'
      },
    },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['tenant', 'platform_admin', 'customer'],
      default: 'tenant',
    },
  },
  { timestamps: true }
)

export const UserModel = model('User', userSchema)
