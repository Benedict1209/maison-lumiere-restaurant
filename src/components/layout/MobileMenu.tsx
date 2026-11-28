import { useEffect, useRef } from 'react'
import { site } from '../../data/site'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { cn } from '../../lib/cn'
import { generalWhatsAppUrl } from '../../lib/whatsapp'
import { DemoBadge } from '../ui/DemoBadge'
import { ArrowUpRightIcon, CloseIcon, WhatsAppIcon } from '../ui/icons'
import { Logo } from '../ui/Logo'

interface MobileMenuProps {
  open: boolean
  activeId: string
  onClose: () => void
}

export function MobileMenu({ open, activeId, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useBodyScrollLock(open)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      id="mobile-menu"
      className="mobile-menu"
      aria-label="Site navigation"
      onClose={onClose}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 pb-[max(1rem,env(safe-area-inset-top))] sm:py-5">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:bg-cream"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Mobile">
          <ul className="divide-y divide-line">
            {site.nav.map((link, index) => {
              const id = link.href.slice(1)
              const isActive = activeId === id

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={onClose}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'flex min-h-14 items-center justify-between gap-3 py-3.5 transition-colors sm:min-h-16 sm:gap-4 sm:py-5',
                      isActive ? 'text-burgundy' : 'text-ink hover:text-burgundy',
                    )}
                  >
                    <span className="flex items-baseline gap-3 sm:gap-4">
                      <span className="eyebrow w-6 shrink-0 text-current opacity-60">
                        0{index + 1}
                      </span>
                      <span className="font-display text-2xl leading-none sm:text-3xl">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRightIcon className="h-5 w-5 shrink-0 opacity-50" />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="mt-8 border-t border-line pt-7">
            <p className="body-lg">
              Planning a visit? The quickest way to reach the restaurant is on
              WhatsApp.
            </p>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory transition hover:bg-burgundy-deep"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
            <p className="mt-3 text-xs leading-relaxed text-stone">
              Demo number. No message is sent until you choose to send it.
            </p>
          </div>
        </nav>

        <div className="border-t border-line px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-5">
          <p className="text-xs leading-relaxed text-stone">
            {site.contact.address.line1}
            <br />
            {site.contact.address.line2}
          </p>
          <DemoBadge className="mt-4" />
        </div>
      </div>
    </dialog>
  )
}
