import { images } from '../../data/images'
import { site } from '../../data/site'
import { generalWhatsAppUrl } from '../../lib/whatsapp'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'
import { DemoBadge } from '../ui/DemoBadge'
import { ArrowRightIcon, WhatsAppIcon } from '../ui/icons'
import { SmartImage } from '../ui/SmartImage'

const facts = [
  { label: 'Dinner', value: 'Tue — Sun' },
  { label: 'Setting', value: 'Old Town' },
  { label: 'Menu', value: 'Sample' },
]

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div
        className="pointer-events-none absolute -right-40 top-4 h-[520px] w-[520px] rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-48 bottom-0 h-[420px] w-[420px] rounded-full bg-burgundy/5 blur-3xl"
        aria-hidden="true"
      />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <DemoBadge />
              <span className="eyebrow">Contemporary French</span>
            </div>

            <h1 className="display-1 mt-7">
              Seasonal French cooking,{' '}
              <em className="font-light italic text-burgundy">
                quietly luminous.
              </em>
            </h1>

            <p className="body-lg mt-7 max-w-lg">
              A portfolio concept for a small, modern French restaurant —
              market-led plates, a considered wine list, and a room designed for
              long evenings.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={generalWhatsAppUrl}
                external
                size="lg"
                className="w-full sm:w-auto"
                icon={<WhatsAppIcon className="h-4 w-4" />}
              >
                Enquire on WhatsApp
              </ButtonLink>
              <ButtonLink
                href="#menu"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
                icon={<ArrowRightIcon className="h-4 w-4" />}
              >
                Explore the menu
              </ButtonLink>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="eyebrow">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-xs leading-relaxed text-stone">
              {site.contact.address.note}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[580px]">
              <div
                className="absolute -inset-3 border border-gold/30 sm:-inset-4"
                aria-hidden="true"
              />
              <div className="relative">
                <SmartImage
                  image={images.heroDining}
                  priority
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="aspect-[4/3]"
                />

                <div className="absolute bottom-4 left-4 w-28 border-4 border-ivory shadow-[0_20px_50px_-20px_rgba(23,19,15,0.55)] sm:bottom-5 sm:left-5 sm:w-40">
                  <SmartImage
                    image={images.heroChef}
                    sizes="(min-width: 640px) 160px, 112px"
                    className="aspect-square"
                  />
                </div>
              </div>

              <p className="mt-5 text-[0.625rem] uppercase tracking-[0.18em] text-stone">
                Illustrative photography · Fictional venue
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 hidden items-center gap-4 lg:flex" aria-hidden="true">
          <span className="h-px w-12 bg-line" />
          <span className="eyebrow">Scroll to explore</span>
        </div>
      </Container>
    </section>
  )
}
