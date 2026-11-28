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
      className="relative overflow-hidden pb-14 pt-20 sm:pb-16 sm:pt-28 lg:pb-24 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-40 top-4 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl sm:h-[520px] sm:w-[520px]" />
        <div className="absolute -left-48 bottom-0 h-[340px] w-[340px] rounded-full bg-burgundy/5 blur-3xl sm:h-[420px] sm:w-[420px]" />
      </div>

      <Container>
        <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <DemoBadge />
              <span className="eyebrow">Contemporary French</span>
            </div>

            <h1 className="display-1 mt-5 sm:mt-7">
              Seasonal French cooking,{' '}
              <em className="font-light italic text-burgundy">
                quietly luminous.
              </em>
            </h1>

            <p className="body-lg mt-5 sm:mt-7 max-w-lg">
              A portfolio concept for a small, modern French restaurant —
              market-led plates, a considered wine list, and a room designed for
              long evenings.
            </p>

            <div className="mt-7 grid gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center">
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

            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-line pt-5 sm:mt-10 sm:gap-4 sm:pt-6">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="eyebrow text-[0.5625rem] sm:text-[0.6875rem]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-xs font-medium text-ink sm:text-sm">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-[0.6875rem] leading-relaxed text-stone sm:mt-6 sm:text-xs">
              {site.contact.address.note}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[580px] lg:max-w-[620px]">
              <div
                className="absolute -inset-2 border border-gold/30 sm:-inset-4"
                aria-hidden="true"
              />
              <div className="relative">
                <SmartImage
                  image={images.heroDining}
                  priority
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="aspect-[4/3] sm:aspect-[3/2] lg:aspect-[4/3]"
                />

                <div className="absolute bottom-3 left-3 w-28 border-4 border-ivory shadow-[0_20px_50px_-20px_rgba(23,19,15,0.55)] sm:bottom-5 sm:left-5 sm:w-40">
                  <SmartImage
                    image={images.heroChef}
                    sizes="(min-width: 640px) 160px, 112px"
                    className="aspect-square"
                  />
                </div>
              </div>

              <p className="mt-4 text-[0.625rem] uppercase tracking-[0.16em] text-stone sm:mt-5 sm:tracking-[0.18em]">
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
