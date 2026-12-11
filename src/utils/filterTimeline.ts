import { matchesSearch } from './search.ts'

export type TimelineEntry = {
  id: string
  categories: readonly string[]
  year: number
  dates: string
  title: string
  subtitle: string
  details: readonly string[]
}

export function filterTimeline<T extends TimelineEntry>(entries: readonly T[], category: string, query: string) {
  return entries.filter((entry) =>
    (category === 'All' || entry.categories.includes(category)) &&
    matchesSearch(`${entry.title} ${entry.subtitle} ${entry.categories.join(' ')} ${entry.dates} ${entry.details.join(' ')}`, query),
  )
}
