import {
  ProjectItem,
  StatItem,
  ServiceBentoItem,
  ResumeRowItem,
  ToolCardItem,
  TestimonialItem,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Keneni Kidane',
  initials: 'KK',
  specialization: '3D Creative Developer & UI/UX Designer',
  location: 'Addis Ababa, Ethiopia',
  school: 'Haramaya University',
  heroIntro:
    'Computer Science student at Haramaya University in Addis Ababa, Ethiopia — building responsive web applications, interactive 3D interfaces, and refined UI/UX systems.',
  aboutParagraphs: [
    'Keneni Kidane is a Computer Science student at Haramaya University based in Addis Ababa, Ethiopia, focused on blending modern frontend engineering with clean, human-centered visual craft.',
    'This biography is a structured placeholder draft — Keneni can easily customize these paragraphs later with his personal story, creative process, and confirmed milestones.',
  ],
  email: 'Kidanekeneni@gmail.com',
  githubHandle: 'kidanekeneni-code',
  githubUrl: 'https://github.com/kidanekeneni-code',
  linkedinPlaceholder: 'Add your LinkedIn link here',
  phonePlaceholder: 'Add your phone number here (Placeholder)',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'forgeplate',
    title: 'ForgePlate',
    subtitle: '3D Hardware Design Studio',
    description:
      'Interactive 3D hardware layout and configuration studio crafted with responsive controls and modern web architecture.',
    longDescription:
      'ForgePlate is an interactive 3D Hardware Design Studio built for exploring custom hardware layouts right in the browser. It combines tactile visual controls, crisp layout geometry, and clean state management.',
    pills: ['3D Studio', 'Web App'],
    pillTone: 'dark',
    techStack: ['React', 'JavaScript', 'Tailwind', 'HTML', 'CSS', 'Git'],
    status: 'Live',
    liveUrl: 'https://forgeplate-psi.vercel.app',
    artworkVariant: 'forgeplate',
  },
  {
    id: 'oromo-lyrics',
    title: 'Oromo Lyrics',
    subtitle: 'Afaan Oromoo Lyrics & Music app',
    description:
      'Clean Afaan Oromoo music and lyrics experience focused on legible reading layouts and intuitive song discovery.',
    longDescription:
      'Oromo Lyrics is a dedicated lyrics and music companion designed for Afaan Oromoo listeners, pairing clear typographic hierarchy with smooth search and playlist browsing. Placeholder project details ready to expand.',
    pills: ['Music App', 'UI/UX'],
    pillTone: 'light',
    techStack: ['React', 'JavaScript', 'Tailwind', 'CSS', 'Figma'],
    status: 'In Development',
    plannedLiveUrl: 'https://oromo-lyrics-7c5b2.web.app',
    plannedUrlNote:
      'Planned live URL: https://oromo-lyrics-7c5b2.web.app (not live yet - to be verified/redeployed by Keneni)',
    artworkVariant: 'oromo-lyrics',
  },
  {
    id: 'focus',
    title: 'Focus',
    subtitle: 'Academic Productivity app',
    description:
      'Distraction-free academic workspace helping students organize courses, study timers, and weekly goals.',
    longDescription:
      'Focus is an academic productivity application structured around calm, low-friction student workflows — combining study timers, course schedules, and progress tracking. Placeholder details to confirm.',
    pills: ['Productivity', 'Frontend'],
    pillTone: 'light',
    techStack: ['React', 'JavaScript', 'HTML', 'CSS', 'Git'],
    status: 'In Development',
    artworkVariant: 'focus',
  },
  {
    id: 'biftu-music-centre',
    title: 'Biftu Music Centre',
    subtitle: 'Biftu Music Centre website',
    description:
      'Contemporary web presence for Biftu Music Centre showcasing programs, schedules, and welcoming visual identity.',
    longDescription:
      'A responsive promotional and informational website for Biftu Music Centre designed around clear course navigation, clean dark/editorial visual rhythm, and accessible contact pathways. Placeholder details to confirm.',
    pills: ['Website', 'Design'],
    pillTone: 'dark',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Tailwind', 'Figma'],
    status: 'In Development',
    artworkVariant: 'biftu',
  },
];

export const ABOUT_STATS: StatItem[] = [
  {
    id: 'stat-clients',
    value: '40+',
    label: 'Happy clients',
    placeholderNote: 'Placeholder metric',
  },
  {
    id: 'stat-years',
    value: '2+',
    label: 'Years of experience',
    placeholderNote: 'Placeholder metric',
  },
  {
    id: 'stat-projects',
    value: '50+',
    label: 'Projects done',
    placeholderNote: 'Placeholder metric',
  },
];

