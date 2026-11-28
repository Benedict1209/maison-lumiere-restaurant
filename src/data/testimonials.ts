import type { Testimonial } from '../types'

/**
 * These are fictional, illustrative quotes written for the demo.
 * They are not real customer reviews and must not be presented as such.
 */
export const testimonials: Testimonial[] = [
  {
    id: 'quote-1',
    quote:
      'The kind of room that makes you cancel whatever you had planned after dinner.',
    name: 'Sample guest A.',
    context: 'Illustrative dinner review',
    initials: 'SA',
  },
  {
    id: 'quote-2',
    quote:
      'We came for the steak frites and stayed for the wine list. Nobody rushed us, and the room felt warm without trying too hard.',
    name: 'Sample guest B.',
    context: 'Illustrative dinner review',
    initials: 'SB',
  },
  {
    id: 'quote-3',
    quote:
      'A quietly confident menu. Nothing shouted, everything landed.',
    name: 'Sample guest C.',
    context: 'Illustrative dinner review',
    initials: 'SC',
  },
]
