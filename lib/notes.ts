export type NoteSlug = '2026-recap' | '2027-plan'

export type Note = {
  slug: NoteSlug
  title: string
  date: string
  description: string
  summary: string
}

export const NOTES: Note[] = [
  {
    slug: '2026-recap',
    title: '2026 year-end recap',
    date: '2026-12-14',
    description:
      'Year-end note for the $100K paper experiment. The December 31 scorecard is blank until the ledger is filled in. Not financial advice.',
    summary: 'The public archive, plus a scorecard left blank for the December 31 ledger.',
  },
  {
    slug: '2027-plan',
    title: '2027 plan',
    date: '2026-12-14',
    description:
      'A 2027 process plan for the paper experiment. No return target. This is my journey, not advice.',
    summary: 'How I want the next year of this paper experiment to run. Process only.',
  },
]

export function notePath(slug: NoteSlug): `/notes/${NoteSlug}` {
  return `/notes/${slug}`
}
