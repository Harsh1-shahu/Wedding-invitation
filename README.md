# Animated Wedding Invitation — Simple React + Tailwind

A beginner-friendly rewrite of the animated wedding invitation. Same maroon, gold and blush theme, with individual section components and reusable artwork stored as SVG files.

## Run locally

Use Node.js 20.19+ or 22.12+ (Node 22 LTS is recommended). Open this folder in VS Code and run:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. The dev script already includes `--host`, so you can use the Network URL on a phone connected to the same Wi-Fi (allow Node through your firewall if needed).

## Stack

React 19, Vite 6, JavaScript (JSX) and Tailwind CSS 4. Tailwind is configured in `vite.config.js` through `@tailwindcss/vite`. `src/index.css` imports Tailwind and declares the color/font theme. No Tailwind v3 config file is required. No backend, database, animation framework or TypeScript is used.

## Read the code in this order

1. `src/App.jsx`: the `opened` state decides whether the invitation book or wedding pages are visible. It also enables scroll reveal animations.
2. `src/wedding.js`: all sample names, dates, events, pictures and venue details.
3. `src/components/Book.jsx`: clicking changes `opening` state, which adds a CSS class and opens the book. When the transition finishes, it calls the parent function.
4. `src/components/Hero.jsx`: displays names and the couple illustration.
5. `src/components/DateReveal.jsx`: clicking or pulling the tassel reveals the date. `useRef` stores the pointer's starting position, and `useState` controls the paper height and visibility. The calendar button opens a pre-filled Google Calendar event (not an ICS download).
6. `src/components/Countdown.jsx`: `useEffect` starts a timer; `useState` stores remaining seconds. The interval is cleaned up when the component unmounts.
7. `src/components/Carousel.jsx`: native horizontal scrolling + Tailwind scroll snap, with previous/next and dot navigation. `useRef` gives access to the scroll container. `Festivities.jsx` and `Story.jsx` pass their cards as children.
8. `src/components/Reception.jsx`, `Venue.jsx`, `Footer.jsx`: remaining invitation sections.
9. `src/components/Music.jsx`: the audio element and play/pause control. Music starts only when requested by the guest. Music continues while the invitation opens; replay resets the audio.
10. `src/components/Decorations.jsx`: small reusable decoration components. `public/art/` contains the original SVG art, not complex SVG markup inside React.
11. `src/index.css`: Tailwind setup and shared classes, plus keyframes and a few decorative effects that are easier to express in plain CSS.

## Customize

- Update `src/wedding.js` with the actual wedding date, end time, ceremony dates and venue. All details currently are **sample data**, not confirmed wedding details.
- Add your images to `public/photos/` and set `heroPhoto: 'photos/couple.jpg'`. Set each story's `image` property to your own path.
- Set `music: ''` to disable the bundled original instrumental loop, or supply music you have rights to use.
- Change the color tokens in `src/index.css` if desired.
- The venue graphic is decorative; the directions button opens Google Maps for the configured `mapsQuery`. Verify the real venue address before sharing.
- Google fonts, Google Calendar and directions need internet access. The SVG art and audio are local.

## Build and deploy

```powershell
npm run build
npm run preview
```

For Netlify use build command `npm run build`, publish directory `dist`. No server or database needed. The project folder is intentionally shipped without `node_modules`.

## Verification  
  
All JavaScript/JSX files passed syntax parsing. Tailwind CSS 4 compilation was checked separately. A complete Vite build and interactive browser testing require installing the npm dependencies; the package registry was unreachable in the creation environment.

## English, Hindi and Marathi

A language dropdown is visible at the top right on both the closed book and every invitation section. English is the default. The last language is saved in the browser using localStorage, and switching language does not reload the website or reset the book, date reveal, countdown or music component.

- `src/translations.js`: the `translations` object holds interface labels in `en`, `hi` and `mr`. `weddingTranslations` holds translated names, family details, venue, ceremony details, story captions and reception details.
- `src/wedding.js`: original English wedding details, actual countdown date, calendar end date, Maps query and image/audio paths. Keep these and their translated display equivalents synchronized when changing sample details. The translated event and story arrays follow the same order as the English arrays.
- `src/LanguageContext.jsx`: the single shared React state and the `useLanguage()` hook. `t` contains the current interface translations, `details` contains the wedding data for that language, and `locale` formats dates and numbers.
- `src/components/LanguageSelector.jsx`: the native dropdown, using `setLanguage` to change the language for all components.
- `src/index.css`: Devanagari font and spacing rules, with system-font fallbacks. Google Fonts requires an internet connection.

To test locally, run `npm install` and `npm run dev`. Select Hindi on the closed book, open the book, reveal the date, switch to Marathi, and verify the ceremony cards and countdown update without closing the book or date scroll. Select English, then refresh to check the saved preference. Test all languages on your phone. The original Latin initials monogram is intentionally kept as a decorative logo.

Checks performed: all 19 source JavaScript/JSX files parsed successfully, all 61 UI translation keys match across the three languages, and Tailwind CSS compiled. The full Vite build and live browser tests could not be completed in the sandbox (the provided node_modules is Windows-specific and local browser navigation is blocked). Dependencies are not included in the new ZIP; install them on your machine.
