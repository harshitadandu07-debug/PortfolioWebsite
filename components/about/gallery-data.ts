import type { CSSProperties } from "react";

export type Decoration = { src: string; x: number; y: number; w: number; h: number; rotate?: number; fit?: "cover" | "contain"; layer?: number; crop?: CSSProperties };
type StoryPart = { text: string; blue?: boolean; italic?: boolean };
export type Photo = { n: string; file: string; alt: string; story: string | StoryPart[]; x: number; y: number; w: number; h: number; right?: boolean; crop?: CSSProperties; hoverFrame?: { x: number; y: number; w: number; h: number; rotate?: number; src?: string }; decorations?: Decoration[] };
export const galleryPath = "/images/about/revamp";

const art = (file: string, x: number, y: number, w: number, h: number, rotate = 0, layer = 1, fit: "cover" | "contain" = "cover"): Decoration => ({ src: galleryPath + "/hover/" + file, x, y, w, h, rotate, layer, fit });

// Primary photos retain the original 1440px collage coordinates.
// Reveal layers use offsets relative to their primary photo, not the surrounding grid.
export const photos: Photo[] = [
  { n: "01", file: "01.jpg", alt: "Holding a little dog", x: 298, y: 978, w: 176, h: 234, right: true,
    story: [
      { text: "Harshita means " },
      { text: "'happiness'", blue: true },
      { text: " and I hope to bring a little of that " },
      { text: "into people's everyday lives through thoughtful design.", blue: true },
      { text: "\n& my logo is a duck in a coffee mug. Much like a duck that can walk, swim and fly, " },
      { text: "I love exploring design, technology and art.", blue: true },
      { text: " Coffee is what keeps me going!" },
    ],
    decorations: [{ src: "/icons/logo.svg", x: -35, y: -20, w: 70, h: 72, rotate: -12, fit: "contain", layer: 3 }] },
  { n: "02", file: "02.png", alt: "Looking out at the ocean at sunset", x: 125, y: 1303, w: 173, h: 210, right: true, hoverFrame: { x: 126, y: 0, w: 169, h: 205, rotate: 8.79 },
    story: [
      { text: "I grew up in " },
      { text: "Vizag", blue: true },
      { text: ", a coastal city in India full of art, warmth and stories. I was lucky to be " },
      { text: "surrounded by creativity from a young age.", blue: true },
    ],
    decorations: [art("beach-cameras.jpg", -32, 40, 181.4, 206, -13.4, 3)] },
  { n: "03", file: "04.jpg", alt: "Holding my graduation certificates", x: 520, y: 1253, w: 173, h: 188, crop: { width: "100%", height: "122.58%", top: "-21.44%" },
    story: [
      { text: "Back then, I didn't know a creative career could be possible, and my curiosity about technology led me to " },
      { text: "study computer engineering, where I discovered how much I enjoyed solving problems.", blue: true },
    ],
    decorations: [art("design-sticker.png", 46, -90, 179, 155, 0, 3, "contain"), art("graduate-sticker.png", -77, 83, 147, 182, 0, 3, "contain")] },
  { n: "04", file: "03.jpg", alt: "A wall of photos, art and ivy", x: 636, y: 1506, w: 173, h: 132, right: true,
    story: [
      { text: "During my 2nd yr of engineering, I stumbled upon " },
      { text: "graphic and UX design through college clubs.", blue: true },
      { text: " I finally found something that brought together everything I loved: " },
      { text: "art, technology, people and problem-solving.", blue: true },
    ],
    decorations: [art("painting.jpg", -179, -63, 167, 195), art("wall-painting.png", -336, -197, 324, 122)] },
  { n: "05", file: "05.jpg", alt: "Presenting my work at Pratt", x: 866, y: 1328, w: 174, h: 156.6, crop: { width: "100%", height: "166.67%", top: "-50.79%" },
    story: [
      { text: "I then moved to New York to study my " },
      { text: "master's in design at Pratt.", blue: true },
      { text: " From supporting " },
      { text: "K12 students", blue: true },
      { text: " as a graduate assistant to winning a " },
      { text: "UXathon award", blue: true },
      { text: " and sharing my internship experiences as a " },
      { text: "panelist", blue: true },
      { text: "," },
      { text: " I've grown both as a designer and as a person." },
    ],
    decorations: [art("pratt-panel.png", 186, 30.6, 177, 126), { ...art("uxathon.jpg", 186, -92.4, 178, 111), crop: { width: "104.02%", height: "110.43%", left: "-3.91%", top: "-10.43%" } }] },
  { n: "06", file: "06.png", alt: "A FigJam board with research notes", x: 1120, y: 1376, w: 174, h: 129,
    story: [
      { text: "Lately, I've been spending A LOT of time in " },
      { text: "FigJam", blue: true },
      { text: " 💖. It's where I bring together insights from " },
      { text: "conversations, dig into the context and question things", blue: true },
      { text: " that don't quite add up to " },
      { text: "better understand the product, its users and the problems worth solving.", blue: true },
    ] },
  { n: "07", file: "07.png", alt: "A round wearable prototype with a blue animated character", x: 1008, y: 1061, w: 182, h: 200,
    story: [
      { text: "I've grown to love building " },
      { text: "functional prototypes with Claude Code.", blue: true },
      { text: " It's made it easier to bring my ideas to life and experiment with emerging technologies, including wearables, " },
      { text: "AR and physical-digital experiences.", blue: true },
    ],
    decorations: [art("wearable-experiment.png", 194, -41, 104, 179, 0, 3), art("ar-experiment.png", 194, 150, 101, 165, 0, 4)] },
  { n: "08", file: "08.jpg", alt: "Looking over the New York City skyline", x: 1187, y: 663, w: 172, h: 227, right: true, hoverFrame: { x: 8, y: 15, w: 126, h: 163, rotate: 13.21 },
    story: [
      { text: "Having lived in 5 different cities, I've come to enjoy being the new person." },
      { text: " I love meeting people and learning how their backgrounds shape the way they see the world.", blue: true },
      { text: " Maybe that’s why I love what I do as a designer." },
    ],
    decorations: [{ src: "/images/about/polaroids/hyderabad.jpg", x: -212, y: 14, w: 125, h: 163, rotate: -15.48 }, { ...art("vizag.jpg", -104, 0, 124, 162, 0, 3), crop: { width: "134.05%", height: "133.27%", left: "-20.95%", top: "-33.27%" } }] },
  { n: "09", file: "09.png", alt: "A workout at the gym", x: 877, y: 763, w: 172, h: 230,
    story: [
      { text: "Outside of work, I've been getting into " },
      { text: "strength training", blue: true },
      { text: " with the very realistic goal of becoming a " },
      { text: "Marvel superhero ;)", blue: true },
    ] },
  { n: "10", file: "10.png", alt: "Top 25% new diner in New York badge", x: 520, y: 695, w: 172, h: 243, right: true, crop: { width: "100%", height: "126.36%", top: "-16.14%" },
    story: [
      { text: "I also " },
      { text: "loveee exploring new food spots", blue: true },
      { text: " 🍕, and this year I even made it into the " },
      { text: "top 25% of new diners in NYC", blue: true },
      { text: " xD" },
    ] },
  { n: "11", file: "11.png", alt: "Holding my red Kodak camera", x: 80, y: 790, w: 176, h: 152, right: true,
    story: [
      { text: "I love carrying my Kodak around and capturing little moments that might otherwise go unnoticed 📸. I often " },
      { text: "find inspiration for my designs in the most mundane moments of everyday life.", blue: true },
    ] },
];
