import { signatureDishes } from '../../data/dishes'
import { formatPrice } from '../../lib/format'
import { ArrowRightIcon } from '../ui/icons'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartImage } from '../ui/SmartImage'

export function SignatureDishes() {
  return (
    <section id="signatures" className="py-[var(--space-section)]">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="03 — Signature plates"
            title={
              <>
                Three plates we would{' '}
                <em className="font-light italic text-burgundy">
                  order again.
                </em>
              </>
            }
            description="Illustrative favourites from the sample menu — not real sales data or customer rankings."
          />

          <a
            href="#menu"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-sm font-medium text-ink transition-colors hover:text-burgundy md:self-auto"
          >
            View the full sample menu
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {signatureDishes.map((dish, index) => (
            <Reveal key={dish.id} delay={index * 90}>
              <article className="group">
                <div className="relative overflow-hidden">
                  <SmartImage
                    image={dish.image}
                    sizes="(min-width: 768px) 31vw, 92vw"
                    className="aspect-[4/3]"
                    imgClassName="transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-ivory/92 px-3 py-1 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-stone backdrop-blur-sm">
                    {dish.label}
                  </span>

                  <span className="absolute bottom-4 right-4 rounded-full bg-ivory/95 px-3.5 py-1.5 font-display text-lg text-burgundy shadow-sm">
                    {formatPrice(dish.price)}
                  </span>
                </div>

                <h3 className="display-3 mt-5 md:min-h-[2.24em]">{dish.name}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone">
                  {dish.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-xs leading-relaxed text-stone">
          Signature plates are sample content. Prices are illustrative USD
          amounts.
        </p>
      </Container>
    </section>
  )
}
