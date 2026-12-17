import React from 'react'
import { Divider } from './Decorations.jsx'

// A shared layout keeps all invitation sections consistent.
export default function Section({ id, subtitle, title, children }) {
  return (
    <section id={id} className="reveal scroll-mt-5 px-5 py-12 text-center sm:px-8 sm:py-16">
      <p className="eyebrow">{subtitle}</p>
      <h2 className="mt-1 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
        {title}
      </h2>
      <Divider />
      {children}
    </section>
  )
}
