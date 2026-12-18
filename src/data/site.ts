import { Clapperboard, Code2, Facebook, Github, Instagram, Linkedin, Palette, ShoppingBag, type LucideIcon } from 'lucide-react'

// ✏️ Edit everything about you here.
export const site = {
  name: 'Ahrdy Jane P. Desalan',
  initials: 'AJ',
  title: 'Graphic Designer & Video Editor',
  subtitles: ['Business Website Developer', 'E-commerce Content Specialist'],
  intro: 'I design brands, cut videos and build websites that help small businesses look sharp and sell more, from the first logo to the checkout page.',
  email: 'hello@example.com',
  photo: '/profile.png', // e.g. '/profile.jpg' (put the file in /public). Leave empty for the initials visual.
  socials: [
    { label: 'Facebook', href: 'https://facebook.com/', icon: Facebook },
    { label: 'Instagram', href: 'https://instagram.com/', icon: Instagram },
    { label: 'LinkedIn', href: 'https://linkedin.com/', icon: Linkedin },
    { label: 'GitHub', href: 'https://github.com/', icon: Github },
  ] as { label: string; href: string; icon: LucideIcon }[],
}

export const nav = [
  { id: 'about', label: 'About' }, { id: 'services', label: 'Services' }, { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' }, { id: 'certifications', label: 'Certifications' }, { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    'I started with posters and social media graphics, then taught myself video editing and web development because my clients kept needing all three. Today I work as a one-person creative team.',
    'I enjoy projects where design, motion and code meet: a product video that matches its landing page, or a shop whose listings look as good as the brand behind them.',
    'My goal is to keep growing into a full creative-technical partner for growing businesses, with work that is clear, fast and memorable.',
  ],
  interests: ['Brand identity', 'Short-form video', 'Clean UI', 'Product photography', 'Motion', 'Coffee'],
  stats: [{ v: '3+', l: 'years creating' }, { v: '50+', l: 'projects delivered' }, { v: '20+', l: 'happy clients' }],
}

export const services: { icon: LucideIcon; title: string; text: string; points: string[] }[] = [
  { icon: Palette, title: 'Graphic Design', text: 'Logos, brand kits, social media graphics and print-ready layouts.', points: ['Logo & brand identity', 'Social media kits', 'Posters & flyers'] },
  { icon: Clapperboard, title: 'Video Editing', text: 'Edits that hold attention, from reels and ads to promo videos.', points: ['Reels & short-form', 'Promo & product videos', 'Captions & color'] },
  { icon: Code2, title: 'Business Websites', text: 'Fast, responsive websites that explain what you do and bring in leads.', points: ['Landing pages', 'Multi-page business sites', 'Hosting & launch'] },
  { icon: ShoppingBag, title: 'E-commerce Content', text: 'Listings, banners and product visuals that turn browsers into buyers.', points: ['Product listings', 'Banners & promos', 'Store visuals'] },
]

export type Category = 'Graphic Design' | 'Video Editing' | 'Web Development' | 'E-commerce'
export interface Project {
  id: string; title: string; category: Category; description: string; details: string
  tools: string[]; year: string; role: string; colors: [string, string]; image?: string; link?: string
}
export const categories: Category[] = ['Graphic Design', 'Video Editing', 'Web Development', 'E-commerce']

