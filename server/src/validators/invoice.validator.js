import { z } from 'zod'

export const createInvoiceSchema = z.object({
  bookingId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid booking'),
  title: z.string().trim().min(3, 'Title is too short').max(80, 'Title is too long'),
  amount: z
    .number({ message: 'Enter the amount' })
    .int('Amount must be a whole number')
    .min(1, 'Amount must be at least 1')
    .max(1000000, 'Amount is too high'),
  dueDate: z.coerce.date({ message: 'Choose a due date' }),
})