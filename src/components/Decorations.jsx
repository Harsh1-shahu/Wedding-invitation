import React from 'react'
import { wedding } from '../wedding.js'

// Static artwork lives in public/art, not inside React components.
export function Flowers() {
  const positions = [
    'top-0 left-0',
    'top-0 right-0 -scale-x-100',
    'bottom-0 left-0 -scale-y-100',
    'bottom-0 right-0 -scale-x-100 -scale-y-100',
  ]

  return positions.map((position) => (
    <img
      key={position}
      src="./art/floral.svg"
      alt=""
      className={`pointer-events-none absolute z-10 w-28 opacity-80 sm:w-36 ${position}`}
    />
  ))
}

export function Monogram() {
  return (
    <span className="mx-auto grid size-20 place-items-center rounded-full border border-current p-1">
      <span className="grid size-full place-items-center rounded-full border border-dotted border-current font-heading text-3xl italic">
        {wedding.groom[0]}&amp;{wedding.bride[0]}
      </span>
    </span>
  )
}

export function Divider() {
  return (
    <div aria-hidden="true" className="my-4 flex items-center justify-center gap-2 text-gold">
      <span className="h-px w-10 bg-gold/60" />
      ✦
      <span className="h-px w-10 bg-gold/60" />
    </div>
  )
}

export function Petals() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 left-1/2 z-20 w-full max-w-[540px] -translate-x-1/2 overflow-hidden">
      {Array.from({ length: 18 }, (_, index) => (
        <span
          key={index}
          className="petal"
          style={{
            left: `${(index * 37) % 100}%`,
            animationDelay: `-${index}s`,
            animationDuration: `${9 + (index % 6)}s`,
          }}
        />
      ))}
    </div>
  )
}
