import { useEffect, useRef } from 'react'
import type { GalleryImage } from '../../types'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './icons'

interface LightboxProps {
  images: GalleryImage[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isOpen = activeIndex !== null
  const active = activeIndex !== null ? images[activeIndex] : null

  useBodyScrollLock(isOpen)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || activeIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate((activeIndex + 1) % images.length)
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate((activeIndex - 1 + images.length) % images.length)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, images.length, isOpen, onNavigate])

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Photography gallery"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {active && activeIndex !== null ? (
        <div className="flex max-h-[92dvh] flex-col">
          <div className="flex items-center justify-between gap-4 py-4">
            <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-ivory/70">
              {activeIndex + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:border-ivory/60 hover:bg-ivory/10"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center">
            <img
              key={active.id}
              src={active.image.src}
              width={active.image.width}
              height={active.image.height}
              alt={active.image.alt}
              decoding="async"
              className="mx-auto max-h-[64dvh] w-auto max-w-full object-contain animate-menu-in sm:max-h-[68dvh]"
            />
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <button
              type="button"
              onClick={() =>
                onNavigate(
                  (activeIndex - 1 + images.length) % images.length,
                )
              }
              aria-label="Previous image"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:border-ivory/60 hover:bg-ivory/10"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>

            <p
              id="lightbox-caption"
              className="max-w-xl text-center font-display text-base text-ivory/85 sm:text-lg"
            >
              {active.caption}
            </p>

            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % images.length)}
              aria-label="Next image"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:border-ivory/60 hover:bg-ivory/10"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>

          <p className="sr-only" aria-live="polite">
            Image {activeIndex + 1} of {images.length}: {active.caption}
          </p>
        </div>
      ) : null}
    </dialog>
  )
}
