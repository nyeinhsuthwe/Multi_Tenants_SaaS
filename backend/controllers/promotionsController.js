import { PromotionModel } from '../models/Promotion.js'
import { TenantModel } from '../models/Tenant.js'

function parseNumber(value, fallback = 0) {
  const num = Number(value)
  return Number.isFinite(num) ? num : fallback
}

function parseDate(value) {
  if (!value) return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

function isPromotionActive(promotion, now) {
  if (!promotion.isActive) return false
  if (promotion.startAt && promotion.startAt > now) return false
  if (promotion.endAt && promotion.endAt < now) return false
  return true
}

export async function listPromotions(req, res, next) {
  try {
    const promotions = await PromotionModel.find({ tenantId: req.tenantId })
      .sort({ createdAt: -1 })
      .lean()
    return res.json(promotions)
  } catch (error) {
    return next(error)
  }
}

export async function listPromotionsPublic(req, res, next) {
  try {
    const now = new Date()
    const tenants = await TenantModel.find({ status: 'active', approvedByPlatform: true })
      .select('_id companyName logoUrl')
      .lean()
    const tenantIds = tenants.map((tenant) => tenant._id)
    if (!tenantIds.length) return res.json([])

    const promotions = await PromotionModel.find({ tenantId: { $in: tenantIds } })
      .sort({ createdAt: -1 })
      .lean()

    const tenantMap = new Map(tenants.map((tenant) => [String(tenant._id), tenant]))
    const activePromotions = promotions
      .filter((promo) => isPromotionActive(promo, now))
      .map((promo) => {
        const tenant = tenantMap.get(String(promo.tenantId))
        return {
          ...promo,
          tenantName: tenant?.companyName ?? '',
          tenantLogoUrl: tenant?.logoUrl ?? null,
        }
      })

    return res.json(activePromotions)
  } catch (error) {
    return next(error)
  }
}

export async function listPromotionsByTenantPublic(req, res, next) {
  try {
    const { tenantId } = req.params
    const tenant = await TenantModel.findById(tenantId).lean()
    if (!tenant || tenant.status !== 'active' || !tenant.approvedByPlatform) {
      return res.status(404).json({ message: 'Tenant not available.' })
    }
    const now = new Date()
    const promotions = await PromotionModel.find({ tenantId })
      .sort({ createdAt: -1 })
      .lean()
    const activePromotions = promotions
      .filter((promo) => isPromotionActive(promo, now))
      .map((promo) => ({
        ...promo,
        tenantName: tenant.companyName,
        tenantLogoUrl: tenant.logoUrl ?? null,
      }))
    return res.json(activePromotions)
  } catch (error) {
    return next(error)
  }
}

export async function createPromotion(req, res, next) {
  try {
    const { title, description, discountType, discountValue, minOrderAmount, startAt, endAt, isActive } =
      req.body ?? {}

    if (!title) {
      return res.status(400).json({ message: 'Promotion title is required.' })
    }

    const normalizedDiscountType = discountType === 'amount' ? 'amount' : 'percent'
    const parsedDiscountValue = parseNumber(discountValue)
    if (!parsedDiscountValue || parsedDiscountValue <= 0) {
      return res.status(400).json({ message: 'Discount value must be greater than 0.' })
    }

    const imageUrl = req.file ? `/uploads/promotions/${req.file.filename}` : undefined

    const promotion = await PromotionModel.create({
      tenantId: req.tenantId,
      title,
      description,
      discountType: normalizedDiscountType,
      discountValue: parsedDiscountValue,
      minOrderAmount: parseNumber(minOrderAmount, 0),
      startAt: parseDate(startAt),
      endAt: parseDate(endAt),
      isActive: String(isActive) === 'false' ? false : Boolean(isActive ?? true),
      imageUrl,
    })

    return res.status(201).json(promotion)
  } catch (error) {
    return next(error)
  }
}

export async function updatePromotion(req, res, next) {
  try {
    const { id } = req.params
    const updates = { ...req.body }

    if (updates.discountValue !== undefined) {
      updates.discountValue = parseNumber(updates.discountValue)
    }
    if (updates.minOrderAmount !== undefined) {
      updates.minOrderAmount = parseNumber(updates.minOrderAmount, 0)
    }
    if (updates.startAt !== undefined) {
      updates.startAt = parseDate(updates.startAt)
    }
    if (updates.endAt !== undefined) {
      updates.endAt = parseDate(updates.endAt)
    }
    if (updates.discountType && updates.discountType !== 'amount') {
      updates.discountType = 'percent'
    }
    if (updates.isActive !== undefined) {
      updates.isActive = String(updates.isActive) === 'true'
    }

    if (req.file) {
      updates.imageUrl = `/uploads/promotions/${req.file.filename}`
    }

    const promotion = await PromotionModel.findOneAndUpdate(
      { _id: id, tenantId: req.tenantId },
      updates,
      { new: true }
    )

    if (!promotion) {
      return res.status(404).json({ message: 'Promotion not found.' })
    }

    return res.json(promotion)
  } catch (error) {
    return next(error)
  }
}

export async function deletePromotion(req, res, next) {
  try {
    const { id } = req.params
    const promotion = await PromotionModel.findOneAndDelete({ _id: id, tenantId: req.tenantId })
    if (!promotion) {
      return res.status(404).json({ message: 'Promotion not found.' })
    }
    return res.json({ message: 'Promotion deleted.' })
  } catch (error) {
    return next(error)
  }
}
