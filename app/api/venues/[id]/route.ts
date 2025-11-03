import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = await createClient()
  const { id } = params

  const { data: venue, error: venueError } = await supabase
    .from('venues')
    .select('*')
    .eq('id', id)
    .single()

  if (venueError || !venue) {
    return NextResponse.json({ error: 'Venue not found' }, { status: 404 })
  }

  // Get all ratings for this venue
  const { data: ratings, error: ratingsError } = await supabase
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

  if (ratingsError) {
    return NextResponse.json({ error: ratingsError.message }, { status: 500 })
  }

  // Calculate average ratings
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

  return NextResponse.json({
    venue,
    ratings,
    averageRating,
    averageCommunication,
    averageSound,
    averageBackline,
    averageStaff,
    reviewCount: ratings?.length || 0,
  })
}