export const SERVICES: ServiceBentoItem[] = [
  {
    id: 'web-app-development',
    title: 'Web App Development',
    pills: ['Responsive', 'Modern Web'],
    description:
      'Placeholder description — engineering fast, scalable browser applications with clean architecture and dependable user flows.',
    placeholderNote: 'Placeholder — to confirm',
    artworkVariant: 'webapp',
  },
  {
    id: 'frontend-engineering',
    title: 'Frontend Engineering',
    pills: ['React', 'Tailwind CSS'],
    description:
      'Placeholder description — crafting maintainable component systems with crisp micro-interactions and pixel-accurate styling.',
    placeholderNote: 'Placeholder — to confirm',
    artworkVariant: 'frontend',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    pills: ['Figma', 'Design Systems'],
    description:
      'Placeholder description — designing cohesive interfaces, wireframes, and accessible prototypes centered on visual clarity.',
    placeholderNote: 'Placeholder — to confirm',
    artworkVariant: 'uiux',
  },
  {
    id: '3d-creative-development',
    title: '3D Creative Development',
    pills: ['Interactive 3D', 'Visual Craft'],
    description:
      'Placeholder description — blending spatial aesthetics, custom vector/3D-style visuals, and expressive web motion.',
    placeholderNote: 'Placeholder — to confirm',
    artworkVariant: 'creative3d',
  },
];

export const EDUCATION_ROWS: ResumeRowItem[] = [
  {
    id: 'edu-haramaya',
    period: 'Present (Placeholder)',
    roleOrDegree: 'B.Sc. in Computer Science',
    institution: 'Haramaya University · Addis Ababa, Ethiopia',
    description:
      'Computer Science student focusing on web engineering, algorithms, and human-centered UI/UX design. Placeholder details to confirm.',
    placeholderLabel: 'Placeholder — to confirm',
  },
];

export const EXPERIENCE_ROWS: ResumeRowItem[] = [
  {
    id: 'exp-1',
    period: 'Year — Placeholder',
    roleOrDegree: 'Creative Web Developer',
    institution: 'Independent Projects (Placeholder)',
    description:
      'Placeholder entry reserved for independent web apps, interactive prototypes, and frontend delivery once real dates are confirmed.',
    placeholderLabel: 'Placeholder',
  },
  {
    id: 'exp-2',
    period: 'Year — Placeholder',
    roleOrDegree: 'UI/UX & Frontend Collaborator',
    institution: 'Studio / Team (Placeholder)',
    description:
      'Placeholder entry reserved for interface design systems, responsive implementations, or internship milestones.',
    placeholderLabel: 'Placeholder',
  },
  {
    id: 'exp-3',
    period: 'Year — Placeholder',
    roleOrDegree: 'Student Tech & Design Work',
    institution: 'Campus / Community (Placeholder)',
    description:
      'Placeholder entry reserved for university projects, open-source contributions, or freelance engagements.',
    placeholderLabel: 'Placeholder',
  },
];

export const TOOLS_GRID: ToolCardItem[] = [
  { id: 'html', name: 'HTML', category: 'Markup' },
  { id: 'css', name: 'CSS', category: 'Styling' },
  { id: 'javascript', name: 'JavaScript', category: 'Language' },
  { id: 'react', name: 'React', category: 'Library' },
  { id: 'tailwind', name: 'Tailwind', category: 'Framework' },
  { id: 'figma', name: 'Figma', category: 'Design' },
  { id: 'git', name: 'Git', category: 'Version Control' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    initials: 'P1',
    clientName: 'Placeholder Client 01',
    clientRole: 'Role / Organization — Placeholder',
    placeholderLabel: 'Placeholder testimonial',
    rating: 5,
    quote:
      'Placeholder review — replace with real client feedback describing Keneni’s clean design sensibility, responsiveness, and dependable communication.',
    projectId: 'forgeplate',
    projectLabel: 'ForgePlate',
  },
  {
    id: 'test-2',
    initials: 'P2',
    clientName: 'Placeholder Client 02',
    clientRole: 'Role / Organization — Placeholder',
    placeholderLabel: 'Placeholder testimonial',
    rating: 5,
    quote:
      'Placeholder review — space reserved for a confirmed collaborator quote highlighting attention to detail and modern frontend execution.',
    projectId: 'oromo-lyrics',
    projectLabel: 'Oromo Lyrics',
  },
  {
    id: 'test-3',
    initials: 'P3',
    clientName: 'Placeholder Client 03',
    clientRole: 'Role / Organization — Placeholder',
    placeholderLabel: 'Placeholder testimonial',
    rating: 5,
    quote:
      'Placeholder review — replace with verified feedback about building clear, focused user experiences that perform smoothly on mobile and desktop.',
    projectId: 'focus',
    projectLabel: 'Focus',
  },
  {
    id: 'test-4',
    initials: 'P4',
    clientName: 'Placeholder Client 04',
    clientRole: 'Role / Organization — Placeholder',
    placeholderLabel: 'Placeholder testimonial',
    rating: 5,
    quote:
      'Placeholder review — space reserved for an authentic testimonial from a confirmed client or teammate once Keneni shares real quotes.',
    projectId: 'biftu-music-centre',
    projectLabel: 'Biftu Music Centre',
  },
];
