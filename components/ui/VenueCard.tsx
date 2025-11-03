import Link from 'next/link'
import { RatingStars } from './RatingStars'

interface VenueCardProps {
  id: string
  name: string
  address?: string
  city?: string
  state?: string
  averageRating?: number
  reviewCount?: number
}

export function VenueCard({ 
  id, 
  name, 
  address, 
  city, 
  state, 
  averageRating, 
  reviewCount 
}: VenueCardProps) {
  return (
    <Link href={`/venues/${id}`}>
      <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all cursor-pointer group">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#d32323] transition-colors">
            {name}
          </h3>
        </div>
        {(address || city || state) && (
          <p className="text-sm text-gray-500 mb-3 leading-relaxed">
            {[address, city, state].filter(Boolean).join(', ')}
          </p>
        )}
        {averageRating !== undefined && averageRating > 0 && (
          <div className="flex items-center gap-2 mt-3">
            <RatingStars rating={averageRating} size="sm" />
            {reviewCount !== undefined && (
              <span className="text-sm text-gray-600 font-medium">
                {averageRating.toFixed(1)} · {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
              </span>
            )}
          </div>
        )}
        {(!averageRating || averageRating === 0) && reviewCount === 0 && (
          <p className="text-sm text-gray-400 mt-3">No reviews yet</p>
        )}
      </div>
    </Link>
  )
}

