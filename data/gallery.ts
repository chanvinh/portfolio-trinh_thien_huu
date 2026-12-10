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
];
