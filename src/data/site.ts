import type { SiteInfo } from '../types'

export const site: SiteInfo = {
  name: 'Maison Lumière',
  firstName: 'Maison',
  secondName: 'Lumière',
  tagline: 'Seasonal French cooking, quietly luminous.',
  description:
    'A fictional contemporary French restaurant concept, built as a portfolio demonstration. Sample menu, editorial photography, and a WhatsApp enquiry flow.',
  demoLabel: 'Demo concept',
  demoNotice:
    'Maison Lumière is a fictional restaurant concept created for a portfolio demonstration. Names, menu items, prices, testimonials, hours, and contact details are illustrative sample content. Nothing on this site represents a real operating business.',
  nav: [
    { label: 'Home', href: '#top' },
    { label: 'The house', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Signatures', href: '#signatures' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ],
  contact: {
    phoneDisplay: '+1 (202) 555-0123',
    phoneHref: '+12025550123',
    whatsappNumber: '12025550123',
    email: 'hello@example.com',
    address: {
      line1: '123 Example Street',
      line2: 'Old Town, Demo City',
      note: 'Fictional address — replace before launch.',
    },
    generalMessage:
      'Hello Maison Lumière — I am viewing the demo website and would like to enquire about a table.',
  },
  hours: [
    { days: 'Tuesday — Thursday', hours: '5:00 pm — 10:00 pm' },
    { days: 'Friday — Saturday', hours: '5:00 pm — 11:00 pm' },
    { days: 'Sunday', hours: '11:00 am — 3:00 pm' },
    { days: 'Monday', hours: 'Closed' },
  ],
  hoursNote: 'Sample hours for demonstration only.',
}
