import { useState } from 'react'
import { galleryImages } from '../../data/gallery'
import { cn } from '../../lib/cn'
import { ArrowUpRightIcon } from '../ui/icons'
import { Container } from '../ui/Container'
import { Lightbox } from '../ui/Lightbox'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartImage } from '../ui/SmartImage'

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-24 sm:py-28 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="04 — The room & the plate"
          title={
            <>
              A study in warmth, texture,{' '}
              <em className="font-light italic text-burgundy">
                and low light.
              </em>
            </>
          }
          description="A fictional restaurant, imagined through illustrative photography. Select an image to view it larger."
          className="max-w-2xl"
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {galleryImages.map((image, index) => {
            const featured = index === 0

            return (
              <Reveal
                key={image.id}
                delay={Math.min(index * 55, 280)}
                className={cn(featured && 'col-span-2 lg:row-span-2')}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View image: ${image.caption}`}
                  aria-haspopup="dialog"
                  className={cn(
                    'group relative block w-full overflow-hidden text-left',
                    featured
                      ? 'aspect-[4/3] lg:aspect-auto lg:h-full'
                      : 'aspect-square',
                  )}
                >
                  <SmartImage
                    image={image.image}
                    alt=""
                    sizes={
                      featured
                        ? '(min-width: 1024px) 50vw, 92vw'
                        : '(min-width: 1024px) 25vw, 46vw'
                    }
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  />

                  <span
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent"
                    aria-hidden="true"
                  />

                  <span className="pointer-events-none absolute right-3 top-3 inline-flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-ivory/30 bg-ink/30 text-ivory opacity-0 backdrop-blur-sm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>

                  <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                    <span
                      className={cn(
                        'block font-display leading-snug text-ivory',
                        featured ? 'text-base sm:text-xl' : 'text-sm sm:text-base',
                      )}
                    >
                      {image.caption}
                    </span>
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-stone">
          All photographs are illustrative stock images, not photographs of a
          real Maison Lumière location.
        </p>
      </Container>

      <Lightbox
        images={galleryImages}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  )
}
