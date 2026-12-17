import React, { createContext, useContext, useEffect, useState } from 'react'
import { wedding } from './wedding.js'
import { translations, weddingTranslations } from './translations.js'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  // English is the default. Remember the guest's last selected language.
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem('wedding-language')
      return ['en', 'hi', 'mr'].includes(saved) ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  const t = translations[language]
  const translated = weddingTranslations[language]

  // Keep the original data and replace only the translated display fields.
  const details = translated ? {
    ...wedding,
    ...translated,
    events: wedding.events.map((event, index) => ({ ...event, ...translated.events[index] })),
    stories: wedding.stories.map((story, index) => ({ ...story, ...translated.stories[index] })),
    reception: { ...wedding.reception, ...translated.reception },
  } : wedding

  const locale = { en: 'en-IN', hi: 'hi-IN-u-nu-deva', mr: 'mr-IN-u-nu-deva' }[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = `${details.groom} ${t.and} ${details.bride} · ${t.weddingInvitation}`
    try {
      localStorage.setItem('wedding-language', language)
    } catch {
      // The selector still works when storage is blocked.
    }
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, details, locale }}>
      {children}
    </LanguageContext.Provider>
  )
}

// Any component can read the selected language with this small custom hook.
export function useLanguage() {
  return useContext(LanguageContext)
}
