/** Portfolio content for Muhammad Umar. Update this file to change the shared site content. */
export type Palette = { from: string; via: string; to: string; accent: string };
export type Metric = { value: string; label: string };

export const profile = {
  fullName: 'Muhammad Umar',
  displayName: 'Muhammad Umar',
  firstName: 'MUHAMMAD',
  lastName: 'UMAR',
  seriesTag: 'AI & DIGITAL SOLUTIONS',
  originalLabel: 'MUHAMMAD UMAR / AI & DIGITAL SOLUTIONS',
  role: 'AI & Digital Solutions Developer',
  tagline: ['Websites & Mobile Apps', 'AI Automation', 'AI Voice Assistants'],
  intro: 'I build conversion-focused websites, mobile apps and AI-powered systems that help businesses serve customers, save time and grow.',
  location: 'Available for remote projects',
  email: 'umer.epk3@gmail.com',
  whatsappNumber: '0539076543',
  whatsappUrl: 'https://wa.me/966539076543',
  instagramHandle: 'umxr_ummi',
  instagramUrl: 'https://instagram.com/umxr_ummi',
  links: { linkedin: '#', github: '#' },
  resumePdf: '',
  portrait: {
    src: '/assets/muhammad-umar.webp',
    srcSet: '/assets/muhammad-umar.webp 1085w',
    alt: 'Muhammad Umar wearing a charcoal suit outdoors',
  },
  interests: ['Website & App Development', 'AI Workflow Automation', 'AI Voice Assistants', 'AI Chat & Support Agents', 'Interactive 3D Experiences'],
};

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  website?: string;
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'aslan-food',
    title: 'Aslan Food',
    year: '',
    genre: 'B2B Website • Food Manufacturing • 3D Product Showcase',
    logline: 'A corporate B2B platform presenting Aslan Food’s European production capabilities, chilled and frozen product range, retail and private-label offering, and business enquiry paths.',
    stack: ['Web Design', 'Responsive UI', '3D Product Presentation', 'B2B Experience'],
    build: [
      'Created a clear digital structure for a European food manufacturer, connecting product discovery with manufacturing, quality, retail and foodservice information.',
      'Presented the product range through an interactive catalogue experience, including 3D product presentation, and gave business visitors clearer routes to explore capabilities and enquire.',
    ],
    features: [
      'Interactive product catalogue and 3D product presentation',
      'Manufacturing and production capability pages',
      'Retail, foodservice and private-label information',
      'B2B quote and enquiry pathways',
      'Responsive layouts for desktop, tablet and mobile',
    ],
    metrics: [],
    website: 'https://aslan-food.com/en',
    palette: { from: '#11291f', via: '#587644', to: '#08100d', accent: '#c4e67d' },
    motif: 'flow',
  },
  {
    id: 'impact-warsaw',
    title: 'Impact Warsaw',
    year: '',
    genre: 'Website Design • Improv • Workshops & Live Events',
    logline: 'A digital home for Impact Warsaw, presenting its improv sessions, workshops and live events with clear paths for visitors to explore and get involved.',
    stack: ['Website Design', 'Front-End Development', 'Responsive UI', 'Event Information'],
    build: [
      'Developed a responsive website experience that introduces Impact Warsaw and makes its improv programming, workshops and live events easy to discover.',
      'Structured the key information and visitor journeys so people can understand the offering and find a clear next step.',
    ],
    features: [
      'Clear presentation of improv sessions and workshops',
      'Live event information and visitor pathways',
      'Responsive layouts for desktop, tablet and mobile',
      'Structured content and accessible navigation',
      'Clear calls to action for visitors',
    ],
    metrics: [],
    website: 'https://impactwarsaw.com',
    palette: { from: '#19151a', via: '#6b293c', to: '#09090d', accent: '#ff9bb0' },
    motif: 'tenants',
  },
];

export const CONTACT_OPEN_EVENT = 'portfolio:open-contact';

export type ProfileId = 'main';
export type SectionId = 'about' | 'originals' | 'services' | 'testimonial';
export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'main', name: 'Portfolio', blurb: 'The complete portfolio', color: '#e5132b', order: ['about', 'originals', 'services', 'testimonial'] },
];

const crimson: Palette = { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Muhammad Umar', meta: 'Approach & capabilities', palette: ocean },
  originals: { nav: 'Projects', card: 'Selected Work', meta: `${projects.length} featured projects`, palette: crimson },
  services: { nav: 'Services', card: 'AI & Digital Solutions', meta: 'Websites, apps and intelligent systems', palette: ocean },
  testimonial: { nav: 'Feedback', card: 'Client Feedback', meta: 'Impact Warsaw', palette: crimson },
};
