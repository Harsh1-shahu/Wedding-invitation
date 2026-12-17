import React, { useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import Section from './Section.jsx'

export default function Venue() {
  const { t, details: wedding, language } = useLanguage()
  const [message, setMessage] = useState('')
  const address = `${wedding.venue}, ${wedding.address}`
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(wedding.mapsQuery)}`

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address)
      setMessage('copied')
    } catch {
      // Clipboard may be unavailable on mobile over local HTTP.
      setMessage('selectAddress')
    }
  }

  return (
    <Section id="venue" subtitle={t.location} title={t.reach}>
      <img src={language === 'en' ? './art/map.svg' : `./art/map-${language}.svg`} alt={t.mapAlt} className="mx-auto mt-6 w-full max-w-sm rounded-xl border border-wine/15" />
      <h3 className="mt-5 font-heading text-3xl font-semibold">{wedding.venue}</h3>
      <p className="my-2 text-xs text-muted">{wedding.address}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <a href={directions} target="_blank" rel="noreferrer" className="primary-button">{t.directions} ↗</a>
        <button type="button" onClick={copyAddress} className="outline-button">{t.copyAddress}</button>
      </div>
      {message && (
        <div role="status" className="mt-3 text-xs text-muted">
          <p>{t[message]}</p>
          {message !== 'copied' && <p className="mt-1 select-all">{address}</p>}
        </div>
      )}
    </Section>
  )
}
