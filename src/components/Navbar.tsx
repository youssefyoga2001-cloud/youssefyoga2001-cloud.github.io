import { useEffect, useState } from 'react'

import { NAV_LINKS, SITE } from '../content'

export function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-8 h-28 bg-gradient-to-b from-obsidian via-obsidian/70 to-transparent"
      />

      <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-5 sm:px-8 md:px-10">
        <a
          href="#top"
          className="font-display text-[17px] tracking-[0.42em] text-ivory transition-colors duration-300 hover:text-gold sm:text-[19px]"
          aria-label={`${SITE.brand}, home`}
        >
          {SITE.logo}
        </a>

        <nav
          className="hidden items-center gap-10 font-display text-[11px] uppercase tracking-[0.24em] md:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-stone transition-colors duration-300 hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${SITE.email}`}
          className="hidden min-h-11 items-center border border-gold/30 px-6 font-display text-[10px] uppercase tracking-[0.24em] text-gold transition-colors duration-300 hover:border-blood hover:bg-blood hover:text-ivory md:inline-flex"
        >
          Commission
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 flex-col items-end justify-center gap-[6px] md:hidden"
        >
          <span
            className={`h-px bg-gold transition-all duration-300 ${
              open ? 'w-6 translate-y-[3.5px] rotate-45' : 'w-6'
            }`}
          />
          <span
            className={`h-px bg-gold transition-all duration-300 ${
              open ? 'w-6 -translate-y-[3.5px] -rotate-45' : 'w-4'
            }`}
          />
        </button>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-9 flex flex-col justify-center gap-9 bg-obsidian/95 px-8 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="font-display text-[26px] uppercase tracking-[0.18em] text-ivory"
          >
            {link.label}
          </a>
        ))}
        <a
          href={`mailto:${SITE.email}`}
          onClick={() => setOpen(false)}
          className="font-display text-[26px] uppercase tracking-[0.18em] text-gold"
        >
          Commission
        </a>
      </div>
    </>
  )
}
