import React from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import Section from './Section.jsx'
import Carousel from './Carousel.jsx'

export default function Festivities() {
  const { t, details: wedding } = useLanguage()
  return (
    <Section id="festivities" subtitle={t.celebrations} title={t.festivities}>
      <Carousel label={t.ceremony}>
        {wedding.events.map((event) => (
          <article key={event.image} className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-wine/10 bg-cream shadow-lg shadow-wine/10">
            <div style={{ backgroundColor: event.color }} className="grid h-40 place-items-center">
              <img src={`./${event.image}`} alt="" className="h-full w-full object-contain" />
            </div>
            <div className="relative px-4 pt-9 pb-5">
              <span style={{ backgroundColor: event.color }} className="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full border-4 border-cream text-xl">✦</span>
              <p className="text-[10px] font-medium tracking-wide text-muted">{event.date} · {event.time}</p>
              <h3 className="my-2 font-heading text-3xl font-semibold">{event.name}</h3>
              <p className="text-xs text-muted">{event.place}, {wedding.venue}</p>
              <div className="mx-auto mt-4 flex max-w-[230px] items-center justify-center gap-3 rounded-lg bg-[#f4e7e2] p-3 text-left">
                <span style={{ backgroundColor: event.color }} className="size-7 shrink-0 rounded-md" />
                <div>
                  <p className="text-[9px] uppercase tracking-wide text-muted">{t.dressCode}</p>
                  <p className="text-xs font-semibold">{event.dress}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </Carousel>
    </Section>
  )
}
