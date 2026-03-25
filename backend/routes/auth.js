import { Router } from 'express'

import { login, registerCustomer } from '../controllers/authController.js'

export const authRouter = Router()

authRouter.post('/login', login)
authRouter.post('/register/customer', registerCustomer)

authRouter.post('/refresh', (_req, res) => {
  res.json({ message: 'Refresh placeholder' })
})
