import React from 'react'
import { useLanguage } from '../LanguageContext.jsx'
import Section from './Section.jsx'
import Carousel from './Carousel.jsx'

export default function Story() {
  const { t, details: wedding } = useLanguage()
  return (
    <Section id="story" subtitle={t.moments} title={t.story}>
      <Carousel label={t.memory}>
        {wedding.stories.map((story) => (
          <article key={story.image} className="mx-auto max-w-xs">
            <div className="relative h-[330px] overflow-hidden rounded-t-[48%_35%] rounded-b-lg border-[5px] border-cream shadow-lg shadow-wine/10">
              <img src={`./${story.image}`} alt={story.title} loading="lazy" className="size-full object-cover" />
              <span className="absolute inset-x-2 bottom-3 mx-auto w-fit rounded-full bg-cream/95 px-4 py-1.5 font-heading text-lg font-semibold italic">{story.title}</span>
            </div>
            <p className="mt-3 font-heading text-xl italic text-muted">{story.caption}</p>
          </article>
        ))}
      </Carousel>
    </Section>
  )
}
