export const hero = {
  title: "Hi, I’m Harshita",
  tagline: "I turn data into meaning, tell stories through interfaces, and build systems that scale.",
  talkLink: "Talk to me",
  talkRest: " about anything design, vibe-coding or my go-to coffee order <3",
  linkedin: "https://www.linkedin.com/in/harshita-dandu/",
  email: "mailto:hdandu07@gmail.com",
  school: "MS HCI @ Pratt Institute",
  current: "Currently designing for",
  experience: "3 years of experience designing B2B & B2B2C products",
  prev: "Prev Product Design @ Discovery Ed, HPE",
};

// Filter pills above the project grid. Each lists the cards it shows, in order; the count on a pill is that list's
// length. Slugs are homepage projects (below) or Garden pieces (`gardenCards`). Slugs in `wide` span the whole row
// and play their film (projects with a `video`) or clip (Garden pieces).
export const filters: { label: string; slugs: string[]; wide?: string[] }[] = [
  { label: "All", slugs: ["doodlelearning", "mysteryscience", "targetgauge", "bloom", "soakmaster"], wide: ["targetgauge"] },
  { label: "Product Strategy", slugs: ["doodlelearning", "soakmaster", "targetgauge"], wide: ["targetgauge"] },
  { label: "Design Systems", slugs: ["mysteryscience", "soldesignsystem", "penny"], wide: ["penny"] },
  { label: "Creative Technology", slugs: ["bloom", "upform", "ar-city", "ar-tryon"], wide: ["bloom", "upform"] },
];

export type Project = {
  slug: string;
  href: string;
  title: string;
  tags: string[];
  tagFont: "apfel" | "raleway";
  // The case study's film, played when the card is shown full width.
  video?: { src: string; poster: string; w: number; h: number; alt: string };
};

export const projects: Project[] = [
  {
    // Placeholder for the Discovery Education case study (replaces the UpForm card).
    slug: "doodlelearning",
    href: "/doodlelearning",
    title: "Redesigning the signup journey to drive direct-to-consumer subscription growth",
    tags: ["Product Design", "Growth", "Shipped"],
    tagFont: "apfel",
  },
  {
    slug: "targetgauge",
    href: "/targetgauge",
    title: "Helping children build lasting learning habits with DoodleLearning’s Target Gauge",
    tags: ["Product Design", "Engagement", "EdTech"],
    tagFont: "apfel",
    video: { src: "/videos/case-studies/targetgauge/target-gauge-promo.mp4", poster: "/images/case-studies/targetgauge/video-poster.jpg", w: 1920, h: 1080, alt: "Target Gauge redesign promo film" },
  },
  {
    slug: "mysteryscience",
    href: "/mysteryscience",
    title: "Addressing accessibility barriers at scale with Mystery Science’s design system",
    tags: ["Accessibility", "Design System", "WCAG 2.2"],
    tagFont: "apfel",
  },
  {
    slug: "soldesignsystem",
    href: "/soldesignsystem",
    title: "Reducing Rework and Helping Teams Scale Faster by Building SoL’s First Design System",
    tags: ["Design System", "Dev Handoff", "EdTech"],
    tagFont: "apfel",
  },
  {
    slug: "bloom",
    href: "/bloom",
    title: "Bloom: A physical-digital charm to help navigate heartbreaks",
    tags: ["Interaction Design", "Coded Prototype"],
    tagFont: "apfel",
    video: { src: "/videos/case-studies/bloom/bloom-film-v2.mp4", poster: "/images/case-studies/bloom/film-poster.jpg", w: 1920, h: 1080, alt: "Bloom concept film" },
  },
  {
    slug: "soakmaster",
    href: "/soakmaster",
    title: "SoakMaster - Boosting team productivity with a dashboard that reduced manual effort by 96%",
    tags: ["B2B Enterprise Dashboard", "Shipped"],
    tagFont: "raleway",
  },
];

// Garden pieces that also show up under a filter. They link to their write-up when there is one. `chipOnly` pieces
// show just their tags as chips, with no title, and aren't links.
export type GardenCard = {
  slug: string;
  href: string;
  title: string;
  tags: string[];
  video: { src: string; poster: string; w: number; h: number; alt: string };
  chipOnly?: boolean;
};

