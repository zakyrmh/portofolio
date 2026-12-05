import type { ImageMetadata } from 'astro';

export type Locale = 'id' | 'en';
export type Localized = Record<Locale, string>;
type Portrait = { src: ImageMetadata; alt: Localized };

export const sectionIds = [
  'hero', 'about', 'skills', 'experience', 'education', 'projects', 'achievements', 'contact',
] as const;

export const profile = {
  name: 'Zaky Ramadhan',
  portrait: undefined as Portrait | undefined,
  approvedForRelease: true,
  // Set only after the owner confirms the public address.
  email: '',
  socials: [
    { label: 'GitHub', url: 'https://github.com/zakyrmh' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/zakyramadhan06/' },
  ],
  headline: { id: 'Pengembang Full-Stack & AI', en: 'Full-Stack & AI Developer' },
  summary: {
    id: 'Saya membangun aplikasi web, mengintegrasikan model AI, dan mengerjakan proyek robotika bersama tim.',
    en: 'I build web applications, integrate AI models, and work with teams on robotics projects.',
  },
  about: {
    id: 'Saya belajar Teknologi Rekayasa Perangkat Lunak di Politeknik Negeri Padang. Pekerjaan saya mencakup pengembangan aplikasi web, penerapan model machine learning, dan pemrograman robot di UKM Robotik PNP.',
    en: 'I study Software Engineering Technology at Padang State Polytechnic. My work spans web application development, applied machine learning, and robot programming with the campus robotics club.',
  },
  description: {
    id: 'Portofolio Zaky Ramadhan. Jelajahi proyek pengembangan web, AI terapan, dan robotika.',
    en: 'Zaky Ramadhan’s portfolio. Explore projects in web development, applied AI, and robotics.',
  },
  featuredProject: 'lumiere',
};

export const publicContentReady = profile.approvedForRelease && Boolean(profile.email);

export const labels = {
  id: {
    sections: { hero: 'Beranda', about: 'Tentang', skills: 'Keahlian', experience: 'Pengalaman', education: 'Pendidikan', projects: 'Proyek', achievements: 'Sertifikat', contact: 'Kontak' },
    nav: 'Navigasi utama', language: 'Bahasa', theme: 'Tema', menu: 'Menu', skip: 'Lewati ke konten',
    light: 'Terang', dark: 'Gelap', system: 'Sistem', current: 'Sekarang',
    projectsAction: 'Lihat proyek', contactAction: 'Hubungi saya', featured: 'Proyek unggulan',
    featuredAction: 'Lihat kontribusi', contribution: 'Kontribusi', repository: 'Repositori', demo: 'Demo',
    projectLink: 'Tentang proyek', verify: 'Verifikasi', certificate: 'Sertifikat', achievement: 'Pencapaian',
    contactText: 'Tertarik berkolaborasi dalam pengembangan web, AI, atau robotika? Mari terhubung.',
  },
  en: {
    sections: { hero: 'Home', about: 'About', skills: 'Skills', experience: 'Experience', education: 'Education', projects: 'Projects', achievements: 'Credentials', contact: 'Contact' },
    nav: 'Main navigation', language: 'Language', theme: 'Theme', menu: 'Menu', skip: 'Skip to content',
    light: 'Light', dark: 'Dark', system: 'System', current: 'Present',
    projectsAction: 'View projects', contactAction: 'Get in touch', featured: 'Featured project',
    featuredAction: 'View contribution', contribution: 'Contribution', repository: 'Repository', demo: 'Demo',
    projectLink: 'About the project', verify: 'Verify', certificate: 'Certificate', achievement: 'Achievement',
    contactText: 'Interested in collaborating on web development, AI, or robotics? Let’s connect.',
  },
};

export function formatDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    month: 'short', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(value));
}

export function formatPeriod(start: string, end: string | undefined, locale: Locale) {
  return `${formatDate(start, locale)} – ${end ? formatDate(end, locale) : labels[locale].current}`;
}
