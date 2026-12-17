/** Zoomed view into one region of an artwork, done with CSS only (the file is never altered). */
export interface ImageCrop {
  /** Focus point, in % of the image (0–100). */
  x: number;
  y: number;
  /** 1 = no zoom. */
  zoom: number;
}

export interface PortfolioImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  crop?: ImageCrop;
}

export interface ProcessStep {
  title: string;
  text: string;
}

export interface Swatch {
  name: string;
  hex: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  client: string;
  year: string;
  summary: string;
  cover: PortfolioImage;
  overview: string[];
  objectives: string[];
  concept: string[];
  palette: Swatch[];
  conceptImages: PortfolioImage[];
  process: ProcessStep[];
  processImages: PortfolioImage[];
  finalNote: string;
  tools: string[];
  /** Optional storytelling sequence (e.g. picture-book spreads), shown in order with a short narration each. */
  story?: { image: PortfolioImage; text: string }[];
}

export type GalleryCategory =
  | "Posters"
  | "Branding"
  | "Illustrations"
  | "Marketing materials"
  | "Experiments";

export interface GalleryItem {
  title: string;
  category: GalleryCategory;
  year: string;
  image: PortfolioImage;
}

export interface Profile {
  name: string;
  nativeName: string;
  dateOfBirth: string;
  location: string;
  email: string;
  phone: string;
  application: {
    university: string;
    department: string;
    program: string;
  };
  intro: string[];
  certificates: { title: string; issuer: string; date: string; text: string; image: string; pdf: string }[];
  interests: string[];
  philosophy: string;
  experience: Experience[];
  education: { period: string; title: string; place: string; text: string }[];
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  place: string;
  points: string[];
  /** Why this experience matters for commercial design. */
  relevance: string;
}
