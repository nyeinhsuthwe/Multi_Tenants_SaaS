import { FoodModel } from '../models/Food.js'
import { TenantModel } from '../models/Tenant.js'

export async function listFoods(req, res, next) {
  try {
    const foods = await FoodModel.find({ tenantId: req.tenantId }).lean()
    return res.json(foods)
  } catch (error) {
    return next(error)
  }
}

export async function listFoodsByTenantPublic(req, res, next) {
  try {
    const { tenantId } = req.params
    const tenant = await TenantModel.findById(tenantId).lean()
    if (!tenant || tenant.status !== 'active' || !tenant.approvedByPlatform) {
      return res.status(404).json({ message: 'Tenant not available.' })
    }
    const foods = await FoodModel.find({ tenantId }).lean()
    return res.json(foods)
  } catch (error) {
    return next(error)
  }
}

export async function createFood(req, res, next) {
  try {
    const { name, category, price, isAvailable, description } = req.body ?? {}
    const parsedPrice = Number(price)

    if (!name || !category || Number.isNaN(parsedPrice)) {
      return res.status(400).json({ message: 'Name, category, and price are required.' })
    }

    const imageUrl = req.file ? `/uploads/foods/${req.file.filename}` : undefined

    const food = await FoodModel.create({
      tenantId: req.tenantId,
      name,
      category,
      price: parsedPrice,
      description,
      isAvailable: isAvailable === undefined ? true : Boolean(isAvailable),
      imageUrl,
    })

    return res.status(201).json(food)
  } catch (error) {
    return next(error)
  }
}

export async function updateFood(req, res, next) {
  try {
    const { id } = req.params
    const updates = { ...req.body }
    if (updates.price !== undefined) {
      const parsedPrice = Number(updates.price)
      if (Number.isNaN(parsedPrice)) {
        return res.status(400).json({ message: 'Invalid price value.' })
      }
      updates.price = parsedPrice
    }
    if (req.file) {
      updates.imageUrl = `/uploads/foods/${req.file.filename}`
    }

    const food = await FoodModel.findOneAndUpdate(
      { _id: id, tenantId: req.tenantId },
      updates,
      { new: true }
    )

    if (!food) {
      return res.status(404).json({ message: 'Food not found.' })
    }

    return res.json(food)
  } catch (error) {
    return next(error)
  }
}

export async function deleteFood(req, res, next) {
  try {
    const { id } = req.params
    const food = await FoodModel.findOneAndDelete({ _id: id, tenantId: req.tenantId })

    if (!food) {
      return res.status(404).json({ message: 'Food not found.' })
    }

    return res.json({ message: 'Food deleted.' })
  } catch (error) {
    return next(error)
  }
}
