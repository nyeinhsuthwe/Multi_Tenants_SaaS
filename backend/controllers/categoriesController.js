import { CategoryModel } from '../models/Category.js'
import { TenantModel } from '../models/Tenant.js'

export async function listCategories(req, res, next) {
  try {
    const categories = await CategoryModel.find({ tenantId: req.tenantId })
      .sort({ createdAt: -1 })
      .lean()
    return res.json(categories)
  } catch (error) {
    return next(error)
  }
}

export async function listCategoriesByTenantPublic(req, res, next) {
  try {
    const { tenantId } = req.params
    const tenant = await TenantModel.findById(tenantId).lean()
    if (!tenant || tenant.status !== 'active' || !tenant.approvedByPlatform) {
      return res.status(404).json({ message: 'Tenant not available.' })
    }
    const categories = await CategoryModel.find({ tenantId })
      .sort({ createdAt: -1 })
      .lean()
    return res.json(categories)
  } catch (error) {
    return next(error)
  }
}

export async function createCategory(req, res, next) {
  try {
    const { name, description } = req.body ?? {}
    if (!name) {
      return res.status(400).json({ message: 'Category name is required.' })
    }

    const imageUrl = req.file ? `/uploads/categories/${req.file.filename}` : undefined

    const category = await CategoryModel.create({
      tenantId: req.tenantId,
      name,
      description,
      imageUrl,
    })

    return res.status(201).json(category)
  } catch (error) {
    return next(error)
  }
}

export async function updateCategory(req, res, next) {
  try {
    const { id } = req.params
    const updates = { ...req.body }
    if (req.file) {
      updates.imageUrl = `/uploads/categories/${req.file.filename}`
    }

    const category = await CategoryModel.findOneAndUpdate(
      { _id: id, tenantId: req.tenantId },
      updates,
      { new: true }
    )

    if (!category) {
      return res.status(404).json({ message: 'Category not found.' })
    }

    return res.json(category)
  } catch (error) {
    return next(error)
  }
}

export async function deleteCategory(req, res, next) {
  try {
    const { id } = req.params
    const category = await CategoryModel.findOneAndDelete({ _id: id, tenantId: req.tenantId })
    if (!category) {
      return res.status(404).json({ message: 'Category not found.' })
    }
    return res.json({ message: 'Category deleted.' })
  } catch (error) {
    return next(error)
  }
}
