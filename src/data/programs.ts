// Fuente única de los programas: tarjetas, selector del formulario y validación.
export const PROGRAMS = [
  {
    slug: 'full-stack-developer',
    label: 'Full Stack Developer',
    officialName: 'Full Stack Development + Applied AI Tools',
  },
  {
    slug: 'data-science',
    label: 'Data Science',
    officialName: 'Data Science + Applied AI Tools',
  },
  {
    slug: 'business-data-analytics',
    label: 'Business Data Analytics / Business Intelligence',
    officialName: 'Business Data Analytics + Applied AI Tools',
  },
] as const

export type ProgramSlug = (typeof PROGRAMS)[number]['slug']

export const PROGRAM_SLUGS = PROGRAMS.map((program) => program.slug) as [
  ProgramSlug,
  ...ProgramSlug[],
]

export function findProgramSlug(value: string | null): ProgramSlug | null {
  return PROGRAM_SLUGS.find((slug) => slug === value) ?? null
}
