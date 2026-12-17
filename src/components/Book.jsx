import React, { useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import { Flowers } from './Decorations.jsx'

export default function Book({ onOpen }) {
  const { t, details: wedding } = useLanguage()
  const [opening, setOpening] = useState(false)

  function openBook() {
    setOpening(true)
  }

  function finishOpening(event) {
    if (event.target === event.currentTarget) {
      onOpen()
    }
  }

  return (
    <section className="book-scene relative grid min-h-svh place-items-center overflow-hidden px-5 text-center">

      <Flowers />

      <div className={`book-stage ${opening ? 'is-opening' : ''}`}>

        <p className="book-caption eyebrow absolute inset-x-0 -top-14">
          {t.celebration}
        </p>

        {/* Wedding Book */}

        <button
          type="button"
          aria-label={t.openInvitation}
          disabled={opening}
          onClick={openBook}
          className="book relative block size-full cursor-pointer rounded-sm disabled:cursor-default"
        >

          {/* Back Cover */}

          <span className="book-back absolute inset-0 rounded-sm" />

          {/* Book Pages */}

          <span className="book-pages absolute inset-0 rounded-sm" />

          {/* First Page With Ganesh Icon */}

          <span className="book-first-page absolute inset-0 grid place-items-center rounded-sm">

            <span className="absolute inset-3 border border-gold/30" />

            <img
              src="./art/floral.svg"
              alt=""
              className="absolute top-0 left-0 w-14 opacity-70"
            />

            <img
              src="./art/floral.svg"
              alt=""
              className="absolute right-0 bottom-0 w-14 rotate-180 opacity-70"
            />

            <img
              src="./art/ganesh.svg"
              alt={t.ganesh}
              className="w-14"
            />

          </span>

          {/* Rotating Book Cover */}

          <span className="book-cover absolute inset-0">

            {/* Front Side */}

            <span className="cover-front absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-sm px-4 text-[#f5d99e]">

              <span className="absolute inset-3 border border-[#dfb77c] outline outline-offset-4 outline-[#b98858]" />

              {/* Corner Decorations */}

              <span className="absolute top-3 left-4 text-2xl">
                ❧
              </span>

              <span className="absolute top-3 right-4 -scale-x-100 text-2xl">
                ❧
              </span>

              <span className="absolute bottom-3 left-4 -scale-y-100 text-2xl">
                ❧
              </span>

              <span className="absolute right-4 bottom-3 rotate-180 text-2xl">
                ❧
              </span>

              {/* Ganesh Icon */}

              <span className="grid size-16 place-items-center rounded-full border border-[#e8c58f] shadow-[0_0_18px_#eac07840] sm:size-20">

                <img
                  src="./art/ganesh.svg"
                  alt=""
                  className="cover-ganesh w-11 sm:w-14"
                />

              </span>

              <span className="font-heading text-[clamp(20px,5.7vw,34px)] font-semibold tracking-wide italic">
                {t.bookTitle}
              </span>

              <span className="text-[8px] tracking-[0.2em] uppercase">
                {t.bookSubtitle}
              </span>

              <span className="font-heading text-lg italic">
                {wedding.groom} {t.and} {wedding.bride}
              </span>

            </span>

            {/* Inside Side Of Cover */}

            <span className="cover-inside absolute inset-0 rounded-sm" />

          </span>

        </button>

        {/* Open Invitation Button */}

        <div className="book-caption absolute top-full inset-x-[-20px] mt-8 flex flex-col items-center gap-3">

          <span className="bob grid size-9 place-items-center rounded-full border border-wine/40">
            ↓
          </span>

          <button
            type="button"
            onClick={openBook}
            disabled={opening}
            className="eyebrow cursor-pointer disabled:cursor-default"
          >
            {t.tapBook}
          </button>

          <p className="font-heading text-base italic text-muted">
            {t.fromFamilies}
          </p>

        </div>

      </div>

      {/* Expanding Ganesh Blessing Page */}

      {opening && (
        <div
          className="blessing-page pointer-events-none absolute inset-0 z-20 grid place-items-center"
          onAnimationEnd={finishOpening}
        >

          <img
            src="./art/ganesh.svg"
            alt={t.ganesh}
            className="blessing-ganesh w-14"
          />

        </div>
      )}

    </section>
  )
}