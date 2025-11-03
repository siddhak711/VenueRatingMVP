'use client'

import { useState } from 'react'
import { RatingStars } from './ui/RatingStars'
import { Button } from './ui/Button'
import { Input } from './ui/Input'

interface RatingFormProps {
  venueId: string
  onSubmit: () => void
  initialData?: {
    communication: number
    sound: number
    backline: number
    staff: number
    review_text?: string
  }
}

export function RatingForm({ venueId, onSubmit, initialData }: RatingFormProps) {
  const [communication, setCommunication] = useState(initialData?.communication || 0)
  const [sound, setSound] = useState(initialData?.sound || 0)
  const [backline, setBackline] = useState(initialData?.backline || 0)
  const [staff, setStaff] = useState(initialData?.staff || 0)
  const [reviewText, setReviewText] = useState(initialData?.review_text || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (communication === 0 || sound === 0 || backline === 0 || staff === 0) {
      setError('Please rate all categories')
      return
    }

    setLoading(true)
    setError('')

    const overall = (communication + sound + backline + staff) / 4

    try {
      const response = await fetch(`/api/venues/${venueId}/ratings`, {
        method: initialData ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          communication,
          sound,
          backline,
          staff,
          overall,
          review_text: reviewText || null,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to submit rating')
      }

      setLoading(false)
      onSubmit()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Communication
          </label>
          <RatingStars
            rating={communication}
            interactive
            onRatingChange={setCommunication}
            size="lg"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sound
          </label>
          <RatingStars
            rating={sound}
            interactive
            onRatingChange={setSound}
            size="lg"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Backline
          </label>
          <RatingStars
            rating={backline}
            interactive
            onRatingChange={setBackline}
            size="lg"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Staff
          </label>
          <RatingStars
            rating={staff}
            interactive
            onRatingChange={setStaff}
            size="lg"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Written Review (Optional)
        </label>
        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Share your experience..."
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Submitting...' : initialData ? 'Update Rating' : 'Submit Rating'}
      </Button>
    </form>
  )
}

