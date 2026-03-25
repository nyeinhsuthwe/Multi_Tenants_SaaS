export function tenantMiddleware(req, res, next) {
  if (!req.user?.tenantId) {
    return res.status(401).json({ message: 'Tenant authentication required.' })
  }

  if (req.params.tenantId && req.params.tenantId !== req.user.tenantId) {
    return res.status(403).json({ message: 'Tenant mismatch.' })
  }

  req.tenantId = req.user.tenantId
  return next()
}
