import type { ImageAsset } from '../../types'
import { cn } from '../../lib/cn'

interface SmartImageProps {
  image: ImageAsset
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  alt?: string
}

export function SmartImage({
  image,
  className,
  imgClassName,
  sizes = '100vw',
  priority = false,
  alt,
}: SmartImageProps) {
  return (
    <div className={cn('overflow-hidden bg-sand/60', className)}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt ?? image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </div>
  )
}