// ✏️ Replace with your real projects. Add `image: '/projects/name.jpg'` to show a photo.
export const projects: Project[] = [
  { id: 'brand-1', title: 'Kape Lokal Brand Kit', category: 'Graphic Design', description: 'Logo, palette and packaging for a local coffee shop.', details: 'A warm, hand-made identity built around the shop\'s story. Delivered a logo suite, color system, cup sleeves and a social media template pack.', tools: ['Figma', 'Inkscape', 'Canva'], year: '2025', role: 'Brand designer', colors: ['#4b3bff', '#ff8fc0'] },
  { id: 'video-1', title: 'Summer Sale Promo Reel', category: 'Video Editing', description: '30-second vertical ad with kinetic captions.', details: 'Fast-paced promo edited for Reels and TikTok, with synced captions, transitions and a custom color grade.', tools: ['CapCut'], year: '2025', role: 'Video editor', colors: ['#1c1747', '#4b3bff'] },
  { id: 'web-1', title: 'Pineview Dental Website', category: 'Web Development', description: 'Responsive clinic site with online booking form.', details: 'Five-page business site focused on trust and easy booking. Built with React and Tailwind, with a Supabase backend for appointment requests, deployed on Vercel.', tools: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'], year: '2026', role: 'Designer & developer', colors: ['#6dd3c4', '#4b3bff'] },
  { id: 'shop-1', title: 'Glow Skincare Listings', category: 'E-commerce', description: 'Product images and listing copy for 40 SKUs.', details: 'Consistent product visuals, benefit-led titles and banners that raised click-through on the store\'s main marketplace.', tools: ['Canva', 'Figma'], year: '2025', role: 'Content specialist', colors: ['#ff8fc0', '#ffd3a8'] },
  { id: 'brand-2', title: 'Fitlab Social Campaign', category: 'Graphic Design', description: 'A 30-post Instagram system for a gym launch.', details: 'Modular layouts that let the client\'s team post consistently. Included story templates and highlight covers.', tools: ['Canva', 'Figma'], year: '2026', role: 'Graphic designer', colors: ['#ffb347', '#ff8fc0'] },
  { id: 'video-2', title: 'Founder Story Mini-Doc', category: 'Video Editing', description: 'A 2-minute brand story with interviews and b-roll.', details: 'Structured the interview into a clear narrative, added b-roll, subtitles and sound cleanup for web and social cuts.', tools: ['CapCut'], year: '2026', role: 'Editor', colors: ['#1c1747', '#ff8fc0'] },
]

export const skillGroups = [
  { title: 'Creative tools', items: [{ n: 'Canva', l: 95 }, { n: 'Figma', l: 85 }, { n: 'Inkscape', l: 75 }, { n: 'CapCut', l: 90 }] },
  { title: 'Development', items: [{ n: 'React', l: 80 }, { n: 'TypeScript', l: 75 }, { n: 'Vite', l: 80 }, { n: 'Tailwind CSS', l: 90 }, { n: 'Supabase', l: 70 }, { n: 'Vercel', l: 85 }] },
]

export type CertificateCategory = 'Certification' | 'Technical Webinar' | 'Professional Development'
export interface Certificate {
  id: string; title: string; issuer: string; date: string; category: CertificateCategory
  image: string; summary: string; speaker?: string; credentialCode?: string; validUntil?: string
}

export const certifications: Certificate[] = [
  {
    id: 'cert-6',
    title: 'HubSpot Data Integrations Certified',
    issuer: 'HubSpot Academy',
    date: 'Nov 11, 2026',
    validUntil: 'Dec 11, 2027',
    category: 'Certification',
    image: '/certificates/cert-6-hubspot-data-integrations.png',
    credentialCode: '83d3f94ec36248a7a3df01c90bea2ce4',
    summary: 'Certified in assessing client use cases and data requirements, APIs, CRM objects, data synchronization, and integration planning to build a centralized source of truth.',
  },
  {
    id: 'cert-5',
    title: 'Next-Generation Technology: Exploring AI, IoT, and Emerging Innovations',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Nov 10, 2026',
    speaker: 'Mr. Ryan Jeffrey Ricafort',
    category: 'Technical Webinar',
    image: '/certificates/cert-5-next-gen-tech.jpg',
    summary: 'Explored how Artificial Intelligence and IoT combine to build smart, connected solutions for real-world challenges across business, education, healthcare, and agriculture.',
  },
  {
    id: 'cert-4',
    title: 'Productivity Systems for Busy Professionals: Work Smarter, Manage Better, Achieve More',
    issuer: 'MVConsultancy',
    date: 'Nov 10, 2026',
    speaker: 'Mr. Mikee V. Constantino, MBA, CFMP',
    category: 'Professional Development',
    image: '/certificates/cert-4-productivity-systems.jpg',
    summary: 'Covered structured planning, task prioritization, and disciplined time management systems to deliver consistent results without burnout.',
  },
  {
    id: 'cert-3',
    title: 'Big Data in IoT: Managing Massive Connected Device Data',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Sep 10, 2026',
    speaker: 'Mr. John Bert Villarosa',
    category: 'Technical Webinar',
    image: '/certificates/cert-3-big-data-iot.jpg',
    summary: 'Examined the Five V’s of Big Data, IoT sensor data pipelines, and data privacy compliance under Republic Act No. 10173 (Data Privacy Act of 2012).',
  },
  {
    id: 'cert-2',
    title: 'AI, Data Analytics, and Networking Technology',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Sep 8, 2026',
    speaker: 'Mr. John Maynard Robles',
    category: 'Technical Webinar',
    image: '/certificates/cert-2-ai-data-networking.jpg',
    summary: 'Studied how data analytics organizes information, how AI learns patterns from data, and how networking connects systems to share data reliably.',
  },
  {
    id: 'cert-1',
    title: 'Cybersecurity 101: From Threat Detection and Digital Protection',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'Sep 7, 2026',
    speaker: 'Mr. Ryan Jeffrey Ricafort',
    category: 'Technical Webinar',
    image: '/certificates/cert-1-cybersecurity.jpg',
    summary: 'Focused on the CIA Triad, common threats such as phishing and malware, threat detection basics, and practical habits for digital security.',
  },
]
