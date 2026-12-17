import React from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import Section from './Section.jsx'
import { Divider } from './Decorations.jsx'

export default function Reception() {
  const { t, details: wedding } = useLanguage()
  const reception = wedding.reception

  return (
    <Section id="reception" subtitle={t.moreEvening} title={t.celebrate}>
      <div className="royal-background mx-auto mt-6 max-w-sm rounded-2xl p-3 text-[#f8e4c4] shadow-xl shadow-wine/20">
        <div className="rounded-xl border border-[#dfb77c]/60 px-4 py-8">
          <p className="text-[10px] font-medium tracking-[0.2em] uppercase">{t.invited}</p>
          <h3 className="mt-2 font-heading text-4xl font-semibold">{t.reception}</h3>
          <span aria-hidden="true" className="mt-3 block text-4xl text-gold">♧ ♧</span>
          <Divider />
          <p className="font-heading text-2xl font-semibold">{reception.date}</p>
          <p className="mt-2 text-xs">{reception.time} · {t.dinner}</p>
          <p className="mt-2 text-xs">{reception.place}</p>
          <p className="mt-5 inline-block rounded-full border border-gold/70 px-4 py-2 text-[10px] uppercase">{t.dressCode}: {reception.dress}</p>
        </div>
      </div>
    </Section>
  )
}
