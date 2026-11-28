import { testimonials } from '../../data/testimonials'
import { Container } from '../ui/Container'
import { DemoBadge } from '../ui/DemoBadge'
import { SectionHeading } from '../ui/SectionHeading'

const [featured, ...supporting] = testimonials

export function Testimonials() {
  return (
    <section
      id="testimonials"
      data-surface="dark"
      className="relative overflow-hidden bg-burgundy py-[var(--space-section)] text-ivory"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(173,133,81,0.2),transparent_38%),radial-gradient(circle_at_10%_90%,rgba(23,19,15,0.28),transparent_42%)]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              light
              eyebrow="05 — Kind words"
              title={
                <>
                  What guests{' '}
                  <em className="font-light italic text-gold">might</em> say.
                </>
              }
              description="Sample quotes written to show tone and layout. They are not real customer reviews."
            />

            <div className="mt-7">
              <DemoBadge light />
            </div>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-ivory/60">
              No ratings, review counts, or verified-customer claims are used
              anywhere on this demo.
            </p>
          </div>

          <div className="lg:col-span-8">
            <figure className="border-t border-ivory/20 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <span
                className="block font-display text-6xl leading-[0.6] text-gold/60 sm:text-7xl"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="mt-4 font-display text-xl leading-snug text-ivory sm:mt-6 sm:text-3xl lg:text-[2.15rem]">
                {featured.quote}
              </blockquote>
              <figcaption className="mt-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ivory/5 font-display text-sm text-gold">
                  {featured.initials}
                </span>
                <span>
                  <span className="block text-sm font-medium text-ivory">
                    {featured.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-ivory/60">
                    {featured.context}
                  </span>
                </span>
                <span className="rounded-full border border-ivory/20 px-2.5 py-1 text-[0.5625rem] uppercase tracking-[0.16em] text-ivory/60">
                  Demo quote
                </span>
              </figcaption>
            </figure>

            <div className="mt-10 grid gap-8 border-t border-ivory/15 pt-8 sm:grid-cols-2">
              {supporting.map((testimonial) => (
                <figure key={testimonial.id}>
                  <blockquote className="font-display text-lg leading-relaxed text-ivory/90">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 font-display text-xs text-ivory/75">
                      {testimonial.initials}
                    </span>
                    <span>
                      <span className="block text-xs font-medium text-ivory/85">
                        {testimonial.name}
                      </span>
                      <span className="mt-0.5 block text-[0.6875rem] text-ivory/70">
                        {testimonial.context}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
