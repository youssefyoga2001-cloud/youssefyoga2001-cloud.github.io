import { CATEGORIES, SERVICES, SITE, TOTAL_PROJECTS, asset } from '../content'

const FIGURES = [
  { value: String(TOTAL_PROJECTS), label: 'Films delivered' },
  { value: String(CATEGORIES.length), label: 'Bodies of work' },
  { value: '4', label: 'Clients' },
]

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-ivory/10 bg-obsidian px-5 py-24 sm:px-8 sm:py-32 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 font-display text-[10px] uppercase tracking-[0.38em] text-gold">
          II. &nbsp;The Artist
        </div>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            {/* Square as supplied — shown whole rather than cropped to a portrait box. */}
            <img
              src={asset('brand/portrait.webp')}
              alt={`${SITE.name}, ${SITE.role}`}
              width={1400}
              height={1400}
              loading="lazy"
              decoding="async"
              className="w-full border border-ivory/10 object-contain"
            />
            <p className="mt-5 font-display text-[10px] uppercase tracking-[0.26em] text-stone">
              {SITE.name}
            </p>
          </div>

          <div className="md:col-span-7">
            <h2 className="font-display text-[30px] leading-[1.18] tracking-[0.07em] text-ivory sm:text-[44px]">
              Modern tools,
              <br />
              timeless soul.
            </h2>

            <p className="mt-9 max-w-[52ch] text-[19px] font-light leading-relaxed text-ash sm:text-[22px]">
              I&rsquo;m {SITE.name}, the artist behind {SITE.brand}. I make films that
              could not have been shot, working with generative models the way a director
              works with a crew: casting characters, setting the light, running takes
              until the frame says what it should.
            </p>

            <p className="mt-6 max-w-[52ch] text-[17px] font-light leading-relaxed text-stone sm:text-[19px]">
              The models get you an image. The work is everything after: holding a
              character&rsquo;s face steady across a cut, grading a sequence into one world,
              finishing with sound so it plays as a film rather than a demo. First concept
              to final master, one pair of hands.
            </p>

            <p className="mt-8 font-display text-[16px] tracking-[0.06em] text-gold sm:text-[18px]">
              The models are new. The instincts are not.
            </p>

            <div className="mt-12 flex flex-wrap gap-x-14 gap-y-8 border-t border-ivory/10 pt-9">
              {FIGURES.map((figure) => (
                <div key={figure.label}>
                  <div className="font-display text-[36px] leading-none text-gold">
                    {figure.value}
                  </div>
                  <div className="mt-3 font-display text-[10px] uppercase tracking-[0.26em] text-stone">
                    {figure.label}
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-14 font-display text-[10px] uppercase tracking-[0.3em] text-stone">
              What I do
            </h3>
            <ul className="mt-5 flex flex-col">
              {SERVICES.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-4 border-t border-ivory/10 py-4 text-[18px] font-light text-ash sm:text-[20px]"
                >
                  <span aria-hidden="true" className="h-px w-5 shrink-0 bg-blood" />
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
