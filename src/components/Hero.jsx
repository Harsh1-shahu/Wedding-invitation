import React from 'react'
import { useLanguage } from '../LanguageContext.jsx'

export default function Hero() {
  const { t, details: wedding } = useLanguage()

  const photo = wedding.heroPhoto || 'art/garden.svg'

  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col items-center justify-center px-2 py-3"
    >

      {/* Main Wedding Invitation */}

      <div className="relative isolate flex min-h-[min(670px,calc(100svh_-_1.5rem))] w-full flex-col overflow-hidden bg-[#f9e5e3] shadow-xl">

        {/* Golden Arch With Background Image */}

        <div className="absolute inset-x-[10.5%] top-[7%] bottom-[7%] overflow-hidden rounded-t-[50%_28%] rounded-b-xl border-[3px] border-double border-[#c69c49] bg-[#fff5ed]">

          <img
            src={`/${photo}`}
            alt={t.couple}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Soft Background Gradient */}

          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#fff5ee_0%,#fff5eed9_20%,#fff5eebf_50%,#fff5eeed_85%,#fff5ee_100%)]" />

        </div>

        {/* Wedding Frame */}

        <img
          src="/art/wedding-frame.png"
          alt=""
          aria-hidden="true"
          className="wedding-frame pointer-events-none absolute inset-0 z-20 h-full w-full object-fill"
        />

        {/* Wedding Content */}

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-[13%] pt-[clamp(40px,8svh,75px)] pb-[clamp(45px,9svh,75px)] text-center">

          {/* Ganesh Blessing */}

          <div className="hero-reveal reveal-blessing flex items-center justify-center gap-3">

            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#bb9143] sm:w-12" />

            <div className="grid size-[clamp(50px,9svh,76px)] place-items-center rounded-full border-2 border-[#c49a47] bg-[#fff8ed] shadow-[0_3px_10px_#b98c4130]">

              <img
                src="/art/ganesh.svg"
                alt={t.ganesh}
                className="w-[65%]"
              />

            </div>

            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#bb9143] sm:w-12" />

          </div>

          {/* Family Heading */}

          <p className="hero-reveal reveal-eyebrow mt-4 text-[10px] leading-relaxed font-bold tracking-[0.18em] text-[#741137] uppercase sm:text-xs">
            {t.together}
          </p>

          {/* Bride And Groom Names */}

          <h1 className="mt-[clamp(12px,3svh,28px)] w-full font-heading font-semibold text-[#790c32]">

            {/* Groom Name */}

            <span className="name-reveal reveal-groom block text-[clamp(38px,min(11vw,8svh),76px)] leading-none tracking-tight">
              {wedding.groom}
            </span>

            {/* Groom Family Details */}

            <span className="hero-reveal reveal-groom-family mt-3 flex flex-col items-center gap-1 font-sans">

              <span className="text-[9px] font-bold tracking-[0.3em] text-[#741137] uppercase">
                {t.sonOf}
              </span>

              <span className="text-[11px] leading-relaxed font-semibold tracking-normal text-[#741137] sm:text-xs">
                {wedding.groomParents}
              </span>

              <span className="text-[10px] leading-relaxed font-normal tracking-normal text-[#94616f] italic sm:text-xs">
                {wedding.groomFamily}
              </span>

            </span>

            {/* Golden Ampersand */}

            <span className="hero-reveal reveal-ampersand my-[clamp(8px,2svh,20px)] flex items-center justify-center gap-3">

              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#bc9344]" />

              <span className="font-heading text-4xl font-semibold text-[#ac7e2d] italic">
                {t.and}
              </span>

              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#bc9344]" />

            </span>

            {/* Bride Name */}

            <span className="name-reveal reveal-bride block text-[clamp(38px,min(11vw,8svh),76px)] leading-none tracking-tight">
              {wedding.bride}
            </span>

            {/* Bride Family Details */}

            <span className="hero-reveal reveal-bride-family mt-3 flex flex-col items-center gap-1 font-sans">

              <span className="text-[9px] font-bold tracking-[0.3em] text-[#741137] uppercase">
                {t.daughterOf}
              </span>

              <span className="text-[11px] leading-relaxed font-semibold tracking-normal text-[#741137] sm:text-xs">
                {wedding.brideParents}
              </span>

              <span className="text-[10px] leading-relaxed font-normal tracking-normal text-[#94616f] italic sm:text-xs">
                {wedding.brideFamily}
              </span>

            </span>

          </h1>

          {/* Wedding Invitation Message */}

          <div className="hero-reveal reveal-message mt-[clamp(14px,3svh,28px)]">

            <p className="font-heading text-[clamp(20px,3.5svh,30px)] leading-snug font-semibold text-[#790c32] italic">
              {t.invitationLine1}
              <br />
              {t.invitationLine2}
            </p>

          </div>

          {/* Golden Decorative Divider */}

          <div className="hero-reveal reveal-message mt-3 flex items-center justify-center gap-2">

            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#b99042]" />

            <span className="text-xl text-[#b99042]">
              ✦
            </span>

            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#b99042]" />

          </div>

          {/* Scroll Down Button Inside Frame */}

          <a
            href="#date"
            className="group mt-4 flex cursor-pointer flex-col items-center justify-center gap-2 text-[#741137]"
          >

            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
              {t.scrollDown}
            </span>

            {/* Animated Down Arrow */}

            <span className="motion-safe:animate-bounce grid size-8 place-items-center rounded-full border border-[#b99042] bg-[#fff8ed]/80 text-[#ac7e2d] shadow-sm transition-colors duration-300 group-hover:bg-[#790c32] group-hover:text-white">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="m6 13 6 6 6-6" />
              </svg>

            </span>

          </a>

        </div>

      </div>

    </section>
  )
}