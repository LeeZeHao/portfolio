import { filterTimeline } from '../utils/filterTimeline.ts'
import type { TimelineEntry } from '../utils/filterTimeline.ts'

export const projectFilters = ['All', 'Academic', 'Personal'] as const
export type ProjectFilter = typeof projectFilters[number]
type ProjectEntry = TimelineEntry & { categories: Exclude<ProjectFilter, 'All'>[] }

// CV projects ordered by start date, newest first.
export const projectEntries: ProjectEntry[] = [
  {
    id: 'prefix-memory',
    categories: ['Academic'],
    year: 2026,
    dates: 'Aug 2026 – Expected May 2027',
    title: 'Prefix-Based Memory Module for AI Systems (Final Year Project)',
    subtitle: 'Researcher · National University of Singapore',
    details: [
      'Researching parametric memory modules for LLM systems that store information while avoiding the length and performance restrictions of in-context prompting, motivated by lightweight and interpretable persistent memory.',
      'Reviewed publications on retrieval augmented generation and other parametric memory methods, identifying potential gaps and improvements for a new system.',
      'Benchmarked implementations based on LoRA test-time-training and VeRA conditioning vector storage using answer accuracy, cross-entropy loss, and perplexity.',
    ],
  },
  {
    id: 'zero-clearance',
    categories: ['Academic', 'Personal'],
    year: 2025,
    dates: 'Dec 2025 – Present',
    title: 'Zero Clearance Game Development Project',
    subtitle: 'Lead Developer · National University of Singapore',
    details: [
      'Team lead on an ongoing Unreal Engine 5 third-person-shooter project, with a short demo released on itch.io reaching over 4,000 total downloads.',
      'Maintained version control of binary game assets through Git LFS and GitHub.',
      'Created 3D models, animations, 2D artwork, and custom post-process shaders to give the game unique aesthetics.',
    ],
  },
  {
    id: 'unity-llm-frontend',
    categories: ['Personal'],
    year: 2025,
    dates: 'Jan 2025 – Mar 2025',
    title: 'Unity LLM Graphic Frontend Project',
    subtitle: 'Developer',
    details: [
      'Created a Unity project that augments a locally hosted LLM through the KoboldAI REST API, providing an intuitive and responsive graphical interface for local AI interaction.',
      'Implemented basic long-term memory maintenance through LLM-generated dialog summaries.',
      'Used a local zero-shot similarity model to detect up to six customizable emotions in bot responses for dynamic graphics.',
      'Enabled users to customize chat bot graphics by loading their own images.',
      'Included speech-to-text through a whisper.cpp plugin.',
    ],
  },
  {
    id: 'orbital',
    categories: ['Academic'],
    year: 2024,
    dates: 'May 2024 – Aug 2024',
    title: 'Independent Software Development Project (Orbital)',
    subtitle: 'Developer · National University of Singapore',
    details: [
      'Created a React Native front end compatible with Web and Android, integrated with Python drone-control software written by a teammate to provide an intuitive interface for long-range drone control over the Internet.',
      'Wrote over 100 pages of development documentation, hosted on GitHub Pages for searchability and convenience.',
      'Obtained “Apollo 11” (second highest) level of achievement after the final evaluation.',
    ],
  },
  {
    id: 'unreal-engine-games',
    categories: ['Personal'],
    year: 2019,
    dates: 'Jul 2019 – Present',
    title: 'Unreal Engine Game Development Projects',
    subtitle: 'Developer',
    details: ['Built and published multiple 3D minigames with Unreal Engine 4 on itch.io, receiving over 600 downloads.'],
  },
]

export function filterProjects(category: ProjectFilter, query: string) {
  return filterTimeline(projectEntries, category, query)
}

export const projectSearchItems = [{
  id: 'projects',
  title: 'Projects',
  content: 'Academic and personal projects',
  searchText: `Projects ${projectEntries.map((entry) =>
    `${entry.title} ${entry.subtitle} ${entry.categories.join(' ')} ${entry.dates} ${entry.details.join(' ')}`,
  ).join(' ')}`,
}]
