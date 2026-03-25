import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

import { env } from '../helper/env.js'
import { UserModel } from '../models/User.js'

export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {}

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const user = await UserModel.findOne({ email }).lean()
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    const matches = await bcrypt.compare(password, user.passwordHash)
    if (!matches) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    const payload = {
      userId: user._id.toString(),
      role: user.role,
    }

    if (user.tenantId) {
      payload.tenantId = user.tenantId.toString()
    }

    const token = jwt.sign(payload, env.jwtAccessSecret, {
      expiresIn: env.jwtAccessExpiresIn,
    })

    return res.json({
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        tenantId: user.tenantId ? user.tenantId.toString() : null,
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function registerCustomer(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {}

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' })
    }

    const existingUser = await UserModel.findOne({ email })
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists.' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await UserModel.create({
      name,
      email,
      passwordHash,
      role: 'customer',
    })

    return res.status(201).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    })
  } catch (error) {
    return next(error)
  }
}
