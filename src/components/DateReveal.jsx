import React, { useRef, useState, useEffect } from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import Section from './Section.jsx'
import Countdown from './Countdown.jsx'

export default function DateReveal() {
  const { t, details: wedding, locale } = useLanguage()

  const [revealed, setRevealed] = useState(false)
  const [pullHeight, setPullHeight] = useState(0)
  const [showPetals, setShowPetals] = useState(false)
  const [dragging, setDragging] = useState(false)

  const startY = useRef(null)

  const fullHeight = 280
  const date = new Date(wedding.date)

  // Flower celebration after opening the Sandesh

  useEffect(() => {
    if (!revealed) return

    const timer = setTimeout(() => {
      setShowPetals(true)
    }, 900)

    return () => clearTimeout(timer)
  }, [revealed])

  // Format wedding date according to selected language

  function formatDate(options) {
    return date.toLocaleDateString(locale, {
      timeZone: 'Asia/Kolkata',
      ...options,
    })
  }

  // Start pulling the Sandesh

  function handlePointerDown(event) {
    if (revealed) return

    startY.current = event.clientY
    setDragging(true)

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  // Expand paper while pulling

  function handlePointerMove(event) {
    if (startY.current === null || revealed) return

    const distance = event.clientY - startY.current

    const nextHeight = Math.max(
      0,
      Math.min(fullHeight, distance)
    )

    setPullHeight(nextHeight)
  }

  // Completely open the Sandesh

  function openScroll() {
    setDragging(false)
    setRevealed(true)
    setPullHeight(fullHeight)
  }

  // Reset Sandesh and flower animation

  function resetScroll() {
    setRevealed(false)
    setPullHeight(0)
    setShowPetals(false)
    setDragging(false)

    startY.current = null
  }

  // Open after pulling or tapping

  function handlePointerUp(event) {
    if (startY.current === null || revealed) return

    const distance = event.clientY - startY.current

    startY.current = null
    setDragging(false)

    if (distance >= 80 || Math.abs(distance) < 8) {
      openScroll()
    } else {
      setPullHeight(0)
    }
  }

  // Cancel pulling

  function handlePointerCancel() {
    if (!revealed) {
      setPullHeight(0)
    }

    setDragging(false)
    startY.current = null
  }

  // Support keyboard interaction

  function handleClick(event) {
    if (event.detail === 0 && !revealed) {
      openScroll()
    }
  }

  // Google Calendar date format

  function calendarDate(value) {
    return new Date(value)
      .toISOString()
      .replace(/[-:]/g, '')
      .split('.')[0] + 'Z'
  }

  const calendar = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${wedding.groom} & ${wedding.bride} Wedding`,
    dates: `${calendarDate(wedding.date)}/${calendarDate(wedding.endDate)}`,
    location: `${wedding.venue}, ${wedding.address}`,
  })

  return (
    <Section
      id="date"
      subtitle={t.saveDate}
      title={revealed ? t.markCalendar : t.pullReveal}
    >

      {/* Main Sandesh Card */}

      <div className="date-scroll-wrap relative mx-auto mt-6 max-w-[300px]">

        {/* Flower Petal Celebration */}

        {showPetals && (
          <div className="flower-burst" aria-hidden="true">

            {/* Left Side Flower Petals */}

            <div className="flower-burst-left">

              {Array.from({ length: 24 }).map((_, index) => (
                <span
                  key={index}
                  className="burst-petal"
                  style={{
                    '--x': `${40 + (index % 8) * 18}px`,
                    '--y': `${-100 - (index % 7) * 25}px`,
                    '--rotate': `${index * 45}deg`,
                    '--delay': `${index * 0.025}s`,
                    '--size': `${9 + (index % 5) * 3}px`,
                  }}
                />
              ))}

            </div>

            {/* Right Side Flower Petals */}

            <div className="flower-burst-right">

              {Array.from({ length: 24 }).map((_, index) => (
                <span
                  key={index}
                  className="burst-petal"
                  style={{
                    '--x': `${-40 - (index % 8) * 18}px`,
                    '--y': `${-100 - (index % 7) * 25}px`,
                    '--rotate': `${-index * 45}deg`,
                    '--delay': `${index * 0.025}s`,
                    '--size': `${9 + (index % 5) * 3}px`,
                  }}
                />
              ))}

            </div>

          </div>
        )}

        {/* Top Golden Rod */}

        <div className="scroll-rod">
          <span className="rod-cap left" />
          <span className="rod-cap right" />
        </div>

        {/* Expandable Wedding Scroll */}

        <div
          className={`scroll-sheet ${
            revealed ? 'revealed' : ''
          } ${
            dragging ? 'dragging' : ''
          }`}
          style={{
            height: revealed ? fullHeight : pullHeight,
          }}
        >

          <div className="scroll-sheet-inner">

            {/* Decorative Floral Corners */}

            <span className="corner top-left">❦</span>
            <span className="corner top-right">❦</span>
            <span className="corner bottom-left">❦</span>
            <span className="corner bottom-right">❦</span>

            {/* Wedding Date Content */}

            <div
              aria-hidden={!revealed}
              className={`date-card-content ${
                revealed ? 'date-card-visible' : ''
              }`}
            >

              {/* Wedding Weekday */}

              <p className="date-weekday uppercase tracking-[0.35em] text-[#8b1037]">
                {formatDate({ weekday: 'long' })}
              </p>

              {/* Wedding Date */}

              <div className="date-day font-heading text-[76px] leading-none text-[#8b1037]">
                {formatDate({ day: 'numeric' })}
              </div>

              {/* Wedding Month */}

              <div className="date-month font-heading text-[36px] leading-none text-[#8b1037] italic">
                {formatDate({ month: 'long' })}
              </div>

              {/* Wedding Year */}

              <div className="date-year mt-2 text-xs font-semibold tracking-[0.4em] text-[#8b1037]">
                {formatDate({ year: 'numeric' })}
              </div>

              {/* Golden Divider */}

              <div className="my-3 flex items-center justify-center gap-2 text-[#c08a2b]">

                <span className="h-px w-10 bg-[#c08a2b]" />

                <span className="text-sm">✦</span>

                <span className="h-px w-10 bg-[#c08a2b]" />

              </div>

              {/* Wedding Venue */}

              <p className="date-venue font-heading text-lg leading-tight text-[#7f1437]">
                {t.at} {wedding.venue}
              </p>

            </div>

          </div>

        </div>

        {/* Bottom Golden Rod */}

        <div className="scroll-rod bottom-rod">
          <span className="rod-cap left" />
          <span className="rod-cap right" />
        </div>

        {/* Pull Down Tassel */}

        <button
          type="button"
          aria-label={t.revealDate}
          aria-expanded={revealed}
          disabled={revealed}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onClick={handleClick}
          className={`scroll-tassel-button ${
            revealed ? 'opened' : ''
          }`}
        >

          <span className="tassel-string" />

          <span className="tassel-bead" />

          <span className="tassel-fringe" />

        </button>

      </div>

      {/* Pull Down Instructions */}

      <p className="mt-4 text-center text-sm text-[#8d6470]">
        {revealed
          ? `${t.seeYou} ${formatDate({ dateStyle: 'full' })}`
          : t.pullTassel}
      </p>

      {/* Countdown And Calendar Buttons */}

      {revealed && (
        <div className="fade-in mt-6">

          <Countdown />

          <div className="mt-5 flex flex-wrap justify-center gap-3">

            {/* Add To Google Calendar */}

            <a
              className="outline-button"
              href={`https://calendar.google.com/calendar/render?${calendar}`}
              target="_blank"
              rel="noreferrer"
            >
              {t.addCalendar} ↗
            </a>

            {/* Replay Sandesh Animation */}

            <button
              type="button"
              onClick={resetScroll}
              className="outline-button"
            >
              ↺ {t.replayInvitation || 'Replay'}
            </button>

          </div>

        </div>
      )}

    </Section>
  )
}