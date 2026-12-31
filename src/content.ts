export const SITE = {
  /** The brand. `name` is the person behind it, used where the writing is personal. */
  brand: 'JOEYES',
  name: 'Youssef Mohamed',
  logo: 'JOEYES',
  email: 'youssefyoga2001@gmail.com',
  phone: '+201068411731',
  phoneDisplay: '+20 106 841 1731',
  role: 'AI Visual Artist',
}

/** The brand's five words, set as a band under the hero. */
export const KEYWORDS = ['Authority', 'Instinct', 'Creation', 'Rebellion', 'Mastery']

export const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

/**
 * Resolves a public-folder path against Vite's configured base, so the site works both
 * at a domain root and under a project sub-path (e.g. /portfolio/) without code changes.
 */
export const asset = (path: string) => import.meta.env.BASE_URL + path

/** Poster JPEG sitting next to each clip, e.g. videos/Kowens.mp4 -> videos/Kowens.jpg */
export const posterFor = (project: Project) => asset(project.src.replace(/\.mp4$/, '.jpg'))

export type Project = {
  id: string
  title: string
  year: string
  src: string
  /**
   * Shown under the tile title. Only the self-initiated pieces carry one; client clips
   * take their heading from the category they sit in.
   */
  category?: string
  /**
   * Portrait clips get a 9:16 tile. Without this they would be cropped to a letterbox
   * by the shared `object-cover`, throwing away most of the frame.
   */
  orientation?: 'portrait' | 'landscape'
  /**
   * Which point in the clip (0-1) the committed poster JPEG was taken from. Not read at
   * runtime — kept so posters can be regenerated from the same frame. See README.
   */
  posterAt?: number
}

export type Category = {
  slug: string
  title: string
  blurb: string
  projects: Project[]
}

export const CATEGORIES: Category[] = [
  {
    slug: 'else',
    title: 'Else Marketing Agency',
    blurb: 'Six AI films — five shot vertical, one widescreen.',
    projects: [
      {
        id: 'else-ai-film',
        title: 'Else AI Film',
        year: '2026',
        src: 'videos/Else-AI-Film.mp4',
        orientation: 'portrait',
      },
      {
        id: 'else-bride',
        title: 'Bride',
        year: '2026',
        src: 'videos/Else-Bride.mp4',
        orientation: 'portrait',
      },
      {
        id: 'else-vigilante',
        title: 'Vigilante',
        year: '2026',
        src: 'videos/Else-Vigilante.mp4',
        orientation: 'portrait',
      },
      {
        id: 'else-mummy',
        title: 'Mummy',
        year: '2026',
        src: 'videos/Else-Mummy.mp4',
        orientation: 'portrait',
      },
      {
        id: 'else-tailor',
        title: 'Tailor',
        year: '2026',
        src: 'videos/Else-Tailor.mp4',
      },
      {
        id: 'else-brief',
        title: 'Else Brief',
        year: '2026',
        src: 'videos/Else-Brief.mp4',
        orientation: 'portrait',
      },
    ],
  },
  {
    slug: 'jyc',
    title: 'Jeddah Yacht Club',
    blurb: 'Seven short spots, widescreen except one vertical cut.',
    projects: [
      {
        id: 'jyc-first-video',
        title: 'First Video',
        year: '2026',
        src: 'videos/JYC-First-Video.mp4',
      },
      {
        id: 'jyc-gorilla',
        title: 'Gorilla',
        year: '2026',
        src: 'videos/JYC-Gorilla.mp4',
      },
      {
        id: 'jyc-whale',
        title: 'Whale',
        year: '2026',
        src: 'videos/JYC-Whale.mp4',
      },
      {
        id: 'jyc-nawras',
        title: 'Nawras',
        year: '2026',
        src: 'videos/JYC-Nawras.mp4',
      },
      {
        id: 'jyc-art-dose',
        title: 'Art Dose',
        year: '2026',
        src: 'videos/JYC-Art-Dose.mp4',
      },
      {
        id: 'jyc-dinner-jazz',
        title: 'Dinner Jazz',
        year: '2026',
        src: 'videos/JYC-Dinner-Jazz.mp4',
      },
      {
        id: 'jyc-new-year',
        title: 'New Year',
        year: '2026',
        src: 'videos/JYC-New-Year.mp4',
        orientation: 'portrait',
      },
    ],
  },
  {
    slug: 'b2b-businesses',
    title: 'B2B Businesses',
    blurb: 'Two long-form explainers, around two and a half minutes each.',
    projects: [
      {
        id: 'b2b-5s-workplace-organization',
        title: '5S Workplace Organization',
        year: '2026',
        src: 'videos/B2B-5S-Workplace-Organization.mp4',
      },
      {
        id: 'b2b-ccr-process',
        title: 'CCR Process',
        year: '2026',
        src: 'videos/B2B-CCR-Process.mp4',
      },
    ],
  },
  {
    slug: 'rabbit',
    title: 'Rabbit',
    blurb: 'Two vertical product spots.',
    projects: [
      {
        id: 'rabbit-scooter',
        title: 'Scooter',
        year: '2026',
        src: 'videos/Rabbit-Scooter.mp4',
        orientation: 'portrait',
      },
      {
        id: 'rabbit-tesla',
        title: 'Tesla',
        year: '2026',
        src: 'videos/Rabbit-Tesla.mp4',
        orientation: 'portrait',
      },
    ],
  },
  {
    slug: 'qadsiah-club',
    title: 'Al Qadsiah Club',
    blurb: 'A vertical AI spot for the club’s social channels.',
    projects: [
      {
        id: 'qadsiah-club',
        title: 'Al Qadsiah Club',
        year: '2026',
        src: 'videos/Qadsiah-Club.mp4',
        orientation: 'portrait',
      },
    ],
  },
  {
    slug: 'fb-awards',
    title: 'F&B Awards',
    blurb: 'A vertical title piece for the F&B Awards.',
    projects: [
      {
        id: 'fb-awards',
        title: 'F&B Awards',
        year: '2026',
        src: 'videos/FB-Awards.mp4',
        orientation: 'portrait',
      },
    ],
  },
  {
    slug: 'whipped-shower-foam',
    title: 'Whipped Shower Foam',
    blurb: 'A short vertical product spot.',
    projects: [
      {
        id: 'whipped-shower-foam',
        title: 'Whipped Shower Foam',
        year: '2026',
        src: 'videos/Whipped-Shower-Foam.mp4',
        orientation: 'portrait',
      },
    ],
  },
  {
    slug: 'self-projects',
    title: 'Self Projects',
    blurb: 'Work made for its own sake — commercials, films and fashion, self-directed.',
    projects: [
      {
        id: 'sprite',
        title: 'Sprite',
        category: 'AI Commercial',
        year: '2026',
        src: 'videos/Sprite.mp4',
        posterAt: 0.55,
      },
      {
        id: 'o3-sigma',
        title: 'O3 Sigma',
        category: 'Generative Film',
        year: '2026',
        src: 'videos/O3-Sigma.mp4',
        posterAt: 0.6,
      },
      {
        id: 'kowens',
        title: 'Kowens',
        category: 'AI Commercial',
        year: '2026',
        src: 'videos/Kowens.mp4',
        posterAt: 0.6,
      },
      {
        id: 'zeina-story',
        title: 'Zeina Story',
        category: 'AI Narrative',
        year: '2026',
        src: 'videos/Zeina-Story.mp4',
      },
      {
        id: 'bullshead',
        title: 'Bullshead',
        category: 'Product Film',
        year: '2026',
        src: 'videos/Bullshead.mp4',
      },
      {
        id: 'barraq',
        title: 'Barraq',
        category: 'Brand Campaign',
        year: '2026',
        src: 'videos/Barraq.mp4',
      },
      {
        id: 'pharaohs-wear',
        title: 'Pharaohs Wear',
        category: 'AI Fashion Film',
        year: '2026',
        src: 'videos/Pharaohs-Wear.mp4',
      },
    ],
  },
]

