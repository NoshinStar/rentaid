import Hero from '../components/Hero'
import WhyRentAid from '../components/WhyRentAid'
import RecentListings from '../components/RecentListings'
import HostCta from '../components/HostCta'

export default function Home() {
  return (
    <>
      <Hero />
      <WhyRentAid />
      <RecentListings />
      <HostCta />
    </>
  )
}