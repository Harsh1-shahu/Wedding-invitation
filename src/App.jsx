import React, { useEffect, useState } from 'react'
import { wedding } from './wedding.js'
import { Petals } from './components/Decorations.jsx'
import Book from './components/Book.jsx'
import Hero from './components/Hero.jsx'
import DateReveal from './components/DateReveal.jsx'
import Festivities from './components/Festivities.jsx'
import Story from './components/Story.jsx'
import Reception from './components/Reception.jsx'
import Venue from './components/Venue.jsx'
import Footer from './components/Footer.jsx'
import Music from './components/Music.jsx'
import LanguageSelector from './components/LanguageSelector.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)

  // Animate each section once, when it enters the screen.
  useEffect(() => {
    if (!opened || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('.reveal').forEach((section) => {
      section.classList.add('waiting')
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [opened])

  function openInvitation() {
    setOpened(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function replayInvitation() {
    setOpened(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="min-h-svh bg-[#e9d9d8]">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 hidden opacity-60 lg:block">
        <img src="./art/floral.svg" alt="" className="absolute top-5 left-5 w-[25vw] max-w-sm" />
        <img src="./art/floral.svg" alt="" className="absolute top-5 right-5 w-[25vw] max-w-sm -scale-x-100" />
      </div>
      <main className="invitation-background relative isolate mx-auto min-h-svh w-full max-w-[540px] overflow-hidden shadow-2xl shadow-wine/10">
        <Petals />
        <LanguageSelector />
        {opened ? (
          <div className="fade-in">
            <Hero />
            <DateReveal />
            <Festivities />
            <Story />
            <Reception />
            <Venue />
            <Footer onReplay={replayInvitation} />
          </div>
        ) : (
          <Book onOpen={openInvitation} />
        )}
        {wedding.music && <Music />}
      </main>
    </div>
  )
}
