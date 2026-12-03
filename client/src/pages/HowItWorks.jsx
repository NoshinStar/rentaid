import { Link } from 'react-router-dom'

const tenantSteps = [
  { title: 'Search', text: 'Browse rentals and filter by area, room type and rent.' },
  { title: 'Look closely', text: 'Open a listing to see the address, deposit, rooms and amenities.' },
  { title: 'Send a request', text: 'Pick a move-in date and add a short message for the landlord.' },
  { title: 'Follow it', text: 'See your request as pending, accepted or rejected in My bookings.' },
]

const landlordSteps = [
  { title: 'Create an account', text: 'Register as a landlord with your name and phone number.' },
  { title: 'Add your place', text: 'Fill in the details and set the listing to Active when it is ready.' },
  { title: 'Receive requests', text: 'Read the tenant details and message under Booking requests.' },
  { title: 'Reply', text: 'Accept or reject each request, and mark the listing as rented when it is taken.' },
]

function Steps({ title, steps }) {
  return (
    <section className='mt-12'>
      <h2 className='font-heading text-2xl font-semibold'>{title}</h2>
      <ol className='mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        {steps.map((s, i) => (
          <li key={s.title} className='h-full rounded-2xl border border-[#EADFD5] bg-white p-5'>
            <span className='flex size-9 items-center justify-center rounded-full bg-brand font-bold text-white'>
              {i + 1}
            </span>
            <h3 className='mt-4 font-heading text-lg font-semibold'>{s.title}</h3>
            <p className='mt-1 text-sm text-muted'>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function HowItWorks() {
  return (
    <div className='mx-auto max-w-[1100px] px-6 py-12'>
      <h1 className='font-heading text-4xl font-semibold'>How RentAid works</h1>
      <p className='mt-3 max-w-2xl text-muted'>
        RentAid connects people looking for a room or flat in Chattogram with local
        landlords. Here is how it works for each side.
      </p>

      <Steps title='For tenants' steps={tenantSteps} />
      <Steps title='For landlords' steps={landlordSteps} />

      <div className='mt-12 flex flex-wrap gap-4'>
        <Link to='/listings' className='rounded-full bg-brand px-6 py-3 font-semibold text-white'>
          Browse rentals
        </Link>
        <Link to='/register' className='rounded-full border border-brand px-6 py-3 font-semibold text-brand'>
          Create an account
        </Link>
      </div>
    </div>
  )
}