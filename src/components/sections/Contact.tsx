import { site } from '../../data/site'
import { generalWhatsAppUrl } from '../../lib/whatsapp'
import { cn } from '../../lib/cn'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from '../ui/icons'
import { SectionHeading } from '../ui/SectionHeading'
import { ContactForm } from './ContactForm'
import { LocationMap } from './LocationMap'

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-line bg-cream/55 py-[var(--space-section)]"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <SectionHeading
              eyebrow="06 — Visit"
              title={
                <>
                  Find us, or{' '}
                  <em className="font-light italic text-burgundy">
                    start a conversation.
                  </em>
                </>
              }
              description="A fictional address and sample hours, wrapped around a working WhatsApp enquiry flow. Try the form — nothing is stored."
            />

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="border-t border-line pt-5">
                <p className="eyebrow flex items-center gap-2">
                  <MapPinIcon className="h-3.5 w-3.5 text-burgundy" />
                  Address
                </p>
                <address className="mt-3 text-sm not-italic leading-relaxed text-ink">
                  {site.contact.address.line1}
                  <br />
                  <span className="text-stone">
                    {site.contact.address.line2}
                  </span>
                </address>
                <p className="mt-2 text-xs leading-relaxed text-stone">
                  {site.contact.address.note}
                </p>
              </div>

              <div className="border-t border-line pt-5">
                <p className="eyebrow flex items-center gap-2">
                  <ClockIcon className="h-3.5 w-3.5 text-burgundy" />
                  Hours
                </p>
                <dl className="mt-3 divide-y divide-line/70">
                  {site.hours.map((entry) => (
                    <div key={entry.days} className="py-2">
                      <dt className="text-[0.8125rem] leading-snug text-ink">
                        {entry.days}
                      </dt>
                      <dd
                        className={cn(
                          'text-[0.8125rem] leading-snug',
                          entry.hours === 'Closed'
                            ? 'text-stone'
                            : 'text-stone',
                        )}
                      >
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-xs leading-relaxed text-stone">
                  {site.hoursNote}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
              <a
                href={`tel:${site.contact.phoneHref}`}
                className="inline-flex min-h-11 items-center gap-2.5 text-sm text-stone transition-colors hover:text-ink"
              >
                <PhoneIcon className="h-4 w-4 shrink-0 text-burgundy" />
                {site.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                className="inline-flex min-h-11 items-center gap-2.5 text-sm text-stone transition-colors hover:text-ink"
              >
                <MailIcon className="h-4 w-4 shrink-0 text-burgundy" />
                {site.contact.email}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={generalWhatsAppUrl}
                external
                size="lg"
                icon={<WhatsAppIcon className="h-4 w-4" />}
              >
                Message on WhatsApp
              </ButtonLink>
              <span className="text-xs text-stone">
                Opens a pre-filled chat
              </span>
            </div>

            <div className="mt-9">
              <LocationMap />
              <p className="mt-3 text-xs leading-relaxed text-stone">
                Illustrative map. No real address is associated with this demo.
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  )
}
