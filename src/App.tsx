import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { About, Marquee } from './components/About'
import { Contacts } from './components/Contacts'
import { IntroLoader, PageCurtain } from './components/Curtain'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MenuSection } from './components/Menu'
import { RouteProvider, useRoute } from './hooks/useRoute'
import { LangProvider } from './i18n/LangContext'
import { initLenis } from './lib/scroll'
import { MenuPage } from './pages/MenuPage'

function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Marquee />
      <MenuSection />
      <Gallery />
      <Contacts />
    </main>
  )
}

function Shell() {
  const { route } = useRoute()
  useEffect(() => initLenis() ?? undefined, [])
  return (
    <>
      <a href="#main" className="skip-link">
        К содержанию
      </a>
      <IntroLoader />
      <Header />
      {route === 'menu' ? <MenuPage /> : <Home />}
      <Footer />
      <PageCurtain />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <RouteProvider>
          <Shell />
        </RouteProvider>
      </LangProvider>
    </MotionConfig>
  )
}
