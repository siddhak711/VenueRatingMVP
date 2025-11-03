import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id: venueId } = params
  const body = await request.json()
  const { communication, sound, backline, staff, overall, review_text } = body

  // Check if rating already exists
  const { data: existing } = await supabase
    .from('venue_ratings')
    .select('id')
    .eq('venue_id', venueId)
    .eq('artist_id', user.id)
    .single()

  if (existing) {
    return NextResponse.json(
      { error: 'You have already rated this venue. Use PUT to update.' },
      { status: 400 }
    )
  }

  const { data, error } = await supabase
    .from('venue_ratings')
    .insert({
      venue_id: venueId,
      artist_id: user.id,
      communication,
      sound,
      backline,
      staff,
      overall,
      review_text: review_text || null,
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id: venueId } = params
  const body = await request.json()
  const { communication, sound, backline, staff, overall, review_text } = body

  const { data, error } = await supabase
    .from('venue_ratings')
    .update({
      communication,
      sound,
      backline,
      staff,
      overall,
      review_text: review_text || null,
    })
    .eq('venue_id', venueId)
    .eq('artist_id', user.id)
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  if (!data) {
    return NextResponse.json({ error: 'Rating not found' }, { status: 404 })
  }

  return NextResponse.json(data)
}

