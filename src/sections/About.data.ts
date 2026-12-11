export const education = {
  institution: 'National University of Singapore',
  dates: 'Aug 2023 – Expected Jun 2027',
  degree: 'Bachelor of Computing in Computer Science (Ongoing)',
  details: [
    'Current GPA: 4.89 / 5.0',
    'Bachelor of Computing in Computer Science (with Honours) + Second Major in Data Analytics',
    'ASEAN Undergraduate Scholarship Recipient',
    "Dean's List in AY23/24 Semester 2 and AY25/26 Semester 1",
  ],
}

export const researchInterests = [
  'Lightweight AI applications',
  'Real-time LLM interaction',
  'Interactive media',
]

// About content shared by the section and site search.
export const aboutSections = [
  {
    id: 'about',
    title: 'About',
    content: 'Lee Ze Hao',
    subtitles: [
      'Undergraduate student at National University of Singapore (NUS)',
      'Bachelor of Computing in Computer Science (with Honours) + Second Major in Data Analytics',
    ],
  },
]

export const contactLinks = [
  { icon: 'email', label: 'zehaolee@u.nus.edu', href: 'mailto:zehaolee@u.nus.edu' },
  { icon: 'github', label: 'GitHub', href: 'https://github.com/LeeZeHao' },
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/zehaolee/' },
  { icon: 'pdf', label: 'Resume PDF Download', href: 'https://drive.google.com/file/d/1dFY3pGfnm72DtuhLk5ngBujKaKsQUNIr/view?usp=sharing' },
] as const

export const aboutSearchItems = [
  ...aboutSections.map((section) => ({
    ...section,
    searchText: `${section.title} ${section.content} ${section.subtitles.join(' ')}`,
  })),
  {
    id: 'education', title: 'Education', content: education.institution,
    searchText: `Education ${education.institution} ${education.dates} ${education.degree} ${education.details.join(' ')}`,
  },
  {
    id: 'research-interests', title: 'Research Interests', content: researchInterests.join(', '),
    searchText: `Research Interests ${researchInterests.join(' ')}`,
  },
]
