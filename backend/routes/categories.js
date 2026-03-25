import { Router } from 'express'

import {
  createCategory,
  deleteCategory,
  listCategories,
  listCategoriesByTenantPublic,
  updateCategory,
} from '../controllers/categoriesController.js'
import { authMiddleware } from '../middlewares/auth.js'
import { tenantMiddleware } from '../middlewares/tenant.js'
import { categoryUpload } from '../middlewares/upload.js'

export const categoriesRouter = Router()

categoriesRouter.get('/public/:tenantId', listCategoriesByTenantPublic)

categoriesRouter.use(authMiddleware, tenantMiddleware)

categoriesRouter.get('/', listCategories)
categoriesRouter.post('/', categoryUpload, createCategory)
categoriesRouter.patch('/:id', categoryUpload, updateCategory)
categoriesRouter.delete('/:id', deleteCategory)
