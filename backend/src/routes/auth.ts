import { Router } from 'express'

export const authRouter = Router()

authRouter.post('/login', (_req, res) => {
  res.json({ message: 'Login placeholder' })
})

authRouter.post('/refresh', (_req, res) => {
  res.json({ message: 'Refresh placeholder' })
})
