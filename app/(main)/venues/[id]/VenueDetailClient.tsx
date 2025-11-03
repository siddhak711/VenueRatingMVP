'use client'

import { RatingForm } from '@/components/RatingForm'
import { useRouter } from 'next/navigation'

export function VenueDetailClient({ 
  venueId, 
  userRating 
}: { 
  venueId: string
  userRating: any 
}) {
  const router = useRouter()

  const handleSubmit = () => {
    router.refresh()
  }

  return (
    <RatingForm
      venueId={venueId}
      initialData={userRating ? {
        communication: userRating.communication,
        sound: userRating.sound,
        backline: userRating.backline,
        staff: userRating.staff,
        review_text: userRating.review_text || undefined,
      } : undefined}
      onSubmit={handleSubmit}
    />
  )
}

