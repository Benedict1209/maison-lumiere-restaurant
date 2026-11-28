import type { DietaryTag } from '../../types'
import { dietaryLabels } from '../../data/menu'

interface DietaryBadgeProps {
  tag: DietaryTag
}

export function DietaryBadge({ tag }: DietaryBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-line px-1.5 py-0.5 text-[0.625rem] font-medium tracking-wide text-stone">
      <span aria-hidden="true">{tag}</span>
      <span className="sr-only">{dietaryLabels[tag]}</span>
    </span>
  )
}
