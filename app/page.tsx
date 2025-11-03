import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { VenueSearch } from '@/components/VenueSearch'

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-200 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Find the Perfect Venue for Your Next Gig
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover NYC performance venues rated by fellow artists. Make informed decisions based on real experiences.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <Link href="/venues" className="block">
              <div className="bg-white border-2 border-gray-300 rounded-full shadow-lg p-2 flex items-center hover:border-[#d32323] transition-colors cursor-pointer">
                <input
                  type="text"
                  placeholder="Search venues..."
                  className="flex-1 px-4 py-3 text-gray-900 focus:outline-none text-lg cursor-pointer"
                  readOnly
                />
                <Button className="rounded-full px-8">Search</Button>
              </div>
            </Link>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/venues">
              <Button size="lg">Browse All Venues</Button>
            </Link>
            <Link href="/signup">
              <Button variant="outline" size="lg">Sign Up to Rate</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Why Artists Love VenueReviews</h2>
          <p className="text-gray-600 text-lg">Everything you need to make the right choice</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#d32323]/10 mb-4">
              <svg className="w-8 h-8 text-[#d32323]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Detailed Ratings</h3>
            <p className="text-gray-600 leading-relaxed">
              Rate venues on communication, sound quality, backline, and staff. Get the full picture before you book.
            </p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#d32323]/10 mb-4">
              <svg className="w-8 h-8 text-[#d32323]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Artist Community</h3>
            <p className="text-gray-600 leading-relaxed">
              Build your profile, connect with bands, and share your experiences to help others in the community.
            </p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#d32323]/10 mb-4">
              <svg className="w-8 h-8 text-[#d32323]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Honest Reviews</h3>
            <p className="text-gray-600 leading-relaxed">
              Read detailed written reviews from real artists who&apos;ve performed at these venues.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
