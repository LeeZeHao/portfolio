import { matchesSearch } from '../utils/search.ts'

export const experienceFilters = ['All', 'Research Experience', 'Work Experience', 'Working Papers'] as const
export type ExperienceFilter = typeof experienceFilters[number]

export type ExperienceEntry = {
  id: string
  category: Exclude<ExperienceFilter, 'All'>
  year: number
  dates: string
  title: string
  organization: string
  details: string[]
}

// Entries from the CV, ordered by start date (newest first).
// Working papers retain their publication year when no month is specified.
export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'smart-visiting-student',
    category: 'Research Experience',
    year: 2026,
    dates: 'Aug 2026 – Present',
    title: 'Visiting Student',
    organization: 'Singapore-MIT Alliance for Research and Technology (SMART)',
    details: [
      'First author on the working manuscript “Open-World Job Recommendation via Labor-Market Knowledge Augmentation”, co-authored with Dr. Junyi Li, SMART.',
      'Researched the performance effects of LLM world-knowledge augmented features in recommender model backbones for next-job prediction on real online career datasets.',
      'Experiments on five recommendation backbones over three random dataset splits showed an average increase of 28.4% in Recall@1 over unaugmented backbones, with improvements to AUC and LogLoss.',
      'Ongoing ablation experiments investigate the effect and significance of LLM knowledge on various aspects of recommendation.',
    ],
  },
  {
    id: 'smart-research-engineer-intern',
    category: 'Research Experience',
    year: 2026,
    dates: 'May 2026 – Aug 2026',
    title: 'Research Engineer Intern',
    organization: 'Singapore-MIT Alliance for Research and Technology (SMART)',
    details: [
      'Created interactive data visualizations for features in a career sequence dataset, establishing a basis for model architecture selection and performance measures.',
      'Implemented an LLM world knowledge integrated recommendation model, with research and manuscript preparation continuing during the subsequent visiting student period.',
    ],
  },
  {
    id: 'nus-research-assistant',
    category: 'Research Experience',
    year: 2026,
    dates: 'Feb 2026 – Present',
    title: 'Research Assistant',
    organization: 'National University of Singapore',
    details: [
      'Research Assistant under Professor Qiao Dandan.',
      'Collected over 150,000 comments relating to online human-AI interaction on Xiaohongshu / RedNote, and analysed and sorted Moltbook data dumps to support human-AI interaction research.',
      'Developed a multi-class classification model using frozen SentenceTransformer embeddings and a trainable classifier head to classify posts into the 16 Myers-Briggs Type Indicator (MBTI) personality types.',
      'Reviewed literature to compile metrics, including disruption index and readability scores, for research into trends in scientific paper publication.',
      'Handled Ubuntu/Linux server management from June onwards, with fast resolution to user queries.',
    ],
  },
  {
    id: 'open-world-job-recommendation',
    category: 'Working Papers',
    year: 2026,
    dates: '2026',
    title: 'Open-World Job Recommendation via Labor-Market Knowledge Augmentation',
    organization: 'Lee, Z. H., and Li, J.',
    details: ['Manuscript in preparation.'],
  },
  {
    id: 'mikomiko-intern',
    category: 'Work Experience',
    year: 2025,
    dates: 'May 2025 – Aug 2025',
    title: 'AI Software Development Summer Intern',
    organization: 'MikoMiko Pte. Ltd.',
    details: [
      'Integrated an AI pose detection pipeline with the MikoMiko.art image generation front end in React.js and Next.js, displaying poses in a Unity 3D character poser so users could generate images from poses detected in uploaded images.',
      'Prototyped a subscription and in-app credit system for an AI chat bot platform using RevenueCat API services.',
    ],
  },
]

export function filterExperience(category: ExperienceFilter, query: string) {
  return experienceEntries.filter((entry) =>
    (category === 'All' || entry.category === category) &&
    matchesSearch(`${entry.title} ${entry.organization} ${entry.category} ${entry.dates} ${entry.details.join(' ')}`, query),
  )
}

export const experienceSearchItems = [{
  id: 'experience',
  title: 'Experience',
  content: 'Research experience, work experience, and working papers',
  searchText: `Experience ${experienceEntries.map((entry) =>
    `${entry.title} ${entry.organization} ${entry.category} ${entry.dates} ${entry.details.join(' ')}`,
  ).join(' ')}`,
}]
