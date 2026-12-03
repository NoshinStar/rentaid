import mongoose from 'mongoose'
import Booking from '../models/Booking.js'
import RentInvoice from '../models/RentInvoice.js'

// 'overdue' is worked out from the due date, it is not stored
function withStatus(invoice) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  let status = invoice.status
  if (status === 'due' && new Date(invoice.dueDate) < today) status = 'overdue'
  return { ...invoice, status }
}

// Landlord: create an invoice for one of my accepted bookings
export async function createInvoice(req, res) {
  const { bookingId, title, amount, dueDate } = req.body

  const booking = await Booking.findById(bookingId)
  if (!booking) return res.status(404).json({ message: 'Booking not found' })
  if (!booking.landlord.equals(req.user._id)) {
    return res.status(403).json({ message: 'This booking is not yours' })
  }
  if (booking.status !== 'accepted') {
    return res.status(400).json({ message: 'Invoices can only be created for accepted bookings' })
  }

  const invoice = await RentInvoice.create({
    booking: booking._id,
    listing: booking.listing,
    tenant: booking.tenant,
    landlord: booking.landlord,
    title,
    amount,
    dueDate,
  })
  res.status(201).json({ invoice: withStatus(invoice.toObject()) })
}

// Landlord: invoices I created
export async function getIssuedInvoices(req, res) {
  const invoices = await RentInvoice.find({ landlord: req.user._id })
    .sort({ dueDate: -1 })
    .populate('listing', 'title area')
    .populate('tenant', 'name phone')
    .lean()
  res.json({ invoices: invoices.map(withStatus) })
}

// Tenant: invoices addressed to me
export async function getMyInvoices(req, res) {
  const invoices = await RentInvoice.find({ tenant: req.user._id })
    .sort({ dueDate: -1 })
    .populate('listing', 'title area')
    .populate('landlord', 'name phone')
    .lean()
  res.json({ invoices: invoices.map(withStatus) })
}

// Finds an invoice and checks that it belongs to the signed-in landlord
async function findOwnInvoice(req, res) {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) {
    res.status(404).json({ message: 'Invoice not found' })
    return null
  }
  const invoice = await RentInvoice.findById(id)
  if (!invoice) {
    res.status(404).json({ message: 'Invoice not found' })
    return null
  }
  if (!invoice.landlord.equals(req.user._id)) {
    res.status(403).json({ message: 'You can only change your own invoices' })
    return null
  }
  return invoice
}

export async function markPaid(req, res) {
  const invoice = await findOwnInvoice(req, res)
  if (!invoice) return

  if (invoice.status === 'paid') {
    return res.status(400).json({ message: 'This invoice is already paid' })
  }

  invoice.status = 'paid'
  invoice.paidAt = new Date()
  await invoice.save()
  res.json({ invoice: withStatus(invoice.toObject()) })
}

export async function deleteInvoice(req, res) {
  const invoice = await findOwnInvoice(req, res)
  if (!invoice) return

  if (invoice.status === 'paid') {
    return res.status(400).json({ message: 'Paid invoices cannot be deleted' })
  }

  await invoice.deleteOne()
  res.json({ message: 'Invoice deleted' })
}