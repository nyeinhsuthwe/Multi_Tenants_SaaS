import { Router } from 'express'

import {
  createPromotion,
  deletePromotion,
  listPromotions,
  listPromotionsPublic,
  listPromotionsByTenantPublic,
  updatePromotion,
} from '../controllers/promotionsController.js'
import { authMiddleware } from '../middlewares/auth.js'
import { tenantMiddleware } from '../middlewares/tenant.js'
import { promotionUpload } from '../middlewares/upload.js'

export const promotionsRouter = Router()

promotionsRouter.get('/public', listPromotionsPublic)
promotionsRouter.get('/public/:tenantId', listPromotionsByTenantPublic)

promotionsRouter.use(authMiddleware, tenantMiddleware)

promotionsRouter.get('/', listPromotions)
promotionsRouter.post('/', promotionUpload, createPromotion)
promotionsRouter.patch('/:id', promotionUpload, updatePromotion)
promotionsRouter.delete('/:id', deletePromotion)
