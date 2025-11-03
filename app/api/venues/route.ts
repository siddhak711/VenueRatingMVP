import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const supabase = await createClient()
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q')

  let supabaseQuery = supabase
    .from('venues')
    .select('*')
    .order('name', { ascending: true })

  if (query) {
    supabaseQuery = supabaseQuery.ilike('name', `%${query}%`)
  }

  const { data, error } = await supabaseQuery

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  // Get average ratings for each venue
  const venuesWithRatings = await Promise.all(
    (data || []).map(async (venue) => {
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

  return NextResponse.json(venuesWithRatings)
}

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const { name, address, city, state } = body

  if (!name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('venues')
    .insert({
      name,
      address: address || null,
      city: city || 'New York',
      state: state || 'NY',
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

