import React from 'react'
import { useLanguage } from '../LanguageContext.jsx'

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div className="language-selector fixed top-3 z-40 flex min-h-10 items-center gap-2 rounded-full border border-gold/60 bg-cream px-4 py-2 text-wine shadow-md">

      {/* Globe Icon */}

      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="shrink-0"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
      </svg>

      {/* Language Dropdown */}

      <select
        aria-label={t.language}
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        className="min-w-[85px] cursor-pointer border-none bg-transparent py-0.5 text-sm leading-normal font-semibold text-wine outline-none focus:border-transparent focus:outline-none focus:ring-0"
      >
        <option value="en" lang="en">English</option>
        <option value="hi" lang="hi">हिन्दी</option>
        <option value="mr" lang="mr">मराठी</option>
      </select>

    </div>
  )
}