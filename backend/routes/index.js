import { Router } from 'express'

import { authRouter } from './auth.js'
import { foodsRouter } from './foods.js'
import { categoriesRouter } from './categories.js'
import { tenantsRouter } from './tenants.js'
import { promotionsRouter } from './promotions.js'

export const apiRouter = Router()

apiRouter.use('/auth', authRouter)
apiRouter.use('/tenants', tenantsRouter)
apiRouter.use('/foods', foodsRouter)
apiRouter.use('/categories', categoriesRouter)
apiRouter.use('/promotions', promotionsRouter)
