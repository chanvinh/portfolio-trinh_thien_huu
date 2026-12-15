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
  width: 2048,
  height: 1423,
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
      "A digital portrait of a long-haired heroine in a white robe with a crimson embroidered collar — built from a planned colour palette and a reference sketch.",
    cover: {
      ...characterArt,
      alt: "Work-in-progress digital painting in Procreate: a young woman with long dark-violet hair, a white robe and a red embroidered collar, with a colour-palette sheet and reference sketch open beside the canvas.",
    },
    overview: [
      "This is a personal character study painted digitally. The aim was to design a calm, elegant heroine and carry her from a small reference sketch to a full-size coloured portrait.",
      "The screenshot shows the working canvas together with the reference panel, so the colour plan and the original sketch can be seen next to the painting itself.",
    ],
    objectives: [
      "Design a character whose personality reads from face, hair and costume.",
      "Plan colours in advance with a named palette instead of choosing them on the canvas.",
      "Practise clean linework and soft skin shading in a digital workflow.",
    ],
    concept: [
      "The character is quiet but confident: a slight tilt of the head, a direct gaze and loose hair that frames the face.",
      "Deep violet hair and a white robe create strong contrast, while the crimson collar with its floral embroidery adds one warm accent that pulls the eye to the face.",
      "Soft blush and peach skin tones keep the portrait gentle against the cool grey-violet background.",
    ],
    palette: [
      { name: "Midnight Violet", hex: "#40374A" },
      { name: "Porcelain Skin", hex: "#FBE0CF" },
      { name: "Collar Crimson", hex: "#A72A39" },
      { name: "Moon White", hex: "#E4ECF7" },
      { name: "Dusk Grey", hex: "#9092A7" },
    ],
    conceptImages: [
      characterCrop("Detail: the character's face with soft blush and a direct gaze", "Face — expression and soft shading carry the character.", 63, 41, 2.4),
      characterCrop("Detail: the crimson collar with floral embroidery", "Collar — one warm accent that leads the eye to the face.", 73, 57, 3),
    ],
    process: [
      {
        title: "Reference sketch",
        text: "Started with a small full-figure sketch to settle the pose, hairstyle and costume before working at full size.",
      },
      {
        title: "Colour palette",
        text: "Built a named swatch sheet for hair, skin, lips, collar and robe so every colour on the canvas comes from a plan.",
      },
      {
        title: "Linework",
        text: "Redrew the portrait at a larger scale with confident lines, using many thin strokes to give the hair movement and volume.",
      },
      {
        title: "Flat colour & shading",
        text: "Laid in flat colours from the palette, then added blush, lip colour and soft shadows to bring the face to life.",
      },
    ],
    processImages: [
      characterCrop("Detail: the colour-palette sheet with named swatches", "Palette sheet — colours planned and named before painting.", 13, 28, 3.6),
      characterCrop("Detail: the small reference sketch of the full character", "Reference — the first sketch that set the pose and costume.", 31, 27, 3),
      characterCrop("Detail: hair linework with many thin strokes", "Hair — layered strokes give movement and volume.", 93, 58, 2.4),
    ],
    finalNote:
      "The portrait moves from plan to painting in clear steps — sketch, palette, line, colour — and the character's calm personality reads at a glance.",
    tools: ["Procreate"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
