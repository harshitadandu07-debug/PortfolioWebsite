export const hero = {
  title: "Hi, I’m Harshita",
  tagline: "I turn data into meaning, tell stories through interfaces, and build systems that scale.",
  talkLink: "Talk to me",
  talkRest: " about anything design, vibe-coding or my go-to coffee order <3",
  linkedin: "https://www.linkedin.com/in/harshita-dandu/",
  email: "mailto:harshitadandu07@gmail.com",
  school: "MS HCI @ Pratt Institute",
  current: "Currently designing for",
  experience: "3 years of experience designing B2B & B2B2C products",
  prev: "Prev Product Design @ Discovery Ed, HPE",
};

// The filter pills over the project grid. Each lists the cards it shows, in order; the pill's count is that list's length.
export const filters = [
  { id: "all", label: "All", slugs: ["doodlelearning", "targetgauge", "mysteryscience", "soldesignsystem", "bloom", "soakmaster"] },
  { id: "product-strategy", label: "Product Strategy", slugs: ["doodlelearning", "targetgauge", "soakmaster"] },
  { id: "design-systems", label: "Design Systems", slugs: ["mysteryscience", "soldesignsystem", "penny"] },
  { id: "creative-tech", label: "Creative Technology", slugs: ["bloom", "upform", "ar-fashion", "ar-city"] },
] as const;

export type Project = {
  slug: string;
  href: string;
  title: string;
  tags: string[];
  tagFont: "apfel" | "raleway";
  /** Garden pieces have no case study: the card shows this video instead of artwork. */
  media?: { src: string; poster: string; alt: string; portrait?: boolean };
  /** Spans both columns of the grid. */
  wide?: boolean;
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
  },
  {
    slug: "soakmaster",
    href: "/soakmaster",
    title: "SoakMaster - Boosting team productivity with a dashboard that reduced manual effort by 96%",
    tags: ["B2B Enterprise Dashboard", "Shipped"],
    tagFont: "raleway",
  },
];

// Pieces from the Garden that only show up under a filter.
export const gardenProjects: Project[] = [
  {
    slug: "penny",
    href: "https://medium.com/@harshitadandu07/designing-for-scale-building-for-trust-creating-a-design-system-for-nerdwallet-2aacd68a63ee?sharedUserId=harshitadandu07",
    title: "Penny: a design system for NerdWallet",
    tags: ["Design System", "NerdWallet"],
    tagFont: "apfel",
    media: { src: "/videos/play/penny.mp4", poster: "/videos/play/penny.jpg", alt: "Penny design system type scale and components for NerdWallet" },
    wide: true,
  },
  {
    slug: "upform",
    href: "/play",
    title: "Upform: AR gym coach",
    tags: ["AR", "Fitness"],
    tagFont: "apfel",
    media: { src: "/videos/play/upform.mp4", poster: "/videos/play/upform.jpg", alt: "Upform AR coach tracking a lateral raise and showing the range of each rep" },
  },
  {
    slug: "ar-fashion",
    href: "/play",
    title: "AR fashion try-on",
    tags: ["AR", "Fashion"],
    tagFont: "apfel",
    media: { src: "/videos/play/stylecast.mp4", poster: "/videos/play/stylecast.jpg", alt: "Screen recording of an AR fashion try-on", portrait: true },
  },
  {
    slug: "ar-city",
    href: "/play",
    title: "AR city exploration concept",
    tags: ["AR", "UXA-Thon Winning Project"],
    tagFont: "apfel",
    media: { src: "/videos/play/route-ar.mp4", poster: "/videos/play/route-ar.jpg", alt: "A phone showing an AR walking-route suggestion", portrait: true },
  },
];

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
] as const;

export const contact = {
  title: "Say hello <3",
  subtitle: "Would love to talk projects, collaborations, or anything design!",
};
