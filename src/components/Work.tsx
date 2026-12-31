import { CATEGORIES, TOTAL_PROJECTS } from '../content'
import { CategoryCard } from './CategoryCard'

export function Work() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-ivory/10 bg-obsidian px-5 py-24 sm:px-8 sm:py-32 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8 sm:mb-20">
          <div>
            <div className="mb-5 font-display text-[10px] uppercase tracking-[0.38em] text-gold">
              I. &nbsp;The Work
            </div>
            <h2 className="font-display text-[32px] tracking-[0.09em] text-ivory sm:text-[48px]">
              Selected Worlds
            </h2>
          </div>
          <p className="max-w-[38ch] text-[17px] font-light leading-relaxed text-stone sm:text-[19px]">
            {CATEGORIES.length} bodies of work. {TOTAL_PROJECTS} films. Commercial
            commissions and self-initiated pieces, kept apart.
          </p>
        </div>

        {/*
          CSS columns rather than a grid: covers keep their own aspect ratio now, so a
          grid would stretch every row to its tallest card and leave gaps under the rest.
        */}
        <div className="columns-1 gap-x-8 md:columns-2">
          {CATEGORIES.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
