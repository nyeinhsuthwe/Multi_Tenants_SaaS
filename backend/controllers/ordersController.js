import { OrderModel } from '../models/Order.js'

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export async function listOrders(req, res, next) {
  try {
    const orders = await OrderModel.find({ tenantId: req.tenantId }).lean()
    return res.json(orders)
  } catch (error) {
    return next(error)
  }
}

export async function createOrder(req, res, next) {
  try {
    const { orderNo, status, items } = req.body ?? {}

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order items are required.' })
    }

    const total = calculateTotal(items)
    const order = await OrderModel.create({
      tenantId: req.tenantId,
      orderNo: orderNo ?? `ORD-${Date.now()}`,
      status: status ?? 'pending',
      items,
      total,
    })

    return res.status(201).json(order)
  } catch (error) {
    return next(error)
  }
}

export async function updateOrder(req, res, next) {
  try {
    const { id } = req.params
    const updates = req.body

    const order = await OrderModel.findOneAndUpdate(
      { _id: id, tenantId: req.tenantId },
      updates,
      { new: true }
    )

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' })
    }

    return res.json(order)
  } catch (error) {
    return next(error)
  }
}

export async function deleteOrder(req, res, next) {
  try {
    const { id } = req.params
    const order = await OrderModel.findOneAndDelete({ _id: id, tenantId: req.tenantId })

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' })
    }

    return res.json({ message: 'Order deleted.' })
  } catch (error) {
    return next(error)
  }
}
