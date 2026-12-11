import { filterTimeline } from '../utils/filterTimeline.ts'
import type { TimelineEntry } from '../utils/filterTimeline.ts'

export const otherFilters = ['All', 'Leadership Experience', 'Volunteer Experience'] as const
export type OtherFilter = typeof otherFilters[number]
type OtherEntry = TimelineEntry & { categories: Exclude<OtherFilter, 'All'>[] }

// Leadership and volunteer entries from the CV.
export const otherEntries: OtherEntry[] = [
  {
    id: 'nus-comics-animation-society',
    categories: ['Leadership Experience'],
    year: 2025,
    dates: 'Jul 2025 – Jun 2026',
    title: 'Productions Head',
    subtitle: 'NUS Comics and Animation Society · National University of Singapore, Singapore',
    details: [
      'Planned and carried out major events, including the club’s participation in Student Life Fair 2025 and Club Welcome Tea 2025, promoting club activities to visitors.',
      'Helped organize open art workshops at EOY 2025 and Otaket 2026 to promote the club and art activities to the public.',
      'Organized weekly club activities during the academic year, including promotion and tutorials of artistic and interactive activities for members.',
    ],
  },
  {
    id: 'teachsg-mentor',
    categories: ['Volunteer Experience'],
    year: 2025,
    dates: 'Feb 2025 – Sep 2026',
    title: 'Mentor',
    subtitle: 'TeachSG Program · Singapore',
    details: [
      'Mentored lower secondary school students at Clementi Town Secondary School each week through interactive group activities and academic coaching.',
    ],
  },
]

export function filterOther(category: OtherFilter, query: string) {
  return filterTimeline(otherEntries, category, query)
}

export const otherSearchItems = [{
  id: 'other',
  title: 'Other',
  content: 'Leadership Experience and Volunteer Experience',
  searchText: `Other ${otherEntries.map((entry) =>
    `${entry.title} ${entry.subtitle} ${entry.categories.join(' ')} ${entry.dates} ${entry.details.join(' ')}`,
  ).join(' ')}`,
}]
