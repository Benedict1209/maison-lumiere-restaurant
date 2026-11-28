import { images } from '../../data/images'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartImage } from '../ui/SmartImage'

const principles = [
  {
    title: 'Market-led',
    description: 'A short menu that follows the season, not the calendar.',
  },
  {
    title: 'Considered wine',
    description: 'Bottles chosen for the table, from small growers and familiar names.',
  },
  {
    title: 'Unhurried service',
    description: 'Space to settle in, ask questions, and take your time.',
  },
]

export function About() {
  return (
    <section id="about" className="py-[var(--space-section)]">
      <Container>
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative max-w-[460px] lg:max-w-none">
              <SmartImage
                image={images.aboutRoom}
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="aspect-[4/5]"
              />

              <div className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[0.625rem] uppercase tracking-[0.18em] text-stone backdrop-blur-sm">
                The room · illustrative
              </div>

              <div className="absolute -bottom-5 -right-2 w-28 border-4 border-ivory shadow-[0_20px_45px_-20px_rgba(23,19,15,0.45)] sm:-bottom-6 sm:-right-6 sm:w-44">
                <SmartImage
                  image={images.aboutPrep}
                  sizes="(min-width: 640px) 176px, 128px"
                  className="aspect-square"
                />
              </div>
            </div>
            <p className="mt-9 text-[0.625rem] uppercase tracking-[0.18em] text-stone">
              Illustrative photography · Sample brand story
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7 lg:pt-4" delay={100}>
            <SectionHeading
              eyebrow="01 — The house"
              title={
                <>
                  A small room, a long table,{' '}
                  <em className="font-light italic text-burgundy">
                    a slower kind of evening.
                  </em>
                </>
              }
            />

            <div className="mt-7 max-w-xl space-y-4 text-[0.9375rem] leading-relaxed text-stone sm:text-base">
              <p>
                Maison Lumière is a fictional restaurant concept created for
                this portfolio demonstration. The story, menu, and details are
                sample content, written to show how a real restaurant&rsquo;s
                voice could feel.
              </p>
              <p>
                The idea is simple: seasonal French cooking, a warm room, and a
                wine list chosen for the table rather than the trophy shelf.
                Dishes are built around what the market gives us, then finished
                with restraint.
              </p>
              <p>
                In practice, that means a short menu, a few familiar classics,
                and enough time to linger. The kind of place you book for a
                Tuesday that needs to feel like a Friday.
              </p>
            </div>

            <div className="mt-8 grid gap-5 border-t border-line pt-6 sm:mt-9 sm:grid-cols-3 sm:gap-6 sm:pt-7">
              {principles.map((principle, index) => (
                <div key={principle.title}>
                  <span className="font-display text-2xl text-gold">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-sans text-sm font-semibold tracking-tight text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>

            <blockquote className="mt-8 border-l-2 border-gold/60 pl-4 sm:mt-10 sm:border-l sm:border-burgundy/30 sm:pl-5">
              <p className="font-display text-lg italic leading-snug text-ink-soft sm:text-2xl">
                &ldquo;We are not trying to reinvent French food. We are trying
                to cook it with care, and then get out of its way.&rdquo;
              </p>
              <footer className="mt-3 text-[0.625rem] uppercase tracking-[0.18em] text-stone">
                Illustrative chef&rsquo;s note — demo content
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
