export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  pills: string[];
  pillTone: 'dark' | 'light';
  techStack: string[];
  status: 'Live' | 'In Development';
  liveUrl?: string;
  githubUrl?: string;
  downloadUrl?: string;
  plannedLiveUrl?: string;
  plannedUrlNote?: string;
  imageSrc: string;
  imageAlt: string;
  artworkVariant:
    | 'forgeplate'
    | 'oromo-lyrics'
    | 'focus'
    | 'biftu'
    | 'dealer-marketplace'
    | 'personal-finance-analyzer'
    | 'vision'
    | 'internship-compass'
    | 'haramaya-lounges'
    | 'sentinel';
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  placeholderNote: string;
}

export interface ServiceBentoItem {
  id: string;
  title: string;
  pills: [string, string];
  description: string;
  placeholderNote: string;
  artworkVariant: 'webapp' | 'frontend' | 'uiux' | 'creative3d';
}

export interface ResumeRowItem {
  id: string;
  period: string;
  roleOrDegree: string;
  institution: string;
  description: string;
  placeholderLabel: string; links?: { label: string; href: string }[];
}

export interface ToolCardItem {
  id: string;
  name: string;
  category: string;
}

export interface TestimonialItem {
  id: string;
  initials: string;
  clientName: string;
  clientRole: string;
  placeholderLabel?: string;
  rating: number;
  quote: string;
  projectId?: string;
  projectLabel?: string;
}
