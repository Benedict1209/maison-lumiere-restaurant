import { generalWhatsAppUrl } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../ui/icons'

export function WhatsAppFab() {
  return (
    <aside
      aria-label="Quick contact"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 sm:right-5"
    >
      <a
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp (opens in a new tab)"
        className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-burgundy px-4 text-ivory shadow-[0_18px_45px_-18px_rgba(23,19,15,0.75)] transition duration-300 ease-out-expo hover:-translate-y-1 hover:bg-burgundy-deep sm:px-5"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        <span className="hidden text-sm font-medium sm:inline">Enquire</span>
      </a>
    </aside>
  )
}
