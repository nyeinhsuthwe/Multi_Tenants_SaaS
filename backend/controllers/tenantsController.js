import bcrypt from 'bcryptjs'

import { TenantModel } from '../models/Tenant.js'
import { UserModel } from '../models/User.js'
import { PaymentModel } from '../models/Payment.js'
import { PurchaseModel } from '../models/Purchase.js'

const PLAN_CONFIG = {
  full: { months: 1, discount: 0, monthlyPrice: 120 },
  '6months': { months: 6, discount: 10, monthlyPrice: 120 },
  '12months': { months: 12, discount: 20, monthlyPrice: 120 },
}

function addMonths(date, months) {
  const copy = new Date(date)
  copy.setMonth(copy.getMonth() + months)
  return copy
}

export async function registerTenant(req, res, next) {
  try {
    const { companyName, companyEmail, adminName, adminEmail } = req.body ?? {}

    if (!companyName || !companyEmail || !adminName || !adminEmail) {
      return res.status(400).json({ message: 'Missing registration fields.' })
    }

    const existingTenant = await TenantModel.findOne({ companyEmail })
    if (existingTenant) {
      return res.status(409).json({ message: 'Tenant already exists for this email.' })
    }

    const logoUrl = req.file ? `/uploads/tenants/${req.file.filename}` : undefined

    const tenant = await TenantModel.create({
      companyName,
      companyEmail,
      status: 'pending',
      logoUrl,
    })

    return res.status(201).json({
      tenantId: tenant._id,
      status: tenant.status,
    })
  } catch (error) {
    return next(error)
  }
}

export async function createTenantByPlatform(req, res, next) {
  try {
    const {
      tenantId,
      companyName,
      companyEmail,
      adminName,
      adminEmail,
      adminPassword,
      status,
    } = req.body ?? {}

    if ((!tenantId && (!companyName || !companyEmail)) || !adminName || !adminEmail || !adminPassword) {
      return res.status(400).json({ message: 'Missing tenant fields.' })
    }

    let tenant = null

    if (tenantId) {
      tenant = await TenantModel.findById(tenantId)
      if (!tenant) {
        return res.status(404).json({ message: 'Tenant not found.' })
      }
    } else {
      const existingTenant = await TenantModel.findOne({ companyEmail })
      if (existingTenant) {
        return res.status(409).json({ message: 'Tenant already exists for this email.' })
      }
      const logoUrl = req.file ? `/uploads/tenants/${req.file.filename}` : undefined

      tenant = await TenantModel.create({
        companyName,
        companyEmail,
        status: status ?? 'active',
        approvedByPlatform: true,
        logoUrl,
      })
    }

    const existingUser = await UserModel.findOne({ email: adminEmail })
    if (existingUser) {
      return res.status(409).json({ message: 'Admin user already exists.' })
    }

    const passwordHash = await bcrypt.hash(adminPassword, 10)
    const user = await UserModel.create({
      tenantId: tenant._id,
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'tenant',
    })

    tenant.approvedByPlatform = true
    if (status) tenant.status = status
    if (tenant.status === 'pending') tenant.status = 'active'
    await tenant.save()

    return res.status(201).json({
      tenantId: tenant._id,
      status: tenant.status,
      adminUserId: user._id,
    })
  } catch (error) {
    return next(error)
  }
}

export async function listTenants(req, res, next) {
  try {
    const tenants = await TenantModel.find().sort({ createdAt: -1 }).lean()
    return res.json(
      tenants.map((tenant) => ({
        id: tenant._id,
        companyName: tenant.companyName,
        companyEmail: tenant.companyEmail,
        status: tenant.status,
        approvedByPlatform: tenant.approvedByPlatform,
        plan: tenant.plan ?? null,
        logoUrl: tenant.logoUrl ?? null,
      })),
    )
  } catch (error) {
    return next(error)
  }
}

