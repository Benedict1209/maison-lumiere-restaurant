import { useState } from 'react'
import {
  dietaryLabels,
  menuByCategory,
  menuCategories,
} from '../../data/menu'
import type { DietaryTag, MenuCategoryId } from '../../types'
import { cn } from '../../lib/cn'
import { formatPrice } from '../../lib/format'
import { Container } from '../ui/Container'
import { DietaryBadge } from '../ui/DietaryBadge'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartImage } from '../ui/SmartImage'

const dietaryTags: DietaryTag[] = ['V', 'VG', 'GF']

export function MenuSection() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>('entrees')

  const active =
    menuCategories.find((category) => category.id === activeCategory) ??
    menuCategories[0]
  const items = menuByCategory(activeCategory)

  return (
    <section
      id="menu"
      className="border-y border-line/70 bg-cream/45 py-[var(--space-section)]"
    >
      <Container>
        <SectionHeading
          eyebrow="02 — The menu"
          title={
            <>
              A sample menu,{' '}
              <em className="font-light italic text-burgundy">
                written for the season.
              </em>
            </>
          }
          description="Four short chapters, built around market produce and classic French technique. Choose a chapter, then explore the plates."
        />

        <p className="mt-5 text-xs leading-relaxed text-stone">
          Sample menu and pricing for demonstration only. Dietary tags are
          illustrative, not allergen advice.
        </p>

        <div
          className="no-scrollbar -mx-[var(--gutter)] mt-7 flex snap-x snap-mandatory gap-2 overflow-x-auto px-[var(--gutter)] pb-2 sm:mx-0 sm:mt-9 sm:flex-wrap sm:px-0"
          role="group"
          aria-label="Menu categories"
        >
          {menuCategories.map((category) => {
            const isActive = category.id === activeCategory

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isActive}
                className={cn(
                  'inline-flex min-h-11 shrink-0 snap-start items-center justify-center rounded-full border px-5 text-xs font-medium uppercase tracking-[0.14em] transition duration-300',
                  isActive
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-line bg-ivory/70 text-stone hover:border-ink/30 hover:bg-ivory hover:text-ink',
                )}
              >
                {category.label}
              </button>
            )
          })}
        </div>

        <div className="mt-8 grid gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div
                key={active.id}
                className="relative max-w-[460px] animate-menu-in lg:max-w-none"
              >
                <SmartImage
                  image={active.image}
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="aspect-[4/5] sm:aspect-[3/4]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[0.625rem] uppercase tracking-[0.2em] text-ivory/85">
                    {active.frenchLabel}
                  </p>
                  <p className="mt-1.5 font-display text-3xl text-ivory">
                    {active.label}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">
                {active.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[0.6875rem] text-stone">
                {dietaryTags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1.5">
                    <DietaryBadge tag={tag} />
                    <span>{dietaryLabels[tag]}</span>
                  </span>
                ))}
              </div>

              <p className="mt-4 max-w-sm text-xs leading-relaxed text-stone">
                Please confirm allergens directly with the restaurant. This
                sample menu is not allergen advice.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between gap-4 border-b border-line pb-4">
              <p className="eyebrow">{active.frenchLabel}</p>
              <p
                className="text-xs text-stone"
                aria-live="polite"
                aria-atomic="true"
              >
                {items.length} dishes
              </p>
            </div>

            <ul key={activeCategory} className="animate-menu-in divide-y divide-line/80">
              {items.map((item) => (
                <li key={item.id} className="py-5 first:pt-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                    <h3 className="min-w-0 font-display text-xl leading-tight text-ink sm:text-[1.375rem]">
                      {item.name}
                    </h3>
                    <span className="hidden sm:block" aria-hidden="true">
                      <span className="leader" />
                    </span>
                    <span className="font-display text-lg text-gold sm:text-burgundy">
                      {formatPrice(item.price)}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-start gap-x-4 gap-y-2">
                    <p className="max-w-md flex-1 text-sm leading-relaxed text-stone">
                      {item.description}
                    </p>
                    {item.tags?.length ? (
                      <div className="flex shrink-0 gap-1.5 pt-0.5">
                        {item.tags.map((tag) => (
                          <DietaryBadge key={tag} tag={tag} />
                        ))}
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-stone">
              All dishes, prices, and dietary tags are fictional sample content
              created for this demo.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
