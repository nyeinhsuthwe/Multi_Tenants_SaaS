import { Router } from 'express'

export const tenantsRouter = Router()

tenantsRouter.get('/', (_req, res) => {
  res.json([
    { id: 't-1', name: 'Golden Spoon', plan: 'growth' },
    { id: 't-2', name: 'River Bento', plan: 'premium' },
  ])
})
