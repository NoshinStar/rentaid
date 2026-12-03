
import { Link } from 'react-router-dom'

const cards = [
  {
    title: 'The problem',
    text: 'Finding a place to rent often means scrolling through social media posts, paying a broker, and relying on verbal promises.',
  },
  {
    title: 'What RentAid does',
    text: 'Landlords publish clear listings with the rent, deposit and details. Tenants send a request and follow its status in one place.',
  },
  {
    title: 'Who it is for',
    text: 'Students and young professionals looking for a bachelor flat, a sublet or a single room, and the landlords who rent them out.',
  },
]

export default function About() {
  return (
    <div className='mx-auto max-w-[1100px] px-6 py-12'>
      <h1 className='font-heading text-4xl font-semibold'>About RentAid</h1>
      <p className='mt-3 max-w-2xl text-lg text-muted'>
        RentAid is a rental marketplace made for Chattogram. Our goal is to make renting
        a home simpler and clearer for tenants and landlords.
      </p>

      <div className='mt-10 grid gap-5 md:grid-cols-3'>
        {cards.map((c) => (
          <div key={c.title} className='h-full rounded-2xl border border-[#EADFD5] bg-white p-6'>
            <h2 className='font-heading text-xl font-semibold'>{c.title}</h2>
            <p className='mt-2 text-sm text-muted'>{c.text}</p>
          </div>
        ))}
      </div>

      <div className='mt-10 flex flex-wrap gap-4'>
        <Link to='/listings' className='rounded-full bg-brand px-6 py-3 font-semibold text-white'>
          Explore rentals
        </Link>
        <Link to='/how-it-works' className='rounded-full border border-brand px-6 py-3 font-semibold text-brand'>
          How it works
        </Link>
      </div>
    </div>
  )
}
