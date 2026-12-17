import type { PortfolioImage, Project } from "@/types/portfolio";

const cityGamesArt = {
  src: "/images/city-games-plus.jpg",
  width: 2400,
  height: 1152,
} as const;

const cityGamesCrop = (alt: string, caption: string, x: number, y: number, zoom: number): PortfolioImage => ({
  ...cityGamesArt,
  alt,
  caption,
  crop: { x, y, zoom },
});

const characterArt = {
  src: "/images/character-games.jpg",
  width: 1448,
  height: 2048,
} as const;

const characterCrop = (alt: string, caption: string, x: number, y: number, zoom: number): PortfolioImage => ({
  ...characterArt,
  alt,
  caption,
  crop: { x, y, zoom },
});

export const projects: Project[] = [
  {
    slug: "city-games-plus",
    number: "01",
    title: "City Games Plus",
    category: "Marketing & Advertising Design",
    client: "City Games Plus",
    year: "2025",
    summary:
      "A vibrant promotional banner for an arcade and entertainment centre — bright colour, playful type and a mascot that invites everyone to play.",
    cover: {
      ...cityGamesArt,
      alt: "City Games Plus promotional banner: an orange mascot with red headphones runs through an arcade beside the headline “Let’s Play Together”.",
    },
    overview: [
      "City Games Plus is an entertainment and arcade gaming centre located inside a shopping mall. The goal of this project was a promotional banner that makes passers-by stop, smile and walk in.",
      "The design combines bright colours, playful typography, energetic graphic elements and an eye-catching mascot to communicate a fun, exciting and family-friendly gaming experience.",
    ],
    objectives: [
      "Capture customers’ attention in a busy shopping-mall environment.",
      "Communicate a fun, energetic and welcoming atmosphere.",
      "Promote the gaming centre through engaging visual communication.",
    ],
    concept: [
      "The concept is an invitation: “Let’s Play Together”. Everything in the composition supports that one line.",
      "A friendly mascot in mid-stride carries the energy of the piece. The headline sits in a speech-bubble shape so it reads as something the mascot is saying directly to the viewer, while the arcade machines in the background show what is waiting inside.",
      "Warm yellow, signal red and arcade blue were chosen to feel cheerful and to stand out from the neutral surroundings of a mall.",
    ],
    palette: [
      { name: "Sunshine Yellow", hex: "#FCD202" },
      { name: "Signal Red", hex: "#F60500" },
      { name: "Mascot Orange", hex: "#FC7E03" },
      { name: "Arcade Blue", hex: "#0EAFFF" },
      { name: "Deep Navy", hex: "#0A0384" },
    ],
    conceptImages: [
      cityGamesCrop("Detail: the mascot running with raised fist", "The mascot — motion and personality lead the eye.", 55, 35, 1.3),
      cityGamesCrop("Detail: the headline “Let’s Play Together” in a speech-bubble shape", "Headline — the invitation, framed as speech.", 14, 26, 1.35),
    ],
    process: [
      {
        title: "Brief & audience",
        text: "Defined the message — an invitation to play — and the audience: families, teenagers and young adults walking through the mall.",
      },
      {
        title: "Composition",
        text: "Built a left-to-right reading order: headline first, mascot in the centre as the focal point, brand name and arcade machines on the right.",
      },
      {
        title: "Typography & colour",
        text: "Chose bold, rounded display lettering with thick outlines for instant legibility, and a bright yellow–red–blue palette for energy.",
      },
      {
        title: "Details & location",
        text: "Added floating tickets and burst lines for movement, and a clear location bar so customers know exactly where to find the centre.",
      },
    ],
    processImages: [
      cityGamesCrop("Detail: the multi-coloured City Games Plus logotype", "Brand name — playful, multi-coloured lettering.", 100, 0, 1.4),
      cityGamesCrop("Detail: arcade machines Galaxy Hunter and Ticket Monster", "Environment — the arcade machines show what’s inside.", 88, 58, 1.3),
      cityGamesCrop("Detail: the monster-truck ride in the arcade", "Props — the monster-truck ride adds action and scale.", 20, 50, 1.6),
    ],
    finalNote:
      "The final banner reads in three steps — headline, mascot, brand — and communicates the fun of the arcade at a glance.",
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
  },
  {
    slug: "character-illustration",
    number: "02",
    title: "Character Illustration",
    category: "Illustration & Character Design",
    client: "Personal project",
    year: "2025",
    summary:
      "A hand-drawn digital portrait of a young woman in a crimson robe embroidered with lotus flowers — calm, elegant and rooted in traditional Asian motifs.",
    cover: {
      ...characterArt,
      alt: "Digital illustration of a young woman with long dark-violet hair in a half-up bun with a gold flower hairpin, violet eyes and a crimson high-collared robe decorated with pink and white lotus flowers and green lotus leaves, in front of a soft pink background with a blossom branch and a red lantern.",
    },
    overview: [
      "This is a personal character illustration painted digitally. The aim was to design a calm, elegant heroine and take her from a small reference sketch to a finished, fully coloured portrait.",
      "The character, her costume and every detail on her were drawn by hand. The soft pink background with the blossom branch and lantern is a stock image from Pinterest, used to set the mood and placed behind the finished figure.",
    ],
    objectives: [
      "Design a character whose personality reads from her pose, face and costume.",
      "Plan colours in advance with a named palette instead of choosing them on the canvas.",
      "Practise clean linework, soft skin shading and detailed costume decoration.",
    ],
    concept: [
      "The character is quiet and composed: a gentle tilt of the head, half-closed violet eyes and loose hair that frames the face.",
      "Lotus flowers are the main motif. In Asian culture the lotus stands for purity and grace, so pink and white lotuses with large green leaves cover the robe and carry that meaning into the costume.",
      "Deep violet hair against a crimson robe creates strong contrast, while small accents — a gold hairpin with a red flower and a blossom embroidered on the collar — lead the eye back to the face.",
    ],
    palette: [
      { name: "Ink Violet", hex: "#30263E" },
      { name: "Porcelain Skin", hex: "#FBE0CF" },
      { name: "Robe Crimson", hex: "#A23448" },
      { name: "Lotus Pink", hex: "#D55E8A" },
      { name: "Lotus Leaf", hex: "#709C45" },
    ],
    conceptImages: [
      characterCrop("Detail: the character's face with violet eyes and soft blush", "Face — a calm expression and soft shading carry the character.", 38, 46, 2.4),
      characterCrop("Detail: the gold hairpin with a red flower and hanging beads", "Hairpin — a small gold accent that frames the head.", 65, 11, 3),
    ],
    process: [
      {
        title: "Sketch & palette",
        text: "Started with a small full-figure sketch to settle the pose and costume, and built a named swatch sheet so every colour came from a plan.",
      },
      {
        title: "Linework & colour",
        text: "Redrew the portrait at full size with many thin strokes for the hair, then laid in flat colours and added blush and soft shadows to the face.",
      },
      {
        title: "Costume details",
        text: "Painted the lotus flowers and leaves across the robe, the embroidered blossom on the collar and the gold hairpin.",
      },
      {
        title: "Background",
        text: "Placed the finished figure on a soft pink background image from Pinterest, with a blossom branch and lantern that match the robe's colours.",
      },
    ],
    processImages: [
      characterCrop("Detail: the embroidered blossom on the crimson collar", "Collar — a small embroidered blossom on the crimson robe.", 56, 66, 3.4),
      characterCrop("Detail: a pink lotus flower and green lotus leaf on the robe", "Lotus — the main motif, painted across the robe.", 26, 91, 2.6),
      characterCrop("Detail: the background blossom branch, from a Pinterest image", "Background — stock image from Pinterest, not drawn by me.", 93, 22, 2.6),
    ],
    finalNote:
      "The finished portrait moves from plan to painting in clear steps — sketch, palette, line, colour, costume — and the character's calm personality reads at a glance. Background image: Pinterest.",
    tools: ["Procreate"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
