import { Router } from 'express'

import {
  approveTenant,
  createTenantByPlatform,
  getTenantProfile,
  listTenants,
  listPurchases,
  approvePurchase,
  rejectPurchase,
  updateTenantProfile,
  listPublicTenants,
  purchasePlan,
  registerTenant,
} from '../controllers/tenantsController.js'
import { authMiddleware, requirePlatformAdmin } from '../middlewares/auth.js'
import { tenantMiddleware } from '../middlewares/tenant.js'
import { purchaseUpload, tenantLogoUpload } from '../middlewares/upload.js'

export const tenantsRouter = Router()

tenantsRouter.post('/register', tenantLogoUpload, registerTenant)
tenantsRouter.post('/purchase', purchaseUpload, purchasePlan)
tenantsRouter.get('/public', listPublicTenants)
tenantsRouter.get('/me', authMiddleware, tenantMiddleware, getTenantProfile)
tenantsRouter.patch('/me', authMiddleware, tenantMiddleware, tenantLogoUpload, updateTenantProfile)
tenantsRouter.post('/:tenantId/approve', authMiddleware, requirePlatformAdmin, approveTenant)
tenantsRouter.post('/', authMiddleware, requirePlatformAdmin, tenantLogoUpload, createTenantByPlatform)
tenantsRouter.get('/', authMiddleware, requirePlatformAdmin, listTenants)
tenantsRouter.get('/purchases', authMiddleware, requirePlatformAdmin, listPurchases)
tenantsRouter.patch('/purchases/:purchaseId/approve', authMiddleware, requirePlatformAdmin, approvePurchase)
tenantsRouter.patch('/purchases/:purchaseId/reject', authMiddleware, requirePlatformAdmin, rejectPurchase)
