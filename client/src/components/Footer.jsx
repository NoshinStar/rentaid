import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/listings', label: 'Explore rentals' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/about', label: 'About us' },
]

const categories = ['Bachelor flats', 'Single rooms', 'Sublets']

function XLogo() {
  return (
    <svg viewBox='0 0 24 24' className='size-5' fill='currentColor' aria-hidden='true'>
      <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
    </svg>
  )
}

function FacebookLogo() {
  return (
    <svg viewBox='0 0 24 24' className='size-5' fill='currentColor' aria-hidden='true'>
      <path d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' />
    </svg>
  )
}

export default function Footer() {
  function handleSubscribe(e) {
    e.preventDefault()
    e.target.reset()
    toast.success('Thank you! Email updates are coming soon.')
  }

  return (
    <footer className='bg-[#241914] text-[#E9D5C8]'>
      <div className='mx-auto grid max-w-[1200px] gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4'>
        {/* Brand and mission */}
        <div>
          <Link to='/' className='flex items-center gap-2.5'>
            <span className='flex size-9 items-center justify-center rounded-xl bg-[#824B39]'>
              <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#FFF8EF' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
                <path d='M3 10.5 12 3l9 7.5' />
                <path d='M5 9.5V21h14V9.5' />
                <path d='M9 21v-7h6v7' />
              </svg>
            </span>
            <span className='font-heading text-2xl font-semibold text-white'>RentAid</span>
          </Link>
          <p className='mt-4 text-sm leading-relaxed'>
            Our mission is to make finding and renting a home in Chattogram
            simple and clear for tenants and landlords.
          </p>
        </div>

        {/* Quick links */}
        <nav aria-label='Footer'>
          <h2 className='text-sm font-bold uppercase tracking-wide text-white'>Quick links</h2>
          <ul className='mt-4 space-y-2 text-sm'>
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className='hover:text-white'>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Categories */}
        <div>
          <h2 className='text-sm font-bold uppercase tracking-wide text-white'>Popular categories</h2>
          <ul className='mt-4 space-y-2 text-sm'>
            {categories.map((c) => (
              <li key={c}>
                <Link to='/listings' className='hover:text-white'>{c}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter and social */}
        <div>
          <h2 className='text-sm font-bold uppercase tracking-wide text-white'>Stay updated</h2>
          <form onSubmit={handleSubscribe} className='mt-4 flex gap-2'>
            <label htmlFor='newsletter' className='sr-only'>Email address</label>
            <input
              id='newsletter'
              type='email'
              required
              placeholder='Your email'
              className='h-10 min-w-0 flex-1 rounded-full bg-white/10 px-4 text-sm text-white placeholder:text-[#C9B3A6] focus:outline-none focus:ring-2 focus:ring-[#F5A65B]'
            />
            <button type='submit' className='h-10 rounded-full bg-[#F5A65B] px-4 text-sm font-bold text-[#291B15]'>
              Subscribe
            </button>
          </form>

          <div className='mt-5 flex gap-3'>
            <a
              href='https://x.com'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='RentAid on X'
              className='flex size-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20'
            >
              <XLogo />
            </a>
            <a
              href='https://facebook.com'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='RentAid on Facebook'
              className='flex size-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20'
            >
              <FacebookLogo />
            </a>
          </div>
        </div>
      </div>

      <div className='border-t border-white/10'>
        <p className='mx-auto max-w-[1200px] px-6 py-4 text-xs'>
          © 2026 RentAid. All rights reserved. By using this site you agree to its terms of use.
        </p>
      </div>
    </footer>
  )
}