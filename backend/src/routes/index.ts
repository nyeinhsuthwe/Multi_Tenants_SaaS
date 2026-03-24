import { Router } from 'express'

import { authRouter } from './auth'
import { tenantsRouter } from './tenants'

export const apiRouter = Router()

apiRouter.use('/auth', authRouter)
apiRouter.use('/tenants', tenantsRouter)
