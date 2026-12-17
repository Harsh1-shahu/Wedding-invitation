import React from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import { Divider, Monogram } from './Decorations.jsx'

export default function Footer({ onReplay }) {
  const { t, details: wedding, locale } = useLanguage()
  return (
    <footer className="reveal bg-wine/5 px-6 py-14 text-center">
      <div className="mb-4 text-gold"><Monogram /></div>
      <p className="eyebrow">{t.counting}</p>
      <h2 className="mt-3 font-heading text-4xl">{t.withLove}</h2>
      <p className="font-heading text-5xl font-semibold italic">{wedding.groom} {t.and} {wedding.bride}</p>
      <Divider />
      <p className="font-heading text-xl italic text-muted">{t.presence}</p>
      <button type="button" onClick={onReplay} className="outline-button mt-6">↺ {t.replay}</button>
      <p className="mt-6 text-[10px] text-muted">{t.madeWithLove} · {new Date(wedding.date).getFullYear().toLocaleString(locale, { useGrouping: false })}</p>
    </footer>
  )
}
