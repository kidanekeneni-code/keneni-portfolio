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
    'Throughout my learning journey, I have explored different ideas and started building projects across several areas. ForgePlate, my 3D Hardware Design Studio, is finished and live. Dealer Marketplace, a real estate and vehicle marketplace I built for a client, is also finished and live, connecting people with property and vehicle listings. oroLyrics focuses on making Afaan Oromoo lyrics more accessible through a digital music experience.',
    'Other projects I have explored include Focus, an academic productivity application; Biiftu Music Center, a website for a music and training centre; and PocketNest, an Android money application for managing accounts, spending, and savings.',
    'I design and build my projects myself, from the first idea to the finished product. Each project gives me an opportunity to improve my technical skills, explore new approaches, and understand how technology can serve different needs.',
    'I am continuously learning, building, and challenging myself to become a better developer and designer. My long-term goal is to create meaningful digital products that combine strong engineering, thoughtful design, and creative thinking.',
    'Outside coding, I play keyboard and have mixed live sound in church for about 7 years — music and technology together is my special strength.',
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
      'Unified 3D hardware and live electronics workbench with starter templates, interactive 3D layout and configuration crafted with responsive controls and modern web architecture.',
    longDescription:
      'ForgePlate is a unified 3D hardware and live electronics workbench with starter templates, built by Keneni Kidane for exploring custom hardware layouts right in the browser. It combines tactile visual controls, crisp layout geometry, and clean state management. ForgePlate is finished and live — open it from the Live link to try it.',
    pills: ['3D Studio', 'Web App'],
    pillTone: 'dark',
    techStack: ['React', 'JavaScript', 'Tailwind', 'HTML', 'CSS', 'Git'],
    status: 'Live',
    liveUrl: 'https://forgeplate-psi.vercel.app',
    imageSrc: '/projects/forgeplate-3d-studio.jpg',
    imageAlt: 'Real photo of a desktop 3D printer working in a workshop',
    artworkVariant: 'forgeplate',
  },
  {
    id: 'dealer-marketplace',
    title: 'Dealer Marketplace',
    subtitle: 'Real Estate & Vehicle Marketplace — Client Project',
    description:
      'Real estate and vehicle marketplace website built for a client, with listing discovery, user accounts, saved listings, appointment scheduling, and an admin dashboard.',
    longDescription:
      'Dealer Marketplace is a real estate and vehicle marketplace website I built for a client. It combines listing discovery with user accounts, saved listings, appointment scheduling, and an admin dashboard for managing listings and appointments. The website is finished and live for the client and his customers.',
    pills: ['Marketplace', 'Client Work'],
    pillTone: 'dark',
    techStack: ['Next.js', 'React', 'TypeScript', 'Supabase'],
    status: 'Live',
    liveUrl: 'https://mangistudealer.vercel.app',
    githubUrl: 'https://github.com/kidanekeneni-code/dealer-marketplace',
    imageSrc: '/projects/dealer-marketplace.jpg',
    imageAlt:
      'Real photo of a modern luxury house with garden at evening',
    artworkVariant: 'dealer-marketplace',
  },
  {
    id: 'sentinel',
    title: 'Sentinel',
    subtitle: 'PC & Android Diagnostics and Cybersecurity app',
    description:
      'PC and Android device diagnostics and personal cybersecurity app, offline with no account and fix-it guides. It monitors USB, Bluetooth and Wi-Fi, shows USB name, condition and health, measures real file-transfer speed with charts, scans files and APKs, and for every failure it tells what is wrong and how to fix it step by step. Offline-first, no account, no cloud.',
    longDescription:
      'Sentinel is a PC and Android device diagnostics and personal cybersecurity app, offline with no account and fix-it guides. It monitors USB, Bluetooth and Wi-Fi, shows USB name, condition and health, measures real file-transfer speed with charts, scans files and APKs, and for every failure it tells what is wrong and how to fix it step by step. Offline-first, no account, no cloud.',
    pills: ['Cybersecurity', 'Offline-first'],
    pillTone: 'dark',
    techStack: ['Python', 'Kotlin', 'HTML', 'CSS', 'JavaScript'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/sentinel-security-suite',
    imageSrc: '/projects/sentinel.jpg',
    imageAlt:
      'Real photo of a dark cybersecurity desk with security monitors',
    artworkVariant: 'sentinel',
  },
  {
    id: 'personal-finance-analyzer',
    title: 'PocketNest',
    subtitle: 'Your money nest in your pocket — Android finance app',
    description:
      'Android money app for Ethiopia, built by Keneni Kidane (latest v1.2.3: reason popup templates, preserved money and guided setup). It reads Telebirr and bank messages on your phone, shows true balances per account, reasons for spending, statistics and a saving plan — in English, Amharic and Afaan Oromoo.',
    longDescription:
      'PocketNest is an Android money app for Ethiopia, built by Keneni Kidane (latest v1.2.3: reason popup templates, preserved money and guided setup). It reads Telebirr and bank messages on your phone, shows true balances per account, reasons for spending, statistics and a saving plan — in English, Amharic and Afaan Oromoo. You can download and try the Android app now. It is still being improved, and I would love your feedback.',
    pills: ['Android App', 'Finance'],
    pillTone: 'light',
    techStack: ['Kotlin', 'Jetpack Compose', 'Room'],
    status: 'Live',
    githubUrl: 'https://github.com/kidanekeneni-code/pocketnest',
    downloadUrl:
      'https://github.com/kidanekeneni-code/pocketnest/releases/download/v1.2.3/PocketNest-v1.2.3.apk',
    imageSrc: '/projects/personal-finance-analyzer.jpg',
    imageAlt:
      'Real photo of a person using a smartphone and bank card for mobile money',
    artworkVariant: 'personal-finance-analyzer',
  },
  {
    id: 'oromo-lyrics',
    title: 'oroLyrics',
    subtitle: 'Afaan Oromoo Music & Lyrics — Android app',
    description:
      'Clean Afaan Oromoo music player with timed .lrc lyrics, transpose, scale detection and iTunes previews. Import music from your phone, play in the background, follow synced lyrics, detect the song key and transpose it to your voice.',
    longDescription:
      'oroLyrics is a clean Afaan Oromoo music player for Android with timed .lrc lyrics, transpose, scale detection and iTunes previews. Import music from your phone, play in the background, follow synced lyrics, detect the song key and transpose it to your voice. You can download and try the Android app now. It is still being improved, and I would love your feedback.',
    pills: ['Music App', 'UI/UX'],
    pillTone: 'light',
    techStack: ['React', 'JavaScript', 'Tailwind', 'CSS', 'Figma'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/oromo-lyrics',
        downloadUrl: '/downloads/oroLyrics124.apk',
    imageSrc: '/projects/oromo-lyrics-music.jpg',
    imageAlt:
      'Real photo of a singer performing with a microphone',
    artworkVariant: 'oromo-lyrics',
  },
  {
    id: 'focus',
    title: 'Focus',
    subtitle: 'Academic Productivity app',
    description:
      'Offline academic productivity app for students — study timer with screen-saver mode, tasks, plan, notes, courses, exams, flashcards and progress, in a calm dark design.',
    longDescription:
      'Focus is an offline academic productivity app for students — study timer with screen-saver mode, tasks, plan, notes, courses, exams, flashcards and progress, in a calm dark design. You can download and try the Android app now. It is still being improved, and I would love your feedback.',
    pills: ['Productivity', 'Frontend'],
    pillTone: 'light',
    techStack: ['React', 'JavaScript', 'HTML', 'CSS', 'Git'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/focus-study-app',
        downloadUrl: '/downloads/Focus.apk',
    imageSrc: '/projects/focus-study-productivity.jpg',
    imageAlt:
      'Real photo of a student studying with a laptop and notebook',
    artworkVariant: 'focus',
  },
  {
    id: 'biftu-music-centre',
    title: 'Biiftu Music Center',
    subtitle: 'Biiftu Music Center website',
    description:
      'Website for a music training centre in Dembi Dollo, Oromia, with instrument rental and student, teacher and admin dashboards — courses and prices, registration, announcements, three languages and colour themes.',
    longDescription:
      'Biiftu Music Center is a website for a music training centre in Dembi Dollo, Oromia, with instrument rental and student, teacher and admin dashboards featuring courses and prices, student registration, announcements, three languages (Afaan Oromoo, Amharic, English), and colour themes.',
    pills: ['Website', 'Design'],
    pillTone: 'dark',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Tailwind', 'Figma'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/biiftu-music-center',
    imageSrc: '/projects/biftu-music-centre.jpg',
    imageAlt:
      'Real photo of a piano lesson with a teacher and student',
    artworkVariant: 'biftu',
  },
  {
    id: 'vision',
    title: 'Vision',
    subtitle: '3D Exploration Platform — by Keneni Kidane',
    description:
      'Interactive 3D explorer designed and built by Keneni Kidane — open a smartphone in 3D, explode it into parts and learn how each part works. Photograph a real device, Vision identifies it, then explore an interactive 3D model, explode it into parts, and learn about each part. 29 real devices with real parts.',
    longDescription:
      'Interactive 3D explorer designed and built by Keneni Kidane — open a smartphone in 3D, explode it into parts and learn how each part works. Photograph a real device, Vision identifies it, then explore an interactive 3D model, explode it into parts, and learn about each part. 29 real devices with real parts.',
    pills: ['3D Explorer', 'By Keneni'],
    pillTone: 'dark',
    techStack: ['React', 'TypeScript', '3D'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/vision-3d-explorer',
    imageSrc: '/projects/vision-3d-explorer.jpg',
    imageAlt: 'Real photo of hands holding a smartphone showing an augmented reality view',
    artworkVariant: 'vision',
  },
  {
    id: 'internship-compass',
    title: 'Internship Compass',
    subtitle: 'Find your direction. Discover your next opportunity.',
    description:
      'Student platform to find internships and scholarships for Ethiopian students, check eligibility and track applications, with matching that explains why each opportunity fits you, a tracker, CV builder and deadline calendar.',
    longDescription:
      'Find your direction. Discover your next opportunity. A student platform to find internships and scholarships for Ethiopian students, check eligibility and track applications, with matching that explains why each opportunity fits you, a tracker, CV builder and deadline calendar. Internship Compass is finished and live — open it from the Live link to try it.',
    pills: ['Opportunities', 'By Keneni'],
    pillTone: 'dark',
    techStack: ['React', 'TypeScript', 'Tailwind'],
    status: 'Live',
    liveUrl: 'https://internship-compass-ochre.vercel.app',
    githubUrl: 'https://github.com/kidanekeneni-code/internship-compass',
    imageSrc: '/projects/internship-compass.jpg',
    imageAlt: 'Real photo of a job interview in a bright office',
    artworkVariant: 'internship-compass',
  },
  {
    id: 'haramaya-lounges',
    title: 'Haramaya Lounges',
    subtitle: 'Haramaya University Lounge Guide & Map',
    description:
      'Students choose a lounge inside Haramaya University, see menus, prices and availability, with search/compare, offers, ratings, prepaid contract accounts, campus map directions, owner/admin tools and an installable PWA; clearly labelled sample data, not yet deployed (open/closed, seats free or full, sold-out items), and follow a map inside the app to find where the lounge is. Sample lounges for now, real data coming.',
    longDescription:
      'Students choose a lounge inside Haramaya University, see menus, prices and availability, with search/compare, offers, ratings, prepaid contract accounts, campus map directions, owner/admin tools and an installable PWA; clearly labelled sample data, not yet deployed (open/closed, seats free or full, sold-out items), and follow a map inside the app to find where the lounge is. Sample lounges for now, real data coming.',
    pills: ['Lounge Guide', 'Interactive Map'],
    pillTone: 'dark',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Leaflet', 'OpenStreetMap'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/haramaya-lounges',
    imageSrc: '/projects/haramaya-lounges.jpg',
    imageAlt: 'Real photo of friends sharing coffee in a cafe lounge',
    artworkVariant: 'haramaya-lounges',
  },
  {
    id: 'fixora-academy',
    title: 'Fixora Academy',
    subtitle: 'Learn to fix PC, phone and electronics — in 3D',
    description:
      'A learning website that teaches people to fix PCs, phones and electronics step by step: 44 hardware and software courses, choose your real device model and operating system, practise repairs in a 3D lab with no real hardware, earn badges and a certificate.',
    longDescription:
      'Fixora Academy teaches repair in one place instead of jumping from website to website. Courses are classified into hardware, software, phone + PC together, and both — from a crashing PC and changing operating system to resetting your own phone with a PC. You pick your exact PC or phone model and operating system, and the 3D device, parts, ports, keys and lesson steps change to match. Diagnose a problem, practise in the 3D Repair Lab, follow simple step-by-step lessons, and finish with badges and a certificate. Optional study guides and cheat sheets are included for reading.',
    pills: ['Learning', '3D Practice'],
    pillTone: 'dark',
    techStack: ['HTML', 'CSS', 'JavaScript', 'WebGL'],
    status: 'In Development',
    imageSrc: '/projects/fixora-academy.jpg',
    imageAlt: 'Real photo of a hand repairing an open laptop motherboard with a screwdriver',
    artworkVariant: 'vision',
  },
  {
    id: 'pc-remote',
    title: 'PC Remote',
    subtitle: 'Control your PC from your phone',
    description:
      'Android app to control your own PC from your phone: touchpad, keyboard, brightness and volume, open apps and folders, screenshots, media control, live PC stats, Wi-Fi and hotspot control, and camera streaming — private and secure with your own token.',
    longDescription:
      'PC Remote lets you control your own PC from your phone. Use the touchpad and keyboard, change brightness and volume, open apps and folders, take screenshots, control media, see live PC stats like CPU, RAM and battery, manage Wi-Fi and hotspot, and stream the PC camera. A small agent runs on the PC and the phone connects privately and securely. A clean public version with a one-command installer is on GitHub for everyone to use.',
    pills: ['Android App', 'PC Control'],
    pillTone: 'dark',
    techStack: ['Kotlin', 'Python', 'HTML', 'CSS', 'JavaScript'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/pc-remote-app',
    imageSrc: '/projects/pc-remote.jpg',
    imageAlt: 'Real photo of hands holding a smartphone in front of a laptop',
    artworkVariant: 'vision',
  },
  {
    id: 'roomfit',
    title: 'RoomFit',
    subtitle: 'Measure your room with your phone camera',
    description:
      'Android app that measures a room in metres with the phone camera — no extra equipment. Check if a bed or furniture fits, and preview paint colours on your wall. Works offline, no account.',
    longDescription:
      'RoomFit uses your phone camera to measure a room in metres, with no extra equipment. Check whether a bed or other furniture will fit before you buy or move it, and preview paint colours on your wall. It works offline with no account and no cloud.',
    pills: ['Android App', 'Camera'],
    pillTone: 'light',
    techStack: ['Kotlin', 'Android'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/roomfit',
    imageSrc: '/projects/roomfit.jpg',
    imageAlt: 'Real photo of hands measuring a wall with a tape measure',
    artworkVariant: 'focus',
  },
  {
    id: 'dealcore',
    title: 'DealCore',
    subtitle: 'Marketplace matching app',
    description:
      'Marketplace matching app that connects buyers and sellers: list what you offer or what you need, get matched, and make the deal. Responsive web app with guest demo.',
    longDescription:
      'DealCore is a marketplace matching app. List what you are offering or what you are looking for, and DealCore matches buyers with sellers so they can agree and make the deal. It is a responsive web app with a guest demo, built with React, Express and Supabase.',
    pills: ['Marketplace', 'Web App'],
    pillTone: 'dark',
    techStack: ['React', 'Vite', 'Express', 'Supabase'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/dealcore',
    imageSrc: '/projects/dealcore.jpg',
    imageAlt: 'Real photo of two people shaking hands to close a deal',
    artworkVariant: 'dealer-marketplace',
  },
  {
    id: 'futuristic-countdown',
    title: 'Futuristic Countdown Timer',
    subtitle: 'Magical countdown website',
    description:
      'Futuristic interactive countdown website with orbit rings, stars, wishes, fireworks and themes — count down to New Year or set your own timer for any special moment.',
    longDescription:
      'A magical futuristic countdown website: glowing orbit rings, stars, make a wish, fireworks and colour themes. Count down to the New Year, or set your own custom timer for any special moment.',
    pills: ['Website', 'Interactive'],
    pillTone: 'dark',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    status: 'In Development',
    githubUrl: 'https://github.com/kidanekeneni-code/futuristic-countdown-timer',
    imageSrc: '/projects/futuristic-countdown.jpg',
    imageAlt: 'Real photo of colourful fireworks in the night sky',
    artworkVariant: 'vision',
  },
];

export const ABOUT_STATS: StatItem[] = [
  {
    id: 'stat-projects',
    value: `${PROJECTS.length}`,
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
    id: 'stat-clients', value: '13+',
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

export const EXPERIENCE_ROWS: ResumeRowItem[] = [ { id: 'exp-pocketnest-launch', period: 'Dec 2026', roleOrDegree: 'Creator & Developer — PocketNest (Launched)', institution: 'Independent product · Android · Ethiopia', description: 'I built and launched PocketNest, an Android app that helps people in Ethiopia track their Telebirr and bank money from SMS. It shows the true balance for each account and SIM, pops up instantly to ask the reason for a transaction, and includes statistics, a saving plan and preserved money — all offline and private on the phone. I published the APK, shared the launch on LinkedIn, and keep improving the app from user feedback and updates.', placeholderLabel: '', links: [ { label: 'Download APK v1.2.3', href: 'https://github.com/kidanekeneni-code/pocketnest/releases/download/v1.2.3/PocketNest-v1.2.3.apk' }, { label: 'GitHub', href: 'https://github.com/kidanekeneni-code/pocketnest' }, { label: 'LinkedIn launch post', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7542916925023059968/' } ] },
  {
    id: 'exp-dealer-marketplace',
    period: '2026',
    roleOrDegree: 'Web Developer / Website Builder',
    institution: 'Dealer marketplace website · Client project',
    description:
      'Finished and delivered a dealer marketplace website for a client — a live real estate and vehicle marketplace with listings, user accounts, appointments and an admin dashboard.',
    placeholderLabel: '',
  },
  {
    id: 'exp-biiftu',
    period: '2026',
    roleOrDegree: 'Web Developer / Website Builder',
    institution: 'Biiftu Music Center website · Dembi Dollo',
    description:
      'Building the Biiftu Music Center website — courses and prices, student registration, announcements, three languages (Afaan Oromoo, Amharic, English) and colour themes for a music and training centre in Dembi Dollo.',
    placeholderLabel: '',
  },
  { id: 'exp-sound-mixer', period: 'About 7 years', roleOrDegree: 'Volunteer Sound Mixer', institution: 'Church live sound', description: 'Mixed live sound for church services and events for about 7 years, balancing microphones and instruments for clear sound. This is the music background behind my keyboard playing and my music apps.', placeholderLabel: '' },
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
  { id: 'php', name: 'PHP', category: 'Backend' },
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
    id: 'test-client',
    initials: 'C',
    clientName: 'Client',
    clientRole: 'Client, broker — I built his marketplace website',
    rating: 5,
    quote:
      'Keneni built my marketplace website. He managed the work well, coded it well, and finished on time.',
  },
];