export async function listPublicTenants(req, res, next) {
  try {
    const tenants = await TenantModel.find({
      status: 'active',
      approvedByPlatform: true,
    })
      .sort({ createdAt: -1 })
      .lean()

    return res.json(
      tenants.map((tenant) => ({
        id: tenant._id,
        companyName: tenant.companyName,
        logoUrl: tenant.logoUrl ?? null,
      })),
    )
  } catch (error) {
    return next(error)
  }
}

export async function purchasePlan(req, res, next) {
  try {
    const { tenantId, planType } = req.body ?? {}

    if (!tenantId || !planType || !PLAN_CONFIG[planType]) {
      return res.status(400).json({ message: 'Invalid tenant or plan selection.' })
    }
    if (!req.file) {
      return res.status(400).json({ message: 'Transaction receipt image is required.' })
    }

    const tenant = await TenantModel.findById(tenantId)
    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found.' })
    }

    const config = PLAN_CONFIG[planType]
    const startDate = new Date()
    const endDate = addMonths(startDate, config.months)
    const subtotal = config.monthlyPrice * config.months
    const discountedAmount = Math.round(subtotal * (1 - config.discount / 100))

    const receiptImageUrl = `/uploads/purchases/${req.file.filename}`

    const purchase = await PurchaseModel.create({
      tenantId: tenant._id,
      planType,
      amount: discountedAmount,
      discountPercent: config.discount,
      startDate,
      endDate,
      receiptImageUrl,
      status: 'pending',
    })

    return res.status(200).json({
      message: 'Purchase submitted for review.',
      tenantId: tenant._id,
      status: 'pending',
      plan: {
        type: planType,
        price: discountedAmount,
        discountPercent: config.discount,
        startDate,
        endDate,
      },
      purchaseId: purchase._id,
      receiptImageUrl,
    })
  } catch (error) {
    return next(error)
  }
}

export async function listPurchases(req, res, next) {
  try {
    const purchases = await PurchaseModel.find()
      .populate('tenantId', 'companyName companyEmail logoUrl')
      .sort({ createdAt: -1 })
      .lean()

    return res.json(
      purchases.map((purchase) => ({
        id: purchase._id,
        tenantId: purchase.tenantId?._id ?? purchase.tenantId,
        tenantName: purchase.tenantId?.companyName ?? 'Unknown tenant',
        ownerEmail: purchase.tenantId?.companyEmail ?? '',
        tenantLogoUrl: purchase.tenantId?.logoUrl ?? null,
        planType: purchase.planType,
        amount: purchase.amount,
        discountPercent: purchase.discountPercent,
        startDate: purchase.startDate,
        endDate: purchase.endDate,
        status: purchase.status,
        receiptImageUrl: purchase.receiptImageUrl,
        createdAt: purchase.createdAt,
        approvedAt: purchase.approvedAt ?? null,
      })),
    )
  } catch (error) {
    return next(error)
  }
}

export async function approvePurchase(req, res, next) {
  try {
    const { purchaseId } = req.params

    const purchase = await PurchaseModel.findById(purchaseId)
    if (!purchase) {
      return res.status(404).json({ message: 'Purchase not found.' })
    }

    if (purchase.status !== 'pending') {
      return res.status(400).json({ message: 'Purchase has already been processed.' })
    }

    const tenant = await TenantModel.findById(purchase.tenantId)
    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found.' })
    }

    await PaymentModel.create({
      tenantId: tenant._id,
      planType: purchase.planType,
      amount: purchase.amount,
      discountPercent: purchase.discountPercent,
      startDate: purchase.startDate,
      endDate: purchase.endDate,
      status: 'paid',
    })

    tenant.status = 'active'
    tenant.plan = {
      type: purchase.planType,
      price: purchase.amount,
      discountPercent: purchase.discountPercent,
      startDate: purchase.startDate,
      endDate: purchase.endDate,
    }
    tenant.approvedByPlatform = true
    await tenant.save()

    purchase.status = 'approved'
    purchase.approvedAt = new Date()
    await purchase.save()

    return res.json({
      message: 'Purchase approved.',
      purchaseId: purchase._id,
      status: purchase.status,
    })
  } catch (error) {
    return next(error)
  }
}

