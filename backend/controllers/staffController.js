import { StaffModel } from '../models/Staff.js'

export async function listStaff(req, res, next) {
  try {
    const staff = await StaffModel.find({ tenantId: req.tenantId }).lean()
    return res.json(staff)
  } catch (error) {
    return next(error)
  }
}

export async function createStaff(req, res, next) {
  try {
    const { name, role, email, phone } = req.body ?? {}

    if (!name || !role || !email || !phone) {
      return res.status(400).json({ message: 'Name, role, email, and phone are required.' })
    }

    const staff = await StaffModel.create({
      tenantId: req.tenantId,
      name,
      role,
      email,
      phone,
    })

    return res.status(201).json(staff)
  } catch (error) {
    return next(error)
  }
}

export async function updateStaff(req, res, next) {
  try {
    const { id } = req.params
    const updates = req.body

    const staff = await StaffModel.findOneAndUpdate(
      { _id: id, tenantId: req.tenantId },
      updates,
      { new: true }
    )

    if (!staff) {
      return res.status(404).json({ message: 'Staff member not found.' })
    }

    return res.json(staff)
  } catch (error) {
    return next(error)
  }
}

export async function deleteStaff(req, res, next) {
  try {
    const { id } = req.params
    const staff = await StaffModel.findOneAndDelete({ _id: id, tenantId: req.tenantId })

    if (!staff) {
      return res.status(404).json({ message: 'Staff member not found.' })
    }

    return res.json({ message: 'Staff member deleted.' })
  } catch (error) {
    return next(error)
  }
}
