
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function HostCta() {
  const { user } = useAuth()

  if (user && user.role !== 'landlord') return null

  const to = user ? '/listings/new' : '/register'
  const label = user ? 'Add a listing' : 'Create a landlord account'

  return (
    <section className='bg-brand text-white'>
      <div className='mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-6 px-6 py-12'>
        <div>
          <h2 className='font-heading text-3xl font-semibold'>
            Own a property in Chattogram?
          </h2>
          <p className='mt-2 text-white/90'>
            List it on RentAid and receive requests from tenants.
          </p>
        </div>
        <Link to={to} className='rounded-full bg-white px-7 py-3 font-semibold text-brand'>
          {label}
        </Link>
      </div>
    </section>
  )
}