export const gardenCards: GardenCard[] = [
  {
    slug: "penny",
    href: "https://medium.com/@harshitadandu07/designing-for-scale-building-for-trust-creating-a-design-system-for-nerdwallet-2aacd68a63ee?sharedUserId=harshitadandu07",
    title: "Penny: A design system for NerdWallet",
    tags: ["Design System", "NerdWallet"],
    video: { src: "/videos/play/penny.mp4", poster: "/videos/play/penny.jpg", w: 1280, h: 720, alt: "Penny design system type scale and components for NerdWallet" },
  },
  {
    slug: "upform",
    href: "/play",
    chipOnly: true,
    title: "Upform: AR gym coach",
    tags: ["AR gym coach"],
    video: { src: "/videos/play/upform.mp4", poster: "/videos/play/upform.jpg", w: 960, h: 540, alt: "Upform AR coach tracking a lateral raise and showing the range of each rep" },
  },
  {
    slug: "ar-tryon",
    href: "/play",
    chipOnly: true,
    title: "AR Fashion Try-on",
    tags: ["AR fashion try-on"],
    video: { src: "/videos/play/stylecast.mp4", poster: "/videos/play/stylecast.jpg", w: 540, h: 910, alt: "Screen recording of an AR fashion try-on" },
  },
  {
    slug: "ar-city",
    href: "/play",
    chipOnly: true,
    title: "AR city exploration concept",
    tags: ["AR city exploration", "UXA-Thon Winner"],
    video: { src: "/videos/play/route-ar.mp4", poster: "/videos/play/route-ar.jpg", w: 540, h: 960, alt: "A phone showing an AR walking-route suggestion" },
  },
];

// Hero testimonials: each one with an `avatar` shows in the avatar row under the hero info lines; hovering an avatar
// shows its quote on top of those lines. Order of the row = `heroTestimonialOrder`.
// Later people in the row sit on top of earlier ones: Lindsay over Madhav over Anusree.
export const heroTestimonialOrder = ["Anusree K Manoj", "Madhav Tankha", "Lindsay Ferris"];
// Photos from the Figma hero that don't have a name and quote yet: they sit at the end of the row without a quote.
// Once a quote is added to `testimonials` (with `avatar`), move the person into `heroTestimonialOrder`.
export const heroAvatarsWithoutQuote: string[] = [];

export const testimonials = [
  {
    name: "A S Maadheswaran",
    role: "Senior Manager | HPE",
    nameWeight: "semibold",
    size: 16,
    quote: [
      "“Harshita is a dedicated young talent who ",
      ["designed and delivered", true],
      " an ",
      ["end-to-end", true],
      " testing automation tool, with thoughtful collaboration and a knack for ",
      ["asking the right questions", true],
      " to drive continuous improvement”",
    ],
  },
  {
    name: "Madhav Tankha",
    avatar: "/images/home/testimonials/madhav.jpg",
    role: "Assistant Director of UX | MoMA",
    nameWeight: "semibold",
    size: 16,
    quote: [
      "“Harshita is a really good designer and researcher, ",
      ["constantly iterating her work with an eye towards perfecting every aspect of it.", true],
      "”",
    ],
  },
  {
    name: "Anusree K Manoj",
    avatar: "/images/home/testimonials/anusree.jpg",
    role: "Software Engineer | HPE",
    nameWeight: "bold",
    size: 18,
    quote: [
      "Harshita is a talented designer with a strong user-centered mindset, ",
      ["blending creativity and analytical thinking", true],
      " while consistently showing ",
      ["professionalism, collaboration, and a genuine eagerness to grow.", true],
    ],
  },
  {
    name: "Lindsay Ferris",
    avatar: "/images/home/testimonials/lindsay.jpg",
    role: "User Researcher | Match Group",
    nameWeight: "semibold",
    size: 16,
    quote: [
      "“Harshita brought ",
      ["enthusiasm, creativity and an open mindset", true],
      " to my class. She challenged herself to ",
      ["design for a holistic user experience", true],
      ", taking into account the physical context. Any team would be lucky to have her!”",
    ],
  },
] as const;

export const contact = {
  title: "Say hello <3",
  subtitle: "Would love to talk projects, collaborations, or anything design!",
};
