export type DietaryTag = 'V' | 'VG' | 'GF'

export type MenuCategoryId = 'entrees' | 'plates' | 'desserts' | 'drinks'

export interface ImageAsset {
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
}

export interface NavLink {
  label: string
  href: string
}

export interface HoursEntry {
  days: string
  hours: string
}

export interface SiteInfo {
  name: string
  firstName: string
  secondName: string
  tagline: string
  description: string
  demoLabel: string
  demoNotice: string
  nav: NavLink[]
  contact: {
    phoneDisplay: string
    phoneHref: string
    whatsappNumber: string
    email: string
    address: {
      line1: string
      line2: string
      note: string
    }
    generalMessage: string
  }
  hours: HoursEntry[]
  hoursNote: string
}

export interface MenuCategory {
  id: MenuCategoryId
  label: string
  frenchLabel: string
  description: string
  image: ImageAsset
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategoryId
  tags?: DietaryTag[]
}

export interface SignatureDish {
  id: string
  name: string
  description: string
  price: number
  label: string
  image: ImageAsset
}

export interface GalleryImage {
  id: string
  caption: string
  image: ImageAsset
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  context: string
  initials: string
}
