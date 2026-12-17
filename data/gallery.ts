import type { GalleryItem } from "@/types/portfolio";

// Only real, finished artwork belongs here. Add files to /public/images and list them below.
export const gallery: GalleryItem[] = [
  {
    title: "City Games Plus — Promotional Banner",
    category: "Marketing materials",
    year: "2025",
    image: {
      src: "/images/city-games-plus.jpg",
      width: 2400,
      height: 1152,
      alt: "City Games Plus promotional banner with mascot and arcade machines.",
    },
  },
  {
    title: "Character Illustration — Áo Dài Portrait",
    category: "Illustrations",
    year: "2026",
    image: {
      src: "/images/character-games.jpg",
      width: 1448,
      height: 2048,
      alt: "Digital portrait of a young woman in a red áo dài embroidered with lotus flowers, on a pink background from Pinterest.",
    },
  },
  {
    title: "The Secret Garden — Picture Book",
    category: "Illustrations",
    year: "2026",
    image: {
      src: "/images/secret-garden/08.jpg",
      width: 1800,
      height: 1045,
      alt: "Picture-book spread: Mary in a yellow skirt standing at the wooden door of the secret garden.",
    },
  },
];
