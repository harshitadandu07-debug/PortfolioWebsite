// A lighter, fully responsive case-study format (used by Saciva and HPE). The older pixel-canvas format in
// types.ts is kept for SoL and Discovery Education. Text fields take simple inline HTML (<b>, <i>, <br>).
export type Img = { src: string; w: number; h: number; alt?: string };

export type StoryBlock =
  | { t: "section"; id?: string; eyebrow: string; heading?: string; body?: string[]; bullets?: string[]; bulletsLabel?: string; accent?: boolean; center?: boolean }
  | { t: "media"; items: Img[]; caption?: string; max?: number; card?: boolean; callouts?: string[] }
  | { t: "cluster"; w: number; h: number; items: (Img & { x: number; y: number })[]; caption?: string; card?: boolean }
  | { t: "columns"; cols: { id?: string; eyebrow: string; heading: string; body?: string; image?: Img; video?: { src?: string; w: number; h: number }; caption?: string }[] }
  | { t: "pair"; left: { heading: string; body: string }; right: { heading: string; body: string } }
  | { t: "research"; people: Img[]; peopleCaption: string; card: Img }
  | { t: "northstar"; eyebrow: string; text: string }
  | { t: "phones"; videos: { src: string; frame: Img }[] }
  | { t: "video"; src?: string; w: number; h: number; caption?: string; wide?: boolean }
  | { t: "stats"; eyebrow?: string; items: { n: string; label: string }[] }
  | { t: "note"; body: string }
  | { t: "gallery"; slides: Img[]; aspect?: number }
  // Image slots still waiting for artwork: each one shows a labelled grey box at the given aspect ratio (w / h).
  | { t: "slots"; items: { label: string; w: number; h: number }[]; caption?: string };

export type StoryData = {
  slug: string;
  title: string;
  logo?: Img;
  // `video` puts a film in the hero (framed on the gradient) in place of the phones or UI artwork.
  hero: { gradient: string; image?: string; phones?: Img[]; ui?: Img; video?: { src: string; poster?: string; label: string } };
  description: string[];
  meta: { label: string; lines: string[] }[];
  jump: { label: string; target: string };
  nav: { id: string; label: string }[];
  blocks: StoryBlock[];
  next: { href: string; heading: string; image: Img; title: string; tags: string };
};
