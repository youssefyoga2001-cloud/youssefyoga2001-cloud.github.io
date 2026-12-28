import { CATEGORIES, TOTAL_PROJECTS } from '../content'
import { CategoryCard } from './CategoryCard'

export function Work() {
  return (
    <section
      id="projects"
      className="relative z-1 scroll-mt-24 bg-black px-5 py-24 sm:px-8 sm:py-32 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-baseline justify-between gap-6 border-b border-white/15 pb-6 sm:mb-16">
          <h2
            className="text-[32px] tracking-tight text-white sm:text-[44px]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Projects
          </h2>
          <span className="shrink-0 text-[14px] tabular-nums text-white/50 sm:text-[16px]">
            {CATEGORIES.length} categories &middot; {TOTAL_PROJECTS} films
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {CATEGORIES.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