export async function rejectPurchase(req, res, next) {
  try {
    const { purchaseId } = req.params
    const purchase = await PurchaseModel.findById(purchaseId)
    if (!purchase) {
      return res.status(404).json({ message: 'Purchase not found.' })
    }
    if (purchase.status !== 'pending') {
      return res.status(400).json({ message: 'Purchase has already been processed.' })
    }
    purchase.status = 'rejected'
    await purchase.save()

    return res.json({
      message: 'Purchase rejected.',
      purchaseId: purchase._id,
      status: purchase.status,
    })
  } catch (error) {
    return next(error)
  }
}

export async function approveTenant(req, res, next) {
  try {
    const { tenantId } = req.params

    const tenant = await TenantModel.findById(tenantId)
    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found.' })
    }

    tenant.approvedByPlatform = true
    if (tenant.status === 'pending') {
      tenant.status = 'active'
    }
    await tenant.save()

    return res.json({
      message: 'Tenant approved.',
      tenantId: tenant._id,
      status: tenant.status,
      approvedByPlatform: tenant.approvedByPlatform,
    })
  } catch (error) {
    return next(error)
  }
}

export async function getTenantProfile(req, res, next) {
  try {
    const tenantId = req.tenantId
    if (!tenantId) {
      return res.status(401).json({ message: 'Tenant context missing.' })
    }

    const tenant = await TenantModel.findById(tenantId).lean()
    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found.' })
    }

    const adminUser = await UserModel.findById(req.user?.userId).lean()

    return res.json({
      id: tenant._id,
      companyName: tenant.companyName,
      companyEmail: tenant.companyEmail,
      status: tenant.status,
      plan: tenant.plan ?? null,
      approvedByPlatform: tenant.approvedByPlatform,
      logoUrl: tenant.logoUrl ?? null,
      adminName: adminUser?.name ?? null,
      adminEmail: adminUser?.email ?? null,
    })
  } catch (error) {
    return next(error)
  }
}

export async function updateTenantProfile(req, res, next) {
  try {
    const tenantId = req.tenantId
    if (!tenantId) {
      return res.status(401).json({ message: 'Tenant context missing.' })
    }

    const { companyName, companyEmail, adminName, adminEmail, password } = req.body ?? {}

    const tenant = await TenantModel.findById(tenantId)
    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found.' })
    }

    if (companyEmail && companyEmail !== tenant.companyEmail) {
      const existingTenant = await TenantModel.findOne({ companyEmail })
      if (existingTenant && existingTenant._id.toString() !== tenantId.toString()) {
        return res.status(409).json({ message: 'Company email already in use.' })
      }
      tenant.companyEmail = companyEmail
    }

    if (companyName) {
      tenant.companyName = companyName
    }

    if (req.file) {
      tenant.logoUrl = `/uploads/tenants/${req.file.filename}`
    }

    await tenant.save()

    let user = null
    if (req.user?.userId) {
      user = await UserModel.findById(req.user.userId)
      if (user) {
        if (adminEmail && adminEmail !== user.email) {
          const existingUser = await UserModel.findOne({ email: adminEmail })
          if (existingUser && existingUser._id.toString() !== user._id.toString()) {
            return res.status(409).json({ message: 'Admin email already in use.' })
          }
          user.email = adminEmail
        }
        if (adminName) {
          user.name = adminName
        }
        if (password) {
          user.passwordHash = await bcrypt.hash(password, 10)
        }
        await user.save()
      }
    }

    return res.json({
      message: 'Profile updated.',
      tenant: {
        id: tenant._id,
        companyName: tenant.companyName,
        companyEmail: tenant.companyEmail,
        logoUrl: tenant.logoUrl ?? null,
      },
      admin: user
        ? {
            id: user._id,
            name: user.name,
            email: user.email,
          }
        : null,
    })
  } catch (error) {
    return next(error)
  }
}
