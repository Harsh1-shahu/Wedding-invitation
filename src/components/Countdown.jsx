import React, { useEffect, useState } from 'react'
import { wedding } from '../wedding.js'
import { useLanguage } from '../LanguageContext.jsx'

function getSecondsLeft() {
  const difference = new Date(wedding.date).getTime() - Date.now()
  return Math.max(0, Math.floor(difference / 1000))
}

export default function Countdown() {
  const { t, locale } = useLanguage()
  const [seconds, setSeconds] = useState(getSecondsLeft)

  // Update the remaining time every second.
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(getSecondsLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60

  const time = [
    { label: t.days, value: days },
    { label: t.hours, value: hours },
    { label: t.minutes, value: minutes },
    { label: t.seconds, value: remainingSeconds },
  ]

  return (
    <div aria-label={t.countdown} className="mx-auto my-6 grid max-w-sm grid-cols-4 divide-x divide-gold/40">
      {time.map((item) => (
        <div key={item.label} className="flex flex-col items-center gap-1">
          <strong className="font-heading text-4xl leading-none tabular-nums">{item.value.toLocaleString(locale, { minimumIntegerDigits: 2, useGrouping: false })}</strong>
          <span className="eyebrow">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
