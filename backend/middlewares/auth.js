import jwt from 'jsonwebtoken'

import { env } from '../helper/env.js'

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization
  if (!header) {
    return res.status(401).json({ message: 'Authorization header missing.' })
  }

  const [, token] = header.split(' ')
  if (!token) {
    return res.status(401).json({ message: 'Invalid authorization header.' })
  }

  try {
    const payload = jwt.verify(token, env.jwtAccessSecret)
    req.user = payload
    return next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token.' })
  }
}

export function requirePlatformAdmin(req, res, next) {
  if (req.user?.role !== 'platform_admin') {
    return res.status(403).json({ message: 'Platform admin access required.' })
  }
  return next()
}
