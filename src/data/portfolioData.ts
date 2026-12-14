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
  profilePhoto: '/keneni-profile.jpg',
  specialization: '3D Creative Developer & UI/UX Designer',
  location: 'Addis Ababa, Ethiopia',
  school: 'Haramaya University',
  heroIntro:
    "I'm Keneni Kidane, a Computer Science student at Haramaya University based in Addis Ababa, Ethiopia. I'm a 3D Creative Developer and UI/UX Designer passionate about building interactive digital experiences, modern websites, and practical applications that combine creativity, technology, and thoughtful design.",
  aboutParagraphs: [
    "I'm Keneni Kidane, a Computer Science student at Haramaya University, based in Addis Ababa, Ethiopia. I am a 3D Creative Developer and UI/UX Designer interested in the intersection of technology, creativity, and digital experiences.",
    'I enjoy turning ideas into functional digital products. My interests include frontend development, interactive 3D experiences, user interface design, application development, and exploring how emerging technologies can solve everyday problems. I believe good digital products should not only look impressive but also be practical, accessible, and enjoyable to use.',
    'Throughout my learning journey, I have explored different ideas and started building projects across several areas. ForgePlate, my 3D Hardware Design Studio, is finished and live. Mengistu Dealer, a real estate and vehicle marketplace I built for my client Mengistu, is also finished and live, connecting people with property and vehicle listings. OromoLyrics focuses on making Afaan Oromoo lyrics more accessible through a digital music experience.',
    'Other projects I have explored include Focus, an academic productivity application; Biftu Music Centre, a website concept for a music and training centre; and Personal Finance Analyzer, an offline-first application concept for managing income, expenses, and personal budgets.',
    'I work with modern development tools and AI-assisted workflows to experiment, learn, design, and bring ideas to life. Each project gives me an opportunity to improve my technical skills, explore new approaches, and understand how technology can serve different needs.',
    'I am continuously learning, building, and challenging myself to become a better developer and designer. My long-term goal is to create meaningful digital products that combine strong engineering, thoughtful design, and creative thinking.',
  ],
  email: 'Kidanekeneni@gmail.com',
  phone: '+251935054848',
  phoneHref: 'tel:+251935054848',
  githubHandle: 'kidanekeneni-code',
  githubUrl: 'https://github.com/kidanekeneni-code',
  linkedinUrl: 'https://www.linkedin.com/in/keneni-kidane-74883536b',
  whatsappNumber: '+251935054848',
  whatsappUrl: 'https://wa.me/251935054848',
  telegramHandle: '@Keneniki',
  telegramUrl: 'https://t.me/Keneniki',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'forgeplate',
    title: 'ForgePlate',
    subtitle: '3D Hardware Design Studio',
    description:
      'Interactive 3D hardware layout and configuration studio crafted with responsive controls and modern web architecture.',
    longDescription:
      'ForgePlate is an interactive 3D Hardware Design Studio built for exploring custom hardware layouts right in the browser. It combines tactile visual controls, crisp layout geometry, and clean state management. ForgePlate is finished and live — open it from the Live link to try it.',
    pills: ['3D Studio', 'Web App'],
    pillTone: 'dark',
    techStack: ['React', 'JavaScript', 'Tailwind', 'HTML', 'CSS', 'Git'],
    status: 'Live',
    liveUrl: 'https://forgeplate-psi.vercel.app',
    imageSrc: '/projects/forgeplate-3d-studio.jpg',
    imageAlt: 'ForgePlate 3D hardware design studio showing a precision 3D printer fabricating a glowing geometric bracket alongside CNC machined parts',
    artworkVariant: 'forgeplate',
  },
  {
    id: 'mengistu-dealer',
    title: 'Mengistu Dealer',
    subtitle: 'Real Estate & Vehicle Marketplace',
    description: 'Real estate and vehicle marketplace website built for client Mengistu, with listing discovery, user accounts, saved listings, appointment scheduling, and admin dashboard.',
    longDescription: 'Mengistu Dealer is a real estate and vehicle marketplace website built for client Mengistu. It combines listing discovery with user accounts, saved listings, appointment scheduling, and an admin dashboard for managing listings and appointments. The website is finished and live for Mengistu and his clients.',
    pills: ['Marketplace', 'Client Work'],
    pillTone: 'dark',
    techStack: ['Next.js', 'React', 'TypeScript', 'Supabase'],
    status: 'Live',
    liveUrl: 'https://mangistudealer.vercel.app',
    imageSrc: '/projects/mengistu-dealer-marketplace.jpg',
    imageAlt: 'Mengistu Dealer real estate and vehicle marketplace showing a modern Ethiopian villa house and SUV in warm Addis Ababa twilight',
    artworkVariant: 'mengistu-dealer',
  },
  {
    id: 'personal-finance-analyzer',
    title: 'Personal Finance Analyzer',
    subtitle: 'Offline-first Android finance app',
    description: 'Offline-first Android app to understand and control money, in ETB, with income/expense entry, budgets, charts and savings goals.',
    longDescription: 'Personal Finance Analyzer is an offline-first Android app to understand and control money, in ETB. It offers income and expense entry, budgets, charts and savings goals, so everyday spending stays visible and under control.',
    pills: ['Android App', 'Finance'],
    pillTone: 'light',
    techStack: ['Kotlin', 'Jetpack Compose', 'Room'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/personal-finance-analyzer',
    imageSrc: '/projects/personal-finance-analyzer.jpg',
    imageAlt: 'Personal Finance Analyzer Android finance app showing rising bar graphs, trend charts, and coins on a dark desk',
    artworkVariant: 'personal-finance-analyzer',
  },
  {
    id: 'oromo-lyrics',
    title: 'Oromo Lyrics',
    subtitle: 'Afaan Oromoo Lyrics & Music app',
    description:
      'Clean Afaan Oromoo music and lyrics experience focused on legible reading layouts and intuitive song discovery.',
    longDescription:
      'Oromo Lyrics is a dedicated lyrics and music companion designed for Afaan Oromoo listeners, pairing clear typographic hierarchy with smooth search and playlist browsing.',
    pills: ['Music App', 'UI/UX'],
    pillTone: 'light',
    techStack: ['React', 'JavaScript', 'Tailwind', 'CSS', 'Figma'],
    status: 'In Development',
    imageSrc: '/projects/oromo-lyrics-music.jpg',
    imageAlt: 'Oromo Lyrics traditional Ethiopian krar stringed instrument with glowing musical notes and soundwaves',
    artworkVariant: 'oromo-lyrics',
  },
  {
    id: 'focus',
    title: 'Focus',
    subtitle: 'Academic Productivity app',
    description:
      'Distraction-free academic workspace helping students organize courses, study timers, and weekly goals.',
    longDescription:
      'Focus is an academic productivity application structured around calm, low-friction student workflows — combining study timers, course schedules, and progress tracking.',
    pills: ['Productivity', 'Frontend'],
    pillTone: 'light',
    techStack: ['React', 'JavaScript', 'HTML', 'CSS', 'Git'],
    status: 'In Development',
    imageSrc: '/projects/focus-study-productivity.jpg',
    imageAlt: 'Focus academic productivity app showing a student studying calmly at a tidy desk with a laptop, stacked books, and warm lamp light',
    artworkVariant: 'focus',
  },
  {
    id: 'biftu-music-centre',
    title: 'Biftu Music Centre',
    subtitle: 'Biftu Music Centre website',
    description:
      'Contemporary web presence for Biftu Music Centre showcasing programs, schedules, and welcoming visual identity.',
    longDescription:
      'A responsive promotional and informational website for Biftu Music Centre designed around clear course navigation, clean dark/editorial visual rhythm, and accessible contact pathways.',
    pills: ['Website', 'Design'],
    pillTone: 'dark',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Tailwind', 'Figma'],
    status: 'In Development',
    imageSrc: '/projects/biftu-music-centre.jpg',
    imageAlt: 'Biftu Music Centre studio stage with a synthesizer keyboard, acoustic guitar, and vocal microphone in warm golden light',
    artworkVariant: 'biftu',
  },
  {
    id: 'vision',
    title: 'Vision',
    subtitle: 'AI-powered 3D Exploration Platform',
    description:
      'AI-powered 3D exploration platform. Photograph a real device, Gemini identifies it, then explore an interactive 3D model, explode it into parts, and learn about each part with AI help. 29 real devices with real parts.',
    longDescription:
      'AI-powered 3D exploration platform. Photograph a real device, Gemini identifies it, then explore an interactive 3D model, explode it into parts, and learn about each part with AI help. 29 real devices with real parts.',
    pills: ['3D Explorer', 'Gemini AI'],
    pillTone: 'dark',
    techStack: ['React', 'TypeScript', 'Gemini AI', '3D'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/vision-3d-explorer',
    imageSrc: '/projects/vision-3d-explorer.jpg',
    imageAlt: 'Vision 3D exploration platform showing a smartphone exploded into its internal hardware parts floating in dark space with glowing ice blue and summer orange highlights',
    artworkVariant: 'vision',
  },
  {
    id: 'internship-compass',
    title: 'Internship Compass',
    subtitle: 'Find your direction. Discover your next opportunity.',
    description:
      'Student platform to find internships and scholarships, with matching that explains why each opportunity fits you, a tracker, CV builder and deadline calendar.',
    longDescription:
      'Find your direction. Discover your next opportunity. A student platform to find internships and scholarships, with matching that explains why each opportunity fits you, a tracker, CV builder and deadline calendar. Internship Compass is finished and live — open it from the Live link to try it.',
    pills: ['Opportunities', 'Gemini AI'],
    pillTone: 'dark',
    techStack: ['React', 'TypeScript', 'Gemini AI'],
    status: 'Live',
    liveUrl: 'https://internship-compass-ochre.vercel.app',
    githubUrl: 'https://github.com/kidanekeneni-code/internship-compass',
    imageSrc: '/projects/internship-compass.jpg',
    imageAlt: 'Internship Compass showing an Ethiopian university student holding a glowing compass overlooking a campus with luminous pathways of opportunity at twilight',
    artworkVariant: 'internship-compass',
  },
  {
    id: 'haramaya-lounges',
    title: 'Haramaya Lounges',
    subtitle: 'Haramaya University Lounge Guide & Map',
    description:
      'Students choose a lounge inside Haramaya University, see menu details, prices and availability (open/closed, seats free or full, sold-out items), and follow a map inside the app to find where the lounge is. Sample lounges for now, real data coming.',
    longDescription:
      'Students choose a lounge inside Haramaya University, see menu details, prices and availability (open/closed, seats free or full, sold-out items), and follow a map inside the app to find where the lounge is. Sample lounges for now, real data coming.',
    pills: ['Lounge Guide', 'Interactive Map'],
    pillTone: 'dark',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Leaflet', 'OpenStreetMap'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/campus-lounges',
    imageSrc: '/projects/haramaya-lounges.jpg',
    imageAlt: 'Haramaya Lounges showing Ethiopian university students sharing food and coffee in a warm lounge cafe with a glowing interactive map path and pins',
    artworkVariant: 'haramaya-lounges',
  },
];

export const ABOUT_STATS: StatItem[] = [
  {
    id: 'stat-projects',
    value: '20+',
    label: 'Projects',
    placeholderNote: '',
  },
  {
    id: 'stat-years',
    value: '2+',
    label: 'Years',
    placeholderNote: '',
  },
  {
    id: 'stat-clients',
    value: '20+',
    label: 'Happy Clients',
    placeholderNote: '',
  },
];

export const SERVICES: ServiceBentoItem[] = [
  {
    id: 'web-app-development',
    title: 'Web App Development',
    pills: ['Responsive', 'Modern Web'],
    description:
      'I build fast, responsive websites and web applications that work well on phones and computers — from business websites to full platforms with accounts, dashboards and payments-ready flows.',
    placeholderNote: '',
    artworkVariant: 'webapp',
  },
  {
    id: 'frontend-engineering',
    title: 'Frontend Engineering',
    pills: ['React', 'Tailwind CSS'],
    description:
      'Clean React and Tailwind CSS interfaces with reusable components, smooth micro-interactions and pixel-accurate styling that matches the design.',
    placeholderNote: '',
    artworkVariant: 'frontend',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    pills: ['Figma', 'Design Systems'],
    description:
      'Clear, beautiful interfaces designed in Figma — wireframes, design systems and prototypes that are easy for people to understand and use.',
    placeholderNote: '',
    artworkVariant: 'uiux',
  },
  {
    id: '3d-creative-development',
    title: '3D Creative Development',
    pills: ['Interactive 3D', 'Visual Craft'],
    description:
      'Interactive 3D experiences and expressive web motion that make products feel alive, like my ForgePlate and Vision projects.',
    placeholderNote: '',
    artworkVariant: 'creative3d',
  },
];

export const EDUCATION_ROWS: ResumeRowItem[] = [
  {
    id: 'edu-haramaya',
    period: '3rd Year',
    roleOrDegree: 'B.Sc. Computer Science',
    institution: 'Haramaya University',
    description: 'Currently studying',
    placeholderLabel: '',
  },
];

export const EXPERIENCE_ROWS: ResumeRowItem[] = [
  {
    id: 'exp-mengistu',
    period: '2026',
    roleOrDegree: 'Web Developer / Website Builder',
    institution: 'Mengistu Dealer website · for Mengistu',
    description:
      'Finished and delivered the Mengistu Dealer website for Mengistu — a live real estate and vehicle marketplace with listings, user accounts, appointments and an admin dashboard.',
    placeholderLabel: '',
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
  { id: 'cpp', name: 'C++', category: 'Language' },
  { id: 'java', name: 'Java', category: 'Language' },
  { id: 'javafx', name: 'JavaFX', category: 'Desktop UI' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-lemi-dawit',
    initials: 'LD',
    clientName: 'Lemi Dawit',
    clientRole: '3rd year Software Engineering student',
    rating: 5,
    quote:
      'Keneni is great at managing a project, coding, and finishing on time. Working with him is easy and clear.',
  },
  {
    id: 'test-ebsa-gamechisa',
    initials: 'EG',
    clientName: 'Ebsa Gamechisa',
    clientRole: 'Project Manager, 3+ years experience in Computer Science',
    rating: 5,
    quote:
      'Keneni manages work well, codes cleanly, and finishes on time. He is reliable and easy to work with.',
  },
  {
    id: 'test-mangistu',
    initials: 'M',
    clientName: 'Mangistu',
    clientRole: 'Client, broker, Keneni built his website (Mengistu Dealer)',
    rating: 5,
    quote:
      'Keneni built my website for Mengistu Dealer. He managed the work well, coded it well, and finished on time.',
  },
];
