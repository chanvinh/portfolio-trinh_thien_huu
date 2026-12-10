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
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
