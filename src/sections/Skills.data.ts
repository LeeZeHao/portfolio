// Technical Skills and Additional Skills from the CV.
export const skillSubsections = [
  {
    id: 'technical-skills',
    title: 'Technical Skills',
    groups: [
      {
        title: 'Programming Languages',
        items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS', 'Java', 'C#'],
      },
      {
        title: 'Frameworks',
        items: ['React.js', 'Next.js', 'React Native', 'Android Studio', 'Godot Engine', 'Unity', 'Unreal Engine'],
      },
      {
        title: 'Libraries',
        items: ['PyTorch', 'NumPy', 'Pandas', 'Hugging Face Transformers'],
      },
      {
        title: 'Other',
        items: ['Google Firebase', 'MySQL', 'Linux', 'AI-assisted development tools (Codex, Claude)'],
      },
    ],
  },
  {
    id: 'additional-skills',
    title: 'Additional Skills',
    groups: [
      {
        title: 'Languages',
        items: [
          'English (Native) with CEFR C1 certification',
          'Chinese (Native)',
          'Malay (Upper Intermediate)',
          'Japanese (Beginner)',
        ],
      },
      {
        title: 'Creative Skills',
        items: [
          'Blender 3D Modelling / Animation (Intermediate, hobbyist)',
          '2D Digital Illustration (Intermediate)',
        ],
      },
    ],
  },
]

const subsectionSearchItems = skillSubsections.map((subsection) => ({
  id: subsection.id,
  title: subsection.title,
  content: subsection.groups.map((group) => group.title).join(', '),
  searchText: `${subsection.title} ${subsection.groups.map((group) => `${group.title} ${group.items.join(' ')}`).join(' ')}`,
}))

export const skillsSearchItems = [
  {
    id: 'skills',
    title: 'Skills',
    content: 'Technical Skills and Additional Skills',
    searchText: `Skills ${subsectionSearchItems.map((item) => item.searchText).join(' ')}`,
  },
  ...subsectionSearchItems,
]
