import { site } from '../data/site'

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const generalWhatsAppUrl = createWhatsAppUrl(site.contact.generalMessage)

/**
 * Opens WhatsApp in a new tab without exposing `window.opener`.
 * Using a temporary anchor keeps the action user-initiated and reliable
 * across browsers that block programmatic `window.open` calls.
 */
export function openWhatsApp(message: string): void {
  const link = document.createElement('a')
  link.href = createWhatsAppUrl(message)
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

