import { RatingStars } from './RatingStars'

interface ReviewCardProps {
  artistName: string
  communication: number
  sound: number
  backline: number
  staff: number
  overall: number
  reviewText?: string
  createdAt: string
}

export function ReviewCard({
  artistName,
  communication,
  sound,
  backline,
  staff,
  overall,
  reviewText,
  createdAt
}: ReviewCardProps) {
  const date = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="bg-white border-b border-gray-200 pb-6 mb-6 last:border-b-0 last:mb-0">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-semibold text-gray-900 text-base mb-1">{artistName}</h4>
          <p className="text-sm text-gray-500">{date}</p>
        </div>
        <div className="flex items-center gap-2">
          <RatingStars rating={overall} size="sm" />
          <span className="text-sm font-medium text-gray-700">{overall.toFixed(1)}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-4 mt-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 min-w-[100px]">Communication:</span>
          <RatingStars rating={communication} maxRating={5} size="sm" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 min-w-[60px]">Sound:</span>
          <RatingStars rating={sound} maxRating={5} size="sm" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 min-w-[100px]">Backline:</span>
          <RatingStars rating={backline} maxRating={5} size="sm" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 min-w-[60px]">Staff:</span>
          <RatingStars rating={staff} maxRating={5} size="sm" />
        </div>
      </div>
      
      {reviewText && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-gray-700 leading-relaxed text-sm">
            {reviewText}
          </p>
        </div>
      )}
    </div>
  )
}

