
const items = [
  { title: 'Clear details', text: 'Rent, deposit, rooms and amenities are shown on every listing.' },
  { title: 'Simple requests', text: 'Choose a move-in date and send a request with one short form.' },
  { title: 'One place for both sides', text: 'Tenants and landlords follow every request from their own pages.' },
  { title: 'Made for Chattogram', text: 'Areas, prices and room types that match how people here rent.' },
]

export default function WhyRentAid() {
  return (
    <section className='mx-auto max-w-[1100px] px-6 py-16'>
      <p className='text-xs font-bold uppercase tracking-widest text-brand'>
        Why RentAid
      </p>
      <h2 className='mt-2 font-heading text-3xl font-semibold'>
        Renting made simpler
      </h2>

      <div className='mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        {items.map((item) => (
          <div key={item.title} className='h-full rounded-2xl border border-[#EADFD5] bg-white p-6'>
            <div className='h-1 w-10 rounded-full bg-brand' />
            <h3 className='mt-4 font-heading text-lg font-semibold'>{item.title}</h3>
            <p className='mt-1 text-sm text-muted'>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
