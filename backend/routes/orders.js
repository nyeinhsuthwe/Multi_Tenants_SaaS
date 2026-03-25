import { Router } from 'express'

import { createOrder, deleteOrder, listOrders, updateOrder } from '../controllers/ordersController.js'
import { authMiddleware } from '../middlewares/auth.js'
import { tenantMiddleware } from '../middlewares/tenant.js'

export const ordersRouter = Router()

ordersRouter.use(authMiddleware, tenantMiddleware)

ordersRouter.get('/', listOrders)
ordersRouter.post('/', createOrder)
ordersRouter.patch('/:id', updateOrder)
ordersRouter.delete('/:id', deleteOrder)
