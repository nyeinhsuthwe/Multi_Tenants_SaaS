import bcrypt from 'bcryptjs'

import { env } from './env.js'
import { UserModel } from '../models/User.js'

export async function ensurePlatformAdmin() {
  const existing = await UserModel.findOne({
    email: env.platformAdminEmail,
    role: 'platform_admin',
  })

  if (existing) return

  const passwordHash = await bcrypt.hash(env.platformAdminPassword, 10)
  await UserModel.create({
    name: env.platformAdminName,
    email: env.platformAdminEmail,
    passwordHash,
    role: 'platform_admin',
  })
}
