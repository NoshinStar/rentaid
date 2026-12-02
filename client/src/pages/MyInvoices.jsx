
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { api } from '../services/api'
import Spinner from '../components/Spinner'
import StatusBadge from '../components/StatusBadge'
import { taka, formatDate, errorMessage } from '../utils/format'

export default function MyInvoices() {
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api('/invoices/mine')
      .then((data) => setInvoices(data.invoices))
      .catch((err) => toast.error(errorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />

  const unpaid = invoices.filter((i) => i.status !== 'paid')
  const overdue = invoices.filter((i) => i.status === 'overdue')
  const unpaidTotal = unpaid.reduce((sum, i) => sum + i.amount, 0)

  return (
    <div className='mx-auto max-w-[1100px] px-6 py-10'>
      <h1 className='font-heading text-3xl font-semibold'>My rent invoices</h1>

      <div className='mt-6 grid gap-4 sm:grid-cols-3'>
        <div className='rounded-2xl border border-[#EADFD5] bg-white p-5'>
          <p className='text-xs font-bold uppercase tracking-wide text-muted'>Unpaid total</p>
          <p className='mt-2 font-heading text-3xl font-semibold'>{taka(unpaidTotal)}</p>
        </div>
        <div className='rounded-2xl border border-[#EADFD5] bg-white p-5'>
          <p className='text-xs font-bold uppercase tracking-wide text-muted'>Unpaid invoices</p>
          <p className='mt-2 font-heading text-3xl font-semibold'>{unpaid.length}</p>
        </div>
        <div className={`rounded-2xl border p-5 ${overdue.length > 0 ? 'border-red-700 bg-red-50' : 'border-[#EADFD5] bg-white'}`}>
          <p className='text-xs font-bold uppercase tracking-wide text-muted'>Overdue</p>
          <p className='mt-2 font-heading text-3xl font-semibold'>{overdue.length}</p>
        </div>
      </div>

      {invoices.length === 0 ? (
        <div className='mt-10 rounded-2xl border border-dashed border-[#D9CFC4] p-10 text-center'>
          <p className='font-heading text-2xl font-semibold'>No invoices yet</p>
          <p className='mt-2 text-muted'>When your landlord sends a rent invoice, it appears here.</p>
        </div>
      ) : (
        <ul className='mt-8 space-y-3'>
          {invoices.map((i) => (
            <li key={i._id} className='flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EADFD5] bg-white p-5'>
              <div>
                <p className='font-heading text-lg font-semibold'>{i.title}</p>
                <p className='text-sm text-muted'>
                  {i.listing?.title} · Landlord: {i.landlord?.name}
                </p>
                <p className='mt-1 text-sm'>
                  <span className='font-semibold'>{taka(i.amount)}</span> · due {formatDate(i.dueDate)}
                  {i.paidAt && <> · paid {formatDate(i.paidAt)}</>}
                </p>
              </div>
              <StatusBadge status={i.status} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
