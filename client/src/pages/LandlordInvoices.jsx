
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { api } from '../services/api'
import Spinner from '../components/Spinner'
import StatusBadge from '../components/StatusBadge'
import ConfirmModal from '../components/ConfirmModal'
import { taka, formatDate, errorMessage } from '../utils/format'

const inputCls = 'h-11 w-full rounded-lg border border-[#D9CFC4] bg-white px-3 text-sm'
const labelCls = 'mb-1 mt-4 block text-xs font-bold uppercase tracking-wide text-muted'
const emptyForm = { bookingId: '', title: '', amount: '', dueDate: '' }

export default function LandlordInvoices() {
  const [invoices, setInvoices] = useState([])
  const [accepted, setAccepted] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [toDelete, setToDelete] = useState(null)

  useEffect(() => {
    Promise.all([api('/invoices/issued'), api('/bookings/requests')])
      .then(([inv, bk]) => {
        setInvoices(inv.invoices)
        setAccepted(bk.bookings.filter((b) => b.status === 'accepted'))
      })
      .catch((err) => toast.error(errorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    if (name === 'bookingId') {
      const booking = accepted.find((b) => b._id === value)
      const rent = booking?.listing?.rent
      setForm({ ...form, bookingId: value, amount: rent ? String(rent) : form.amount })
    } else {
      setForm({ ...form, [name]: value })
    }
  }

  async function handleCreate(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await api('/invoices', {
        method: 'POST',
        body: {
          bookingId: form.bookingId,
          title: form.title,
          amount: Number(form.amount),
          dueDate: form.dueDate,
        },
      })
      const data = await api('/invoices/issued')
      setInvoices(data.invoices)
      setForm(emptyForm)
      toast.success('Invoice created')
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  async function handlePay(invoice) {
    try {
      await api(`/invoices/${invoice._id}/pay`, { method: 'PATCH' })
      setInvoices((list) =>
        list.map((i) => (i._id === invoice._id ? { ...i, status: 'paid' } : i))
      )
      toast.success('Marked as paid')
    } catch (err) {
      toast.error(errorMessage(err))
    }
  }

  async function confirmDelete() {
    try {
      await api(`/invoices/${toDelete._id}`, { method: 'DELETE' })
      setInvoices((list) => list.filter((i) => i._id !== toDelete._id))
      toast.success('Invoice deleted')
    } catch (err) {
      toast.error(errorMessage(err))
    } finally {
      setToDelete(null)
    }
  }

  if (loading) return <Spinner />

  return (
    <div className='mx-auto max-w-[1100px] px-6 py-10'>
      <h1 className='font-heading text-3xl font-semibold'>Rent invoices</h1>

      {accepted.length === 0 ? (
        <div className='mt-6 rounded-2xl border border-dashed border-[#D9CFC4] p-6'>
          <p className='font-semibold'>You can create invoices once you accept a booking request.</p>
          <Link to='/requests' className='mt-3 inline-block font-semibold text-brand hover:underline'>
            Go to booking requests
          </Link>
        </div>
      ) : (
        <form onSubmit={handleCreate} className='mt-6 rounded-2xl border border-[#EADFD5] bg-white p-6'>
          <h2 className='font-heading text-xl font-semibold'>Create an invoice</h2>

          <label htmlFor='bookingId' className={labelCls}>Accepted booking</label>
          <select id='bookingId' name='bookingId' required value={form.bookingId} onChange={handleChange} className={inputCls}>
            <option value=''>Choose a booking</option>
            {accepted.map((b) => (
              <option key={b._id} value={b._id}>
                {b.listing?.title} - {b.tenant?.name}
              </option>
            ))}
          </select>

          <label htmlFor='title' className={labelCls}>Title</label>
          <input id='title' name='title' required minLength={3} maxLength={80} value={form.title}
            onChange={handleChange} placeholder='e.g. Rent for December 2026' className={inputCls} />

          <div className='grid gap-x-4 sm:grid-cols-2'>
            <div>
              <label htmlFor='amount' className={labelCls}>Amount</label>
              <input id='amount' name='amount' type='number' required min='1' value={form.amount}
                onChange={handleChange} className={inputCls} />
            </div>
            <div>
              <label htmlFor='dueDate' className={labelCls}>Due date</label>
              <input id='dueDate' name='dueDate' type='date' required value={form.dueDate}
                onChange={handleChange} className={inputCls} />
            </div>
          </div>

          <button type='submit' disabled={saving}
            className='mt-6 h-11 rounded-full bg-brand px-8 font-semibold text-white disabled:opacity-60'>
            {saving ? 'Saving...' : 'Create invoice'}
          </button>
        </form>
      )}

      <h2 className='mt-10 font-heading text-xl font-semibold'>Issued invoices</h2>
      {invoices.length === 0 ? (
        <p className='mt-3 text-muted'>No invoices yet.</p>
      ) : (
        <ul className='mt-4 space-y-3'>
          {invoices.map((i) => (
            <li key={i._id} className='flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EADFD5] bg-white p-5'>
              <div>
                <p className='font-heading text-lg font-semibold'>{i.title}</p>
                <p className='text-sm text-muted'>
                  {i.listing?.title} · {i.tenant?.name} ({i.tenant?.phone})
                </p>
                <p className='mt-1 text-sm'>
                  <span className='font-semibold'>{taka(i.amount)}</span> · due {formatDate(i.dueDate)}
                </p>
              </div>
              <div className='flex items-center gap-3'>
                <StatusBadge status={i.status} />
                {i.status !== 'paid' && (
                  <>
                    <button onClick={() => handlePay(i)} className='rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white'>
                      Mark as paid
                    </button>
                    <button onClick={() => setToDelete(i)} className='rounded-full border border-red-700 px-4 py-2 text-sm font-semibold text-red-700'>
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmModal
        open={Boolean(toDelete)}
        title='Delete this invoice?'
        message={`"${toDelete?.title}" will be removed.`}
        confirmText='Delete'
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  )
}
