import React, { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../LanguageContext.jsx'

export default function Music() {
  const { t, details: wedding } = useLanguage()
  const audio = useRef(null)

  const [playing, setPlaying] = useState(false)

  // Automatically play music when the website opens
  useEffect(() => {
    audio.current.play().catch(() => {
      // Browser may block automatic playback
    })

    // Play music on the first user interaction
    function startMusic(event) {
      // Ignore clicks on the music control button
      if (event.target.closest('#music-toggle')) return

      if (audio.current.paused) {
        audio.current.play().catch(() => {})
      }
    }

    document.addEventListener('click', startMusic, {
      once: true,
      capture: true,
    })

    return () => {
      document.removeEventListener('click', startMusic, true)
    }
  }, [])

  // Turn music ON or OFF
  function toggleMusic() {
    if (audio.current.paused) {
      audio.current.play().catch(() => {})
    } else {
      audio.current.pause()
    }
  }

  return (
    <>
      {/* Background Music */}

      <audio
        ref={audio}
        src={`./${wedding.music}`}
        preload="auto"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {/* Music Control Button */}

      <button
        id="music-toggle"
        type="button"
        onClick={toggleMusic}
        aria-label={playing ? t.pauseMusic : t.playMusic}
        aria-pressed={playing}
        className={`music-button fixed bottom-5 z-30 grid size-12 cursor-pointer place-items-center rounded-full border border-wine/20 text-2xl shadow-lg transition-all duration-300 ${
          playing
            ? 'bg-wine text-cream'
            : 'bg-cream text-wine'
        }`}
      >
        <span className={playing ? 'bob' : ''}>
          {playing ? '♫' : '♪'}
        </span>
      </button>
    </>
  )
}