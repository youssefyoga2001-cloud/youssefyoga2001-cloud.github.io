import { useState } from 'react'

import { SITE } from '../content'
import { CopyIcon } from './CopyIcon'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-ivory/10 bg-obsidian px-5 pb-12 pt-24 sm:px-8 sm:pt-32 md:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%]"
        style={{
          background:
            'radial-gradient(760px 420px at 50% -8%, rgba(107,15,20,0.55), rgba(11,11,11,0) 72%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          {/* Wax seal, from the moodboard's stationery. */}
          <div
            aria-hidden="true"
            className="flex h-20 w-20 items-center justify-center rounded-full bg-blood font-display text-[32px] text-ivory"
            style={{ boxShadow: '0 0 44px rgba(107,15,20,0.65)' }}
          >
            J
          </div>

          <div className="mt-9 font-display text-[10px] uppercase tracking-[0.38em] text-gold">
            III. &nbsp;Available for work
          </div>

          <h2 className="mt-6 max-w-[16ch] font-display text-[32px] leading-[1.15] tracking-[0.07em] text-ivory sm:text-[52px]">
            Let&rsquo;s build something worth remembering.
          </h2>

          <p className="mt-7 max-w-[40ch] text-[19px] font-light italic leading-relaxed text-stone sm:text-[21px]">
            Commissions, campaigns and collaborations.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex min-h-11 items-center justify-center border border-blood bg-blood/35 px-8 text-[16px] text-ivory transition-colors duration-300 hover:bg-blood sm:text-[18px]"
            >
              {SITE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 border border-ivory/15 px-7 font-display text-[11px] uppercase tracking-[0.22em] text-stone transition-colors duration-300 hover:border-gold hover:text-ivory"
            >
              {copied ? 'Copied' : 'Copy'}
              <CopyIcon />
            </button>
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex min-h-11 items-center justify-center gap-3 border border-ivory/15 px-7 font-display text-[11px] tracking-[0.22em] text-stone transition-colors duration-300 hover:border-gold hover:text-ivory"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M4.6 1.4 1.9 2.3c-.5.2-.8.7-.7 1.2.5 3 3.3 5.8 6.3 6.3.5.1 1-.2 1.2-.7l.9-2.7-2.4-1.1-1 1.2A8.2 8.2 0 0 1 4.4 4.4l1.2-1z" />
              </svg>
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-3 border-t border-ivory/10 pt-7 font-display text-[10px] uppercase tracking-[0.24em] text-stone sm:flex-row sm:items-center sm:justify-between">
          <span className="text-ivory">{SITE.brand}</span>
          <span>{SITE.role}</span>
          <span>
            &copy; {new Date().getFullYear()} {SITE.name}
          </span>
        </div>
      </div>
    </footer>
  )
}
