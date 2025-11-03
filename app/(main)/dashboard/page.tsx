import { createClient } from '@/lib/supabase/server'
import { ReviewCard } from '@/components/ui/ReviewCard'
import { VenueCard } from '@/components/ui/VenueCard'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Get user's ratings
  const { data: ratings } = await supabase
    .from('venue_ratings')
    .select(`
      *,
      venues:venue_id (
        id,
        name,
        address,
        city,
        state
      )
    `)
    .eq('artist_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Reviews</h1>

      {ratings && ratings.length > 0 ? (
        <div className="space-y-6">
          {ratings.map((rating: any) => (
            <div key={rating.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="mb-4">
                <Link
                  href={`/venues/${rating.venues.id}`}
                  className="text-xl font-semibold text-blue-600 hover:text-blue-800"
                >
                  {rating.venues.name}
                </Link>
                {rating.venues.address && (
                  <p className="text-sm text-gray-600 mt-1">
                    {[rating.venues.address, rating.venues.city, rating.venues.state]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                )}
              </div>
              <ReviewCard
                artistName="You"
                communication={rating.communication}
                sound={rating.sound}
                backline={rating.backline}
                staff={rating.staff}
                overall={Number(rating.overall)}
                reviewText={rating.review_text}
                createdAt={rating.created_at}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
          <p className="text-gray-600 mb-4">You haven&apos;t reviewed any venues yet.</p>
          <Link href="/venues">
            <button className="bg-[#d32323] text-white px-4 py-2 rounded-lg hover:bg-[#b71f1f] font-semibold">
              Browse Venues
            </button>
          </Link>
        </div>
      )}
    </div>
  )
}

