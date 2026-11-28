import { site } from '../../data/site'
import { DemoBadge } from '../ui/DemoBadge'
import { ArrowUpIcon, MapPinIcon, PhoneIcon } from '../ui/icons'
import { Logo } from '../ui/Logo'
import { Container } from '../ui/Container'

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cream/60">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-stone">
              A fictional contemporary French restaurant concept, built to show
              how a warm, editorial restaurant site can feel.
            </p>
            <DemoBadge className="mt-6" />
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow">Explore</p>
            <ul className="mt-3 space-y-0.5">
              {site.nav.slice(1).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-stone transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Find us</p>
            <address className="mt-5 space-y-3 not-italic text-sm text-stone">
              <p className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
                <span>
                  {site.contact.address.line1}
                  <br />
                  {site.contact.address.line2}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-burgundy" />
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="inline-flex min-h-11 items-center transition-colors hover:text-ink"
                >
                  {site.contact.phoneDisplay}
                </a>
              </p>
            </address>
            <p className="mt-5 text-xs leading-relaxed text-stone">
              {site.contact.address.note}
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <p className="max-w-4xl text-xs leading-relaxed text-stone">
            {site.demoNotice}
          </p>
          <div className="mt-6 flex flex-col gap-4 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.name}. Demo concept.
              <span className="mx-2 text-line">/</span>
              Photography via Unsplash — see{' '}
              <span className="text-ink">ATTRIBUTIONS.md</span>.
            </p>
            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-ink transition-colors hover:text-burgundy"
            >
              Back to top
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
