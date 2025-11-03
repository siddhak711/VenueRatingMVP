import { createClient } from '@/lib/supabase/server'
import { VenueCard } from '@/components/ui/VenueCard'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { VenueSearchClient } from './VenueSearchClient'

interface VenuesPageProps {
  searchParams: { q?: string }
}

export default async function VenuesPage({ searchParams }: VenuesPageProps) {
  const supabase = await createClient()
  const query = searchParams.q || ''

  let supabaseQuery = supabase
    .from('venues')
    .select('*')
    .order('name', { ascending: true })

  if (query) {
    supabaseQuery = supabaseQuery.ilike('name', `%${query}%`)
  }

  const { data: venues } = await supabaseQuery

  // Get ratings for each venue
  const venuesWithRatings = await Promise.all(
    (venues || []).map(async (venue) => {
      const { data: ratings } = await supabase
        .from('venue_ratings')
        .select('overall')
        .eq('venue_id', venue.id)

      const averageRating =
        ratings && ratings.length > 0
          ? ratings.reduce((sum, r) => sum + Number(r.overall), 0) / ratings.length
          : 0

      return {
        ...venue,
        averageRating,
        reviewCount: ratings?.length || 0,
      }
    })
  )

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">NYC Performance Venues</h1>
            <p className="text-gray-600">Find and rate venues for your next performance</p>
          </div>
          <Link href="/venues/new">
            <Button>Add Venue</Button>
          </Link>
        </div>

        <div className="mb-8">
          <VenueSearchClient />
        </div>

        {venuesWithRatings.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-gray-600 mb-4 text-lg">No venues found{query ? ' matching your search' : ''}.</p>
            <Link href="/venues/new">
              <Button>{query ? 'Add a new venue' : 'Add the first venue'}</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {venuesWithRatings.map((venue) => (
              <VenueCard
                key={venue.id}
                id={venue.id}
                name={venue.name}
                address={venue.address}
                city={venue.city}
                state={venue.state}
                averageRating={venue.averageRating}
                reviewCount={venue.reviewCount}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

