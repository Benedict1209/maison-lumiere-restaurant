import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { WhatsAppFab } from './components/layout/WhatsAppFab'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Gallery } from './components/sections/Gallery'
import { Hero } from './components/sections/Hero'
import { MenuSection } from './components/sections/MenuSection'
import { SignatureDishes } from './components/sections/SignatureDishes'
import { Testimonials } from './components/sections/Testimonials'
import { Marquee } from './components/ui/Marquee'

export default function App() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <MenuSection />
        <SignatureDishes />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>

      <SiteFooter />
      <WhatsAppFab />
    </>
  )
}