export const findCategory = (slug: string) =>
  CATEGORIES.find((category) => category.slug === slug) ?? null

export const TOTAL_PROJECTS = CATEGORIES.reduce(
  (total, category) => total + category.projects.length,
  0,
)

export const SERVICES = [
  'Generative Video',
  'Concept & Art Direction',
  'AI Character Design',
  'Style & Model Training',
  'Compositing & Cleanup',
  'Sound Design',
]

/**
 * True pixel dimensions of every clip, probed from the files themselves.
 *
 * Tiles size their box from these so each poster is shown whole. A fixed 16:9 box
 * cropped the 9:16 films down to a letterbox, and the landscape clips are not all
 * exactly 16:9 either — Else-Tailor is 1920x1072. Regenerate with
 * `bash scripts/dimensions.sh` after adding a clip.
 */
export const DIMENSIONS: Record<string, readonly [number, number]> = {
  'videos/B2B-5S-Workplace-Organization.mp4': [1920, 1080],
  'videos/B2B-CCR-Process.mp4': [1920, 1080],
  'videos/Barraq.mp4': [1920, 1080],
  'videos/Bullshead.mp4': [1920, 1080],
  'videos/Else-AI-Film.mp4': [1080, 1920],
  'videos/Else-Bride.mp4': [1080, 1920],
  'videos/Else-Brief.mp4': [1080, 1920],
  'videos/Else-Mummy.mp4': [1080, 1920],
  'videos/Else-Tailor.mp4': [1920, 1072],
  'videos/Else-Vigilante.mp4': [1080, 1920],
  'videos/FB-Awards.mp4': [720, 1280],
  'videos/JYC-Art-Dose.mp4': [1280, 720],
  'videos/JYC-Dinner-Jazz.mp4': [1280, 720],
  'videos/JYC-First-Video.mp4': [1920, 1080],
  'videos/JYC-Gorilla.mp4': [1280, 720],
  'videos/JYC-Nawras.mp4': [1280, 720],
  'videos/JYC-New-Year.mp4': [1080, 1920],
  'videos/JYC-Whale.mp4': [1920, 1080],
  'videos/Kowens.mp4': [1920, 1080],
  'videos/O3-Sigma.mp4': [1920, 1080],
  'videos/Pharaohs-Wear.mp4': [1920, 1080],
  'videos/Qadsiah-Club.mp4': [1080, 1920],
  'videos/Rabbit-Scooter.mp4': [720, 1280],
  'videos/Rabbit-Tesla.mp4': [1080, 1920],
  'videos/Sprite.mp4': [1920, 1080],
  'videos/Whipped-Shower-Foam.mp4': [720, 1280],
  'videos/Zeina-Story.mp4': [1920, 1080],
}

/** Falls back to 16:9 for a clip missing from the map, rather than collapsing the tile. */
export const dimsFor = (project: Project): readonly [number, number] =>
  DIMENSIONS[project.src] ?? [1920, 1080]

/** `width / height`, for the tile's `aspect-ratio`. */
export const ratioFor = (project: Project) => {
  const [width, height] = dimsFor(project)
  return width / height
}
