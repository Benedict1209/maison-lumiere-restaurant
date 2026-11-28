import { useEffect, useState } from 'react'
import { site } from '../../data/site'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { cn } from '../../lib/cn'
import { generalWhatsAppUrl } from '../../lib/whatsapp'
import { ButtonLink } from '../ui/Button'
import { MenuIcon, WhatsAppIcon } from '../ui/icons'
import { Logo } from '../ui/Logo'
import { Container } from '../ui/Container'
import { MobileMenu } from './MobileMenu'

const NAV_IDS = site.nav.map((link) => link.href.slice(1))

export function SiteHeader() {
  const activeId = useScrollSpy(NAV_IDS)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <a
        href="#main"
        className="skip-link rounded-full bg-burgundy text-sm font-medium text-ivory"
      >
        Skip to content
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-all duration-[400ms]',
          scrolled
            ? 'border-line/80 bg-ivory/92 backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-20 sm:gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {site.nav.map((link) => {
                const id = link.href.slice(1)
                const isActive = activeId === id

                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative py-2 text-[0.8125rem] font-medium tracking-wide text-stone transition-colors hover:text-ink',
                        'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-burgundy after:transition-transform after:duration-300',
                        'hover:after:scale-x-100',
                        isActive && 'text-ink after:scale-x-100',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="hidden items-center lg:flex">
            <ButtonLink
              href={generalWhatsAppUrl}
              external
              size="sm"
              icon={<WhatsAppIcon className="h-4 w-4" />}
            >
              Enquire
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ivory/50 text-ink transition hover:bg-cream lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </Container>
      </header>

      <MobileMenu
        open={menuOpen}
        activeId={activeId}
        onClose={() => setMenuOpen(false)}
      />
    </>
  )
}
