import { images } from './images'
import type { SignatureDish } from '../types'

export const signatureDishes: SignatureDish[] = [
  {
    id: 'steak-frites',
    name: 'Steak frites',
    description:
      'Dry-aged sirloin, café de Paris butter, and hand-cut frites. The plate we would order on a Friday.',
    price: 38,
    label: 'From the grill',
    image: images.dishSteak,
  },
  {
    id: 'pork-chop',
    name: 'Herb-roasted pork chop',
    description:
      'Pommes purée, cider jus, and charred greens. Generous, seasonal, and built for a long evening.',
    price: 34,
    label: 'House plate',
    image: images.dishPork,
  },
  {
    id: 'salmon',
    name: 'Seared salmon',
    description:
      'Spring vegetables, beurre blanc, and lemon. Light on the plate, steady on the palate.',
    price: 32,
    label: 'Market plate',
    image: images.dishSalmon,
  },
]
