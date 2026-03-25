import { Router } from 'express'

import { createStaff, deleteStaff, listStaff, updateStaff } from '../controllers/staffController.js'
import { authMiddleware } from '../middlewares/auth.js'
import { tenantMiddleware } from '../middlewares/tenant.js'

export const staffRouter = Router()

staffRouter.use(authMiddleware, tenantMiddleware)

staffRouter.get('/', listStaff)
staffRouter.post('/', createStaff)
staffRouter.patch('/:id', updateStaff)
staffRouter.delete('/:id', deleteStaff)
