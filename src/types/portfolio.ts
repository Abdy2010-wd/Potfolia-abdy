export type ProjectCategory = 'Web Apps' | 'Mobile & UI' | 'Tools';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  imageUrl?: string;
  visualVariant?: 'terminal' | 'design-system' | 'recycling';
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  isCustom?: boolean;
}

export type PhotoCategory = 'Portraits' | 'Community' | 'Landscapes' | 'Street';

export interface PhotoExif {
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  category: PhotoCategory;
  location: string;
  date: string;
  caption: string;
  imageUrl: string;
  orientation: 'landscape' | 'portrait' | 'wide';
  exif: PhotoExif;
  isCustom?: boolean;
}

export interface ProfileInfo {
  wordmark: string;
  fullName: string;
  headline: string;
  lead: string;
  school: string;
  grade: string;
  location: string;
  focus: string;
  portraitUrl: string;
  portraitCaption: string;
  aboutParagraphs: string[];
  email: string;
  github: string;
  githubUsername: string;
  telegram: string;
  instagram: string;
}
