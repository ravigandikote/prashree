import { useState } from 'react'

/**
 * Shop product artwork shown exactly as supplied — no grayscale treatment
 * (the calendar covers carry the colour themes and gold typography the buyer
 * is choosing between). Until the file exists, a quiet paper block holds the
 * space and shows the alt text.
 */
export default function ShopImage({
  image,
  width = 1280,
  height = 780,
  aspect = 'aspect-[128/78]',
  priority = false,
  compact = false, // small thumbnails: an empty placeholder, no caption
  className = '',
}) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`bg-paper border border-mist overflow-hidden ${aspect} ${className}`}>
      {failed ? (
        <div className="h-full w-full flex items-center justify-center p-6 text-center text-graphite">
          {!compact && image.alt}
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  )
}
