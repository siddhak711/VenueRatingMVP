import { createClient } from '@/lib/supabase/server'
import { RatingStars } from '@/components/ui/RatingStars'
import { ReviewCard } from '@/components/ui/ReviewCard'
import { VenueDetailClient } from './VenueDetailClient'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { redirect } from 'next/navigation'

interface VenueDetailPageProps {
  params: { id: string }
}

export default async function VenueDetailPage({ params }: VenueDetailPageProps) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { id } = params

  // Fetch venue data
  const { data: venue, error: venueError } = await supabase
    .from('venues')
    .select('*')
    .eq('id', id)
    .single()

  if (venueError || !venue) {
    redirect('/venues')
  }

  // Fetch ratings
  const { data: ratings } = await supabase
    .from('venue_ratings')
    .select(`
      *,
      artists:artist_id (
        id,
        name,
        email
      )
    `)
    .eq('venue_id', id)
    .order('created_at', { ascending: false })

  // Calculate averages
  const averageRating =
    ratings && ratings.length > 0
      ? ratings.reduce((sum, r) => sum + Number(r.overall), 0) / ratings.length
      : 0

  const averageCommunication =
    ratings && ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.communication, 0) / ratings.length
      : 0

  const averageSound =
    ratings && ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.sound, 0) / ratings.length
      : 0

  const averageBackline =
    ratings && ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.backline, 0) / ratings.length
      : 0

  const averageStaff =
    ratings && ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.staff, 0) / ratings.length
      : 0

  // Check if user has already rated this venue
  let userRating = null
  if (user) {
    const { data: existingRating } = await supabase
      .from('venue_ratings')
      .select('*')
      .eq('venue_id', id)
      .eq('artist_id', user.id)
      .single()
    
    userRating = existingRating
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/venues" className="text-[#d32323] hover:text-[#b71f1f] mb-6 inline-block font-medium">
          ← Back to venues
        </Link>

        {/* Venue Header */}
        <div className="border-b border-gray-200 pb-6 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">{venue.name}</h1>
          {(venue.address || venue.city || venue.state) && (
            <p className="text-gray-600 text-lg mb-4">
              {[venue.address, venue.city, venue.state].filter(Boolean).join(', ')}
            </p>
          )}

          {averageRating > 0 && (
            <div className="flex items-center gap-4">
              <RatingStars rating={averageRating} size="lg" />
              <span className="text-2xl font-bold text-gray-900">{averageRating.toFixed(1)}</span>
              <span className="text-gray-600 text-lg">
                {ratings?.length || 0} {ratings?.length === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          )}
        </div>

        {/* Rating Breakdown */}
        {averageRating > 0 && (
          <div className="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Breakdown</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-2 font-medium">Communication</p>
                <div className="flex items-center gap-2">
                  <RatingStars rating={averageCommunication} size="sm" />
                  <span className="text-sm font-semibold text-gray-700">{averageCommunication.toFixed(1)}</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2 font-medium">Sound</p>
                <div className="flex items-center gap-2">
                  <RatingStars rating={averageSound} size="sm" />
                  <span className="text-sm font-semibold text-gray-700">{averageSound.toFixed(1)}</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2 font-medium">Backline</p>
                <div className="flex items-center gap-2">
                  <RatingStars rating={averageBackline} size="sm" />
                  <span className="text-sm font-semibold text-gray-700">{averageBackline.toFixed(1)}</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2 font-medium">Staff</p>
                <div className="flex items-center gap-2">
                  <RatingStars rating={averageStaff} size="sm" />
                  <span className="text-sm font-semibold text-gray-700">{averageStaff.toFixed(1)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Rating Form */}
        {user ? (
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {userRating ? 'Update Your Rating' : 'Write a Review'}
            </h2>
            <VenueDetailClient venueId={id} userRating={userRating} />
          </div>
        ) : (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8 text-center">
            <p className="text-gray-700 mb-4 text-lg">
              Sign in to rate and review this venue
            </p>
            <Link href="/login">
              <Button>Sign In</Button>
            </Link>
          </div>
        )}

        {/* Reviews Section */}
        <div className="border-t border-gray-200 pt-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {ratings && ratings.length > 0 ? `${ratings.length} ${ratings.length === 1 ? 'Review' : 'Reviews'}` : 'Reviews'}
          </h2>
          {ratings && ratings.length > 0 ? (
            <div>
              {ratings.map((rating: any) => (
                <ReviewCard
                  key={rating.id}
                  artistName={rating.artists?.name || 'Anonymous'}
                  communication={rating.communication}
                  sound={rating.sound}
                  backline={rating.backline}
                  staff={rating.staff}
                  overall={Number(rating.overall)}
                  reviewText={rating.review_text}
                  createdAt={rating.created_at}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-600 text-lg mb-2">No reviews yet.</p>
              <p className="text-gray-500">Be the first to review this venue!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

