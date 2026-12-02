
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { api } from '../services/api'
import ListingCard from './ListingCard'
import Spinner from './Spinner'
import { errorMessage } from '../utils/format'

export default function RecentListings() {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api('/listings?limit=6')
      .then((data) => setListings(data.listings))
      .catch((err) => toast.error(errorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className='bg-[#FFF8EF] py-16'>
      <div className='mx-auto max-w-[1100px] px-6'>
        <div className='flex flex-wrap items-end justify-between gap-4'>
          <div>
            <p className='text-xs font-bold uppercase tracking-widest text-brand'>
              Explore homes
            </p>
            <h2 className='mt-2 font-heading text-3xl font-semibold'>
              Recent rentals
            </h2>
          </div>

          <Link to='/listings' className='font-semibold text-brand hover:underline'>
            View all rentals →
          </Link>
        </div>

        {loading ? (
          <div className='flex justify-center py-16'>
            <Spinner />
          </div>
        ) : listings.length === 0 ? (
          <p className='py-12 text-center text-muted'>
            No rentals available yet. Check back soon!
          </p>
        ) : (
          <div className='mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {listings.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
