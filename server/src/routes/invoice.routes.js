import { Router } from 'express'
import { requireAuth } from '../middlewares/verifyToken.js'
import { requireRole } from '../middlewares/requireRole.js'
import { validate } from '../middlewares/validate.js'
import { createInvoiceSchema } from '../validators/invoice.validator.js'
import {
  createInvoice,
  getIssuedInvoices,
  getMyInvoices,
  markPaid,
  deleteInvoice,
} from '../controllers/invoice.controller.js'

const router = Router()

router.post('/', requireAuth, requireRole('landlord'), validate(createInvoiceSchema), createInvoice)
router.get('/issued', requireAuth, requireRole('landlord'), getIssuedInvoices)
router.get('/mine', requireAuth, requireRole('tenant'), getMyInvoices)
router.patch('/:id/pay', requireAuth, requireRole('landlord'), markPaid)
router.delete('/:id', requireAuth, requireRole('landlord'), deleteInvoice)

export default router