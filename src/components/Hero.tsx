import { useEffect, useRef, useState } from 'react'

import { KEYWORDS, SITE, asset } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * The identity film is the hero.
 *
 * It is shown whole — `object-contain` inside a box locked to the film's own 4:3 — rather
 * than cropped to fill a widescreen band. Cropping it would cut the throne wide and the
 * final logo reveal, which are the two frames the whole piece is built around.
 */
export function Hero() {
  const reducedMotion = usePrefersReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  // Autoplay is a request, not a guarantee: a browser may refuse it even muted. Driving
  // `playing` from the element's own play/pause events keeps the overlay honest either way.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)
    return () => {
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
    }
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) void video.play().catch(() => {})
    else video.pause()
  }

  const toggleSound = () => {
    const video = videoRef.current
    if (!video) return
    const next = !video.muted
    video.muted = next
    setMuted(next)
  }

  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-20 sm:px-8 md:px-10"
    >
      {/* Red light rising from below the fold — the moodboard's one source of colour. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] opacity-60"
        style={{
          background:
            'radial-gradient(900px 520px at 50% 108%, rgba(107,15,20,0.85), rgba(11,11,11,0) 70%)',
          animation: 'emberDrift 14s ease-in-out infinite',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 select-none font-display leading-[0.8] text-ivory/[0.035]"
        style={{ fontSize: 'min(620px, 54vw)' }}
      >
        J
      </div>

      <div className="relative flex w-full max-w-[920px] flex-col items-center">
        {/* Film box is locked to the source's 4:3 so nothing is ever cut off. */}
        <div className="group relative w-full max-w-[min(100%,calc(40dvh*4/3))] border border-gold/20 bg-pitch">
          <video
            ref={videoRef}
            src={asset('brand/intro.mp4')}
            poster={asset('brand/intro-poster.jpg')}
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${SITE.brand} identity film`}
            className="aspect-[4/3] w-full object-contain"
          />

          {!playing && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play identity film"
              className="absolute inset-0 flex cursor-pointer items-center justify-center bg-obsidian/40 transition-colors duration-300 hover:bg-obsidian/20"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-obsidian/60 text-gold">
                <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
                  <path d="M0 0l14 8-14 8z" />
                </svg>
              </span>
            </button>
          )}

          {playing && (
            <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 transition-opacity duration-300 focus-within:opacity-100 group-hover:opacity-100">
              <button
                type="button"
                onClick={toggleSound}
                aria-label={muted ? 'Unmute identity film' : 'Mute identity film'}
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-gold/40 bg-obsidian/75 text-gold transition-colors duration-200 hover:border-gold hover:text-ivory"
              >
                {muted ? (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M7 2 3.5 5H1v6h2.5L7 14z" />
                    <path d="M10.5 6l4 4M14.5 6l-4 4" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M7 2 3.5 5H1v6h2.5L7 14z" />
                    <path d="M10 5.5a3.5 3.5 0 0 1 0 5M12.3 3.4a6.5 6.5 0 0 1 0 9.2" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Pause identity film"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-gold/40 bg-obsidian/75 text-gold transition-colors duration-200 hover:border-gold hover:text-ivory"
              >
                <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                  <path d="M0 0h4v14H0zM8 0h4v14H8z" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <h1
          className="brand-type mt-9 text-center font-normal text-ivory"
          style={{ fontSize: 'clamp(40px, 7vw, 78px)', lineHeight: 1 }}
        >
          {SITE.brand}
        </h1>

        <div className="mt-7 flex w-full items-center justify-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-gold sm:w-20" />
          <span className="font-display text-[10px] uppercase tracking-[0.4em] text-gold sm:text-[11px]">
            {SITE.role}
          </span>
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-gold sm:w-20" />
        </div>

        <p className="mt-6 max-w-[34ch] text-center text-[19px] font-light italic leading-relaxed text-ash sm:text-[23px]">
          Dark, elegant, cinematic. Worlds built frame by frame — directed like film, not
          generated like noise.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="inline-flex min-h-11 items-center justify-center border border-blood bg-blood/30 px-9 font-display text-[11px] uppercase tracking-[0.26em] text-ivory transition-colors duration-300 hover:bg-blood"
          >
            Enter the work
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center justify-center border border-ivory/15 px-9 font-display text-[11px] uppercase tracking-[0.26em] text-stone transition-colors duration-300 hover:border-gold hover:text-ivory"
          >
            Start a project
          </a>
        </div>
      </div>

      {/* Brand keywords, set as a band across the foot of the hero. */}
      <ul className="relative mt-14 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 sm:gap-x-11">
        {KEYWORDS.map((word, index) => (
          <li key={word} className="flex items-center gap-7 sm:gap-11">
            <span className="font-display text-[10px] uppercase tracking-[0.34em] text-stone sm:text-[11px]">
              {word}
            </span>
            {index < KEYWORDS.length - 1 && (
              <span aria-hidden="true" className="text-[10px] text-flare">
                &#10022;
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
