import { Router } from 'express'

import {
  createFood,
  deleteFood,
  listFoods,
  updateFood,
  listFoodsByTenantPublic,
} from '../controllers/foodsController.js'
import { authMiddleware } from '../middlewares/auth.js'
import { tenantMiddleware } from '../middlewares/tenant.js'
import { foodUpload } from '../middlewares/upload.js'

export const foodsRouter = Router()

foodsRouter.get('/public/:tenantId', listFoodsByTenantPublic)

foodsRouter.use(authMiddleware, tenantMiddleware)

foodsRouter.get('/', listFoods)
foodsRouter.post('/', foodUpload, createFood)
foodsRouter.patch('/:id', foodUpload, updateFood)
foodsRouter.delete('/:id', deleteFood)
