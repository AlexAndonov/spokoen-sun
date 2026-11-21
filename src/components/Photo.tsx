import { useState } from 'react'
import { PhotoPlaceholder } from './PhotoPlaceholder'

type PhotoProps = {
  src: string
  alt: string
  caption: string
  className?: string
  fit?: 'cover' | 'contain'
  position?: string
}

export function Photo({ src, alt, caption, className = 'aspect-[4/5]', fit = 'cover', position }: PhotoProps) {
  const [missing, setMissing] = useState(false)
  if (missing) return <PhotoPlaceholder alt={alt} caption={caption} className={className} />

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setMissing(true)}
      style={position ? { objectPosition: position } : undefined}
      className={`w-full max-w-full rounded-md border border-hairline ${fit === 'cover' ? 'object-cover' : 'bg-card object-contain p-2'} ${className}`}
    />
  )
}
