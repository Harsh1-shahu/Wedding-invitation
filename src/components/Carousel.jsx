import React, { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'

export default function Carousel({ children, label }) {
  const { t, language } = useLanguage()

  const slides = React.Children.toArray(children)
  const total = slides.length

  const [active, setActive] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [visible, setVisible] = useState(false)

  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const startX = useRef(0)
  const startY = useRef(0)
  const carouselRef = useRef(null)

  const autoPlayTime = 3500

  // Translated autoplay controls

  const autoplayLabels = {
    en: { pause: 'Pause', play: 'Play' },
    hi: { pause: 'रोकें', play: 'चलाएँ' },
    mr: { pause: 'थांबवा', play: 'सुरू करा' },
  }

  const controls = autoplayLabels[language] || autoplayLabels.en

  // Automatically change the cards

  useEffect(() => {
    if (total <= 1 || paused || dragging || !visible) return

    const timer = setTimeout(() => {
      setActive((previous) => (previous + 1) % total)
    }, autoPlayTime)

    return () => clearTimeout(timer)
  }, [active, total, paused, dragging, visible])

  // Autoplay only when the carousel is visible

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      { threshold: 0.25 }
    )

    observer.observe(carouselRef.current)

    return () => observer.disconnect()
  }, [])

  // Next card

  function nextSlide() {
    if (total <= 1) return

    setActive((previous) => (previous + 1) % total)
  }

  // Previous card

  function previousSlide() {
    if (total <= 1) return

    setActive((previous) => (previous - 1 + total) % total)
  }

  // Start swiping

  function handlePointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return

    startX.current = event.clientX
    startY.current = event.clientY

    setDragging(true)

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  // Complete swiping

  function handlePointerUp(event) {
    if (!dragging) return

    const distanceX = event.clientX - startX.current
    const distanceY = event.clientY - startY.current

    // Only change cards for a horizontal swipe

    if (Math.abs(distanceX) > Math.abs(distanceY)) {
      if (distanceX < -40) {
        nextSlide()
      }

      if (distanceX > 40) {
        previousSlide()
      }
    }

    setDragging(false)
  }

  // Cancel swiping

  function handlePointerCancel() {
    setDragging(false)
  }

  // Decide each card's position

  function getPosition(index) {
    if (index === active) {
      return 'coverflow-center'
    }

    if (index === (active + 1) % total) {
      return 'coverflow-right'
    }

    if (index === (active - 1 + total) % total) {
      return 'coverflow-left'
    }

    return 'coverflow-hidden'
  }

  return (
    <div
      ref={carouselRef}
      className="mt-6"
      aria-label={label}
    >

      {/* 3D Carousel */}

      <div
        className="coverflow-stage select-none"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onLostPointerCapture={handlePointerCancel}
        onDragStart={(event) => event.preventDefault()}
      >

        {slides.map((slide, index) => (

          <div
            key={slide.key || index}
            aria-hidden={index !== active}
            className={`coverflow-slide ${getPosition(index)}`}
          >
            {slide}
          </div>

        ))}

      </div>

      {/* Carousel Navigation */}

      {total > 1 && (
        <div className="mt-2 flex items-center justify-center gap-3">

          {/* Previous Button */}

          <button
            type="button"
            onClick={previousSlide}
            aria-label={`${t.previous} ${label}`}
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-gold/50 bg-cream text-wine shadow-sm transition-colors hover:bg-wine hover:text-white"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Active Slide Indicators */}

          <div className="flex items-center justify-center gap-1">

            {slides.map((_, index) => (

              <button
                type="button"
                key={index}
                onClick={() => setActive(index)}
                aria-label={`${t.show} ${label} ${index + 1}`}
                aria-current={active === index ? 'true' : undefined}
                className="grid h-9 cursor-pointer place-items-center px-1"
              >
                <span
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active === index
                      ? 'w-6 bg-wine'
                      : 'w-2 bg-wine/25'
                  }`}
                />
              </button>

            ))}

          </div>

          {/* Next Button */}

          <button
            type="button"
            onClick={nextSlide}
            aria-label={`${t.next} ${label}`}
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-gold/50 bg-cream text-wine shadow-sm transition-colors hover:bg-wine hover:text-white"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

        </div>
      )}

      {/* Swipe Instructions */}

      {total > 1 && (
        <>
          <p className="eyebrow mt-3">
            ‹ &nbsp; {t.swipe} &nbsp; ›
          </p>

          {/* Autoplay Control */}

          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="mx-auto mt-3 flex min-h-9 cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/40 bg-cream/70 px-4 text-[10px] font-semibold text-wine"
          >
            <span aria-hidden="true">
              {paused ? '▶' : 'Ⅱ'}
            </span>

            {paused ? controls.play : controls.pause}
          </button>
        </>
      )}

    </div>
  )
}