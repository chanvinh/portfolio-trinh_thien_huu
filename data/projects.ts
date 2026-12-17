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

const wipArt = {
  src: "/images/character-wip.jpg",
  width: 2048,
  height: 1423,
} as const;

const wipCrop = (alt: string, caption: string, x: number, y: number, zoom: number): PortfolioImage => ({
  ...wipArt,
  alt,
  caption,
  crop: { x, y, zoom },
});

// Picture-book spreads, converted from the original PDFs (public/images/secret-garden/01–12.jpg).
const gardenSpread = (n: number) =>
  ({ src: `/images/secret-garden/${String(n).padStart(2, "0")}.jpg`, width: 1800, height: 1045 }) as const;

const gardenCrop = (n: number, alt: string, caption: string, x: number, y: number, zoom: number): PortfolioImage => ({
  ...gardenSpread(n),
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
    year: "2026",
    summary:
      "A digital portrait celebrating Vietnamese culture through the áo dài — a red dress embroidered with lotus flowers, framed by peach blossoms and a Tết lantern.",
    cover: {
      ...characterArt,
      alt: "Digital portrait of a young woman with long dark-violet hair in a half-up bun with a gold flower hairpin, wearing a red áo dài embroidered with pink and white lotus flowers and green lotus leaves, in front of a soft pink background with a peach blossom branch and a red lantern.",
    },
    overview: [
      "This portrait celebrates Vietnamese culture through the áo dài, a traditional dress. As someone living far from home, I wanted to express nostalgia and pride in my heritage.",
      "The character, her áo dài and every detail on her were drawn by hand. The soft pink background with the peach blossom branch and lantern is an image from Pinterest, chosen after testing several backgrounds.",
    ],
    objectives: [
      "Celebrate Vietnamese culture and the áo dài through a single portrait.",
      "Plan colours in advance with a named palette to keep them consistent.",
      "Rebuild my drawing skills in line art, shading and composition.",
    ],
    concept: [
      "This portrait celebrates Vietnamese culture through the áo dài, a traditional dress.",
      "The red dress embroidered with lotus flowers symbolizes purity and resilience, while the peach blossom branch and lantern in the background refer to Tết, the Vietnamese New Year.",
      "The contrast between the red dress and the green lotus leaves, set against a soft pink background, guides the viewer's eye to the face.",
    ],
    palette: [
      { name: "Hair Violet", hex: "#30263E" },
      { name: "Skin", hex: "#FBE0CF" },
      { name: "Áo Dài Red", hex: "#A23448" },
      { name: "Lotus Pink", hex: "#D55E8A" },
      { name: "Lotus Leaf", hex: "#709C45" },
    ],
    conceptImages: [
      characterCrop("Detail: the character's face with violet eyes and soft blush", "Face — the contrast around it guides the eye here.", 38, 46, 2.4),
      characterCrop("Detail: a pink lotus flower embroidered on the red áo dài", "Lotus — a symbol of purity and resilience.", 26, 93, 2.8),
    ],
    process: [
      {
        title: "Sketch & palette",
        text: "Sketched the pose and áo dài, then built a named colour palette with hex codes (hair, skin, blush, collar, embroidery) to keep the colours consistent.",
      },
      {
        title: "Flat colours",
        text: "Redrew the portrait with clean line art and filled each area with flat colour from the palette.",
      },
      {
        title: "Shading",
        text: "Added soft shading for depth, and layered the hair with dark base tones and light purple highlights.",
      },
      {
        title: "Details & background",
        text: "Painted the lotus embroidery, collar and hairpin, then tested several backgrounds before choosing the final one — a soft pink image from Pinterest.",
      },
      {
        title: "Final adjustments",
        text: "Balanced the red dress against the green lotus leaves and the pink background so the viewer's eye is led to the face.",
      },
    ],
    processImages: [
      wipCrop("Work in progress: the named colour palette and the first full-figure sketch", "Sketch & palette — colours planned and named before painting.", 13, 28, 3.6),
      wipCrop("Work in progress: the portrait with line art and flat colour, before the costume details", "Work in progress — line art and flat colour.", 80, 45, 1.5),
      characterCrop("Detail: the background blossom branch, from a Pinterest image", "Background — image from Pinterest, not drawn by me.", 93, 22, 2.6),
    ],
    finalNote:
      "I had not drawn for a long time before creating this piece. I have no formal art training, so I returned to drawing by practicing on my own. This work helped me rebuild my skills in color planning, composition and digital painting, and I hope to develop them further in a design program. (Background image: Pinterest.)",
    tools: ["Procreate"],
  },
  {
    slug: "the-secret-garden",
    number: "03",
    title: "The Secret Garden",
    category: "Children's Book Illustration",
    client: "Personal project",
    year: "2026",
    summary:
      "An illustrated picture book retelling The Secret Garden — twelve spreads that follow a lonely girl as she brings a locked garden, and herself, back to life.",
    cover: {
      ...gardenSpread(8),
      alt: "Picture-book spread: Mary, a girl with long blonde hair and a yellow skirt, stands in front of an old wooden door in a stone wall, surrounded by green bushes and a stone fountain.",
    },
    overview: [
      "An illustrated picture book that retells The Secret Garden by Frances Hodgson Burnett for young Vietnamese readers. Across twelve double-page spreads, it follows Mary Lennox — a lonely, sour-tempered girl who finds a garden that has been locked for ten years.",
      "By bringing the garden back to life, Mary changes too, and so do the people around her. I painted every spread and placed the Vietnamese text inside each picture so that image and words read together.",
    ],
    objectives: [
      "Retell a classic story through pictures a young reader can follow page by page.",
      "Keep every character recognisable from one spread to the next.",
      "Use colour and light to show Mary's change, from a silent house to a blooming garden.",
    ],
    concept: [
      "The book follows one idea: as the garden comes back to life, so does Mary.",
      "The early spreads are closed-in and heavy — an empty house in India, a dark manor at night. Once Mary finds the key, the pages open up into bright greens, soft sunlight and open sky.",
      "Each spread shows one key moment, with a short block of text placed in the calmest part of the picture so the image and the words never compete.",
    ],
    palette: [
      { name: "Garden Green", hex: "#70A308" },
      { name: "Deep Leaf", hex: "#405C08" },
      { name: "Mary's Yellow", hex: "#F8DD6C" },
      { name: "Garden Door", hex: "#985A3A" },
      { name: "Sky Blue", hex: "#6B91BD" },
    ],
    conceptImages: [
      gardenCrop(8, "Detail: Mary at the wooden door of the secret garden", "The door — the moment the story turns.", 25, 50, 1.6),
      gardenCrop(7, "Detail: the robin and the old golden key in the grass", "The key — found with the help of a friendly robin.", 20, 42, 1.8),
    ],
    process: [
      {
        title: "Story & storyboard",
        text: "Divided the story into twelve key moments and planned each double-page spread: what to show, and where the text would sit.",
      },
      {
        title: "Characters",
        text: "Designed Mary, Martha, Dickon and Colin, keeping hair, faces and clothes the same on every page so the reader always recognises them.",
      },
      {
        title: "Settings & colour",
        text: "Painted each place — the house in India, the manor, the garden — and used colour to set the mood: dark and closed at first, green and bright later.",
      },
      {
        title: "Text & layout",
        text: "Wrote the Vietnamese text and placed it on calm areas of each picture for easy reading.",
      },
    ],
    processImages: [
      gardenCrop(2, "Detail: Mary looking sadly out of a window", "Beginning — Mary alone in an empty house.", 80, 45, 1.8),
      gardenCrop(10, "Detail: Mary meeting Colin in his dark bedroom at night", "Middle — the first meeting with Colin.", 45, 60, 1.4),
      gardenCrop(12, "Detail: the garden in full bloom under a leafy arch", "Ending — the garden in full bloom.", 35, 55, 1.4),
    ],
    finalNote:
      "Twelve spreads take Mary from a forgotten child in an empty house to a girl who has learned to love — and the colours change with her, from closed, heavy rooms to an open, blooming garden.",
    tools: ["Procreate"],
    story: [
      { image: { ...gardenSpread(1), alt: "Spread 1: a baby asleep in a carved cradle on the veranda of a house in India." }, text: "Mary Lennox is born in India. Her father is always busy and often ill; her beautiful mother cares only for parties. From the day she is born, Mary is handed to an Ayah, a nanny, to raise." },
      { image: { ...gardenSpread(2), alt: "Spread 2: Mary, nine years old, looking sadly out of a window framed by a tree." }, text: "At nine, Mary wakes on a hot morning to find her nanny gone. Sickness spreads through the house, and in the panic everyone forgets her. When soldiers finally search the house, Mary learns that her parents have died — she is alone." },
      { image: { ...gardenSpread(3), alt: "Spread 3: Mary with a small suitcase arriving at a stone house in an English village, greeted by a maid." }, text: "Mrs Medlock takes Mary to England to live with her uncle, Mr Craven. They travel by carriage and train through fields, hills and streams to a quiet village, where Mr Craven's great house stands like a castle. There, the maid Martha welcomes her." },
      { image: { ...gardenSpread(4), alt: "Spread 4: Martha and Mary sitting by a warm fireplace in a dark room." }, text: "Martha is a simple maid — warm, honest and direct. Mary is cold to her at first, but as they talk she slowly opens up, and learns that there is a garden that has been locked for ten years." },
      { image: { ...gardenSpread(5), alt: "Spread 5: a brown robin on a branch next to an old golden key." }, text: "A robin, a branch and an old golden key — the first clues that will lead Mary to the hidden garden." },
      { image: { ...gardenSpread(6), alt: "Spread 6: Mary in a yellow skirt walking along a sunny garden path under tall trees." }, text: "The next morning Mary hurries outside to explore, getting to know the plants and animals. She meets a robin that seems unusually friendly — and she is delighted." },
      { image: { ...gardenSpread(7), alt: "Spread 7: the robin beside a golden key in the grass, and a wooden door in an ivy-covered wall." }, text: "Looking for a worm for the robin, Mary finds an old key in the soil. Could it open the locked garden? Her imagination wakes up, and she follows the path until she finds a wooden door hidden in the wall." },
      { image: { ...gardenSpread(8), alt: "Spread 8: Mary standing inside the secret garden in front of its wooden door." }, text: "Mary stands still, filled with a strange joy. The garden feels like her own world — quiet, secret and waiting to be cared for. For the first time she does not feel alone, and she begins to clear the ground and protect every tiny shoot." },
      { image: { ...gardenSpread(9), alt: "Spread 9: Dickon kneeling with a small plant while Mary watches in a green valley." }, text: "Mary visits the garden every day, but she knows little about plants. She meets Dickon, a boy who loves nature, and they become friends at once. He shows her how to recognise shoots, plant, dig and water." },
      { image: { ...gardenSpread(10), alt: "Spread 10: Mary in a nightgown meeting Colin, who lies in a large bed at night." }, text: "One sleepless night, Mary follows the sound of weak crying and finds Colin Craven — a boy with bright, sad eyes. They are wary of each other at first, but soon they are talking like friends." },
      { image: { ...gardenSpread(11), alt: "Spread 11: Mary and Colin side by side on his bed, beside the garden door." }, text: "Mary tells Colin about the locked garden, the robin and the spring flowers; Colin tells her about his lonely days in bed. For the first time he laughs — and a friendship begins to grow, like the green shoots in the garden." },
      { image: { ...gardenSpread(12), alt: "Spread 12: the secret garden in full bloom under a leafy arch, with a path and a bird bath." }, text: "Cared for by Mary and Dickon, the garden blooms — and Colin grows strong enough to stand and walk. When his father returns, he finds his son laughing in the garden. The place once locked away has become a symbol of life, hope and love." },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
