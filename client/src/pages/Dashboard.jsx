
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import Spinner from '../components/Spinner'
import StatusBadge from '../components/StatusBadge'
import { formatDate, errorMessage } from '../utils/format'

function StatCard({ label, value, highlight = false }) {
  return (
    <div className={`rounded-2xl border p-5 ${highlight ? 'border-brand bg-[#F3E3D8]' : 'border-[#EADFD5] bg-white'}`}>
      <p className='text-xs font-bold uppercase tracking-wide text-muted'>{label}</p>
      <p className='mt-2 font-heading text-3xl font-semibold'>{value}</p>
    </div>
  )
}

function countBy(items, key, values) {
  return Object.fromEntries(values.map((v) => [v, items.filter((i) => i[key] === v).length]))
}
function InvoiceSummary({ role }) {
  const [invoices, setInvoices] = useState([])

  useEffect(() => {
    api(role === 'landlord' ? '/invoices/issued' : '/invoices/mine')
      .then((data) => setInvoices(data.invoices))
      .catch((err) => toast.error(errorMessage(err)))
  }, [role])

  const counts = countBy(invoices, 'status', ['due', 'overdue', 'paid'])

  return (
    <>
      <h2 className='mt-8 font-heading text-xl font-semibold'>Rent invoices</h2>
      <div className='mt-3 grid gap-4 sm:grid-cols-3'>
        <StatCard label='Due' value={counts.due} />
        <StatCard label='Overdue' value={counts.overdue} highlight={counts.overdue > 0} />
        <StatCard label='Paid' value={counts.paid} />
      </div>
      <Link
        to={role === 'landlord' ? '/invoices' : '/my-invoices'}
        className='mt-3 inline-block font-semibold text-brand hover:underline'
      >
        {role === 'landlord' ? 'Manage invoices' : 'View my invoices'}
      </Link>
    </>
  )
}

function LandlordDashboard() {
  const [listings, setListings] = useState([])
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api('/listings/mine'), api('/bookings/requests')])
      .then(([l, b]) => {
        setListings(l.listings)
        setRequests(b.bookings)
      })
      .catch((err) => toast.error(errorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />

  const byListing = countBy(listings, 'status', ['active', 'draft', 'rented', 'archived'])
  const byRequest = countBy(requests, 'status', ['pending', 'accepted', 'rejected', 'cancelled'])

  return (
    <>
      <div className='mt-6 flex flex-wrap gap-3'>
        <Link to='/listings/new' className='rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white'>
          Add listing
        </Link>
        <Link to='/my-listings' className='rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand'>
          My listings
        </Link>
        <Link to='/requests' className='rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand'>
          Booking requests
        </Link>
      </div>

      <h2 className='mt-8 font-heading text-xl font-semibold'>My listings</h2>
      <div className='mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <StatCard label='Active' value={byListing.active} />
        <StatCard label='Draft' value={byListing.draft} />
        <StatCard label='Rented' value={byListing.rented} />
        <StatCard label='Archived' value={byListing.archived} />
      </div>

      <h2 className='mt-8 font-heading text-xl font-semibold'>Booking requests</h2>
      <div className='mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <StatCard label='Pending' value={byRequest.pending} highlight={byRequest.pending > 0} />
        <StatCard label='Accepted' value={byRequest.accepted} />
        <StatCard label='Rejected' value={byRequest.rejected} />
        <StatCard label='Cancelled' value={byRequest.cancelled} />
      </div>
      <InvoiceSummary role='landlord' />

      <h2 className='mt-8 font-heading text-xl font-semibold'>Latest requests</h2>
      {requests.length === 0 ? (
        <p className='mt-3 text-muted'>No requests yet. They appear here when tenants contact you.</p>
      ) : (
        <ul className='mt-3 space-y-3'>
          {requests.slice(0, 5).map((b) => (
            <li key={b._id} className='flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EADFD5] bg-white p-4'>
              <div>
                <p className='font-semibold'>{b.listing?.title || 'Listing removed'}</p>
                <p className='text-sm text-muted'>
                  {b.tenant?.name} · move-in {formatDate(b.moveInDate)}
                </p>
              </div>
              <StatusBadge status={b.status} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

function TenantDashboard() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api('/bookings/mine')
      .then((data) => setBookings(data.bookings))
      .catch((err) => toast.error(errorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />

  const counts = countBy(bookings, 'status', ['pending', 'accepted', 'rejected', 'cancelled'])

  return (
    <>
      <div className='mt-6 flex flex-wrap gap-3'>
        <Link to='/listings' className='rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white'>
          Browse rentals
        </Link>
        <Link to='/my-bookings' className='rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand'>
          My bookings
        </Link>
      </div>

      <h2 className='mt-8 font-heading text-xl font-semibold'>My requests</h2>
      <div className='mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <StatCard label='Pending' value={counts.pending} highlight={counts.pending > 0} />
        <StatCard label='Accepted' value={counts.accepted} />
        <StatCard label='Rejected' value={counts.rejected} />
        <StatCard label='Cancelled' value={counts.cancelled} />
      </div>
      <InvoiceSummary role='tenant' />

      <h2 className='mt-8 font-heading text-xl font-semibold'>Latest requests</h2>
      {bookings.length === 0 ? (
        <div className='mt-3 rounded-2xl border border-dashed border-[#D9CFC4] p-8 text-center'>
          <p className='font-heading text-xl font-semibold'>You have not sent a request yet</p>
          <p className='mt-1 text-muted'>Find a place you like and send a rental request.</p>
          <Link to='/listings' className='mt-4 inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white'>
            Browse rentals
          </Link>
        </div>
      ) : (
        <ul className='mt-3 space-y-3'>
          {bookings.slice(0, 5).map((b) => (
            <li key={b._id} className='flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EADFD5] bg-white p-4'>
              <div>
                <p className='font-semibold'>{b.listing?.title || 'Listing removed'}</p>
                <p className='text-sm text-muted'>Move-in {formatDate(b.moveInDate)}</p>
              </div>
              <StatusBadge status={b.status} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className='mx-auto max-w-[1100px] px-6 py-10'>
      <div className='flex flex-wrap items-center gap-3'>
        <h1 className='font-heading text-3xl font-semibold'>Welcome, {user.name}</h1>
        <span className='rounded-full bg-[#F3E3D8] px-3 py-1 text-xs font-bold capitalize text-brand'>
          {user.role}
        </span>
      </div>

      {user.role === 'landlord' ? <LandlordDashboard /> : <TenantDashboard />}
    </div>
  )
}
