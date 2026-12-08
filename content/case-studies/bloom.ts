// Content for the Bloom case study (app/bloom), from Harshita's "Case Study - Emotional Design" Figma frame.
// Layout lives in components/case-study/bloom/BloomCaseStudy.tsx.

export const D = "/images/case-studies/bloom";
export const F = `${D}/figma`;

export const nav = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "opportunity", label: "Opportunity" },
  { id: "difference", label: "What difference did we make?" },
  { id: "tldr", label: "TL;DR" },
  { id: "wear", label: "How Bloom is used" },
  { id: "research", label: "Research" },
  { id: "missing", label: "What was missing" },
  { id: "iterations", label: "Iterations" },
  { id: "reflections", label: "Reflections" },
];

export const overview = {
  title: "Bloom",
  description:
    "A physical-digital charm with a small, playful character that supports reflection and rediscovery after heartbreak. Guided pauses encourage intentional choices, and suggested activities help people explore interests and build a life beyond the relationship.",
  status: "Working Prototype",
  meta: [
    { label: "Role", value: "Product Designer" },
    { label: "Timeline", value: "3 Months" },
    { label: "Team", value: "Self-directed" },
  ],
};

export const problem = {
  heading: "Have you ever felt torn between wanting someone back & knowing you needed to move on?",
  lead: "Turns out you’re not alone...",
  stats: [
    { n: "64M", label: "Americans have experienced intimate partner violence or stalking." },
    { n: "$5.6T", label: "Estimated lifetime costs of intimate partner violence in the US." },
  ],
  after: "Yet, knowing a relationship was harmful doesn’t make it any easier to let go.",
};

// `arrow` matches the hand-drawn arrows in Figma: down for less, up for more.
export const difference = [
  { title: "Mental Health Stigma", body: "Fewer work and school days disrupted by emotional distress.", arrow: "down" as const, tilt: -3.55 },
  { title: "Social Participation", body: "Engagement in social activities and meaningful connections.", arrow: "up" as const, tilt: 5.12 },
  { title: "Productivity Loss", body: "Fewer work and school days disrupted by emotional distress.", arrow: "down" as const, tilt: -4.27 },
];

export const opportunity = "So, how might we help people navigate heartbreak & build healthier coping habits?";

export const tldr = {
  thought: "It's late at night, you're scrolling through old messages, and you find yourself wondering if leaving them was the right decision.",
  intro: "Introducing Bloom",
  grounding: "A physical-digital companion grounded in Dialectical Behavior Therapy (DBT) that encourages mindful pauses, intentional choices, and self-discovery. With Bloom, support is just a tap away!",
};

export const solutionCaptions = {
  banner: "Guided breathing and reflection help users pause and make intentional choices.",
};

// "How can Bloom be used?": the three wearable mockups from slide 19 of the Bloom deck (Figma Slides).
export const wear = {
  heading: "A wearable charm with a friendly, approachable character that makes emotional support feel accessible, inviting, and less intimidating in everyday moments.",
  items: [
    { src: `${D}/wear/bag-charm.png`, w: 347, h: 464, label: "On a bag", alt: "Bloom as a round charm clipped to a brown leather handbag, its screen showing the blue Bloom character saying Hi, I'm Bloom." },
    { src: `${D}/wear/necklace.png`, w: 348, h: 466, label: "As a necklace", alt: "Bloom as a round pendant on a silver chain, worn over a grey V-neck top." },
    { src: `${D}/wear/watch.png`, w: 350, h: 468, label: "On the wrist", alt: "Bloom as a round watch face on a cream leather strap, the character waving hello." },
  ],
  quotes: ["“The mascot is good, easily trustable so people can talk to it.”", "“I love the vibe, it's very calming and friendly.”"],
};

export const research = {
  notes: [
    { title: "Digital platforms make it harder to move on", body: "Old conversations, shared memories and social updates can trigger emotions that pull people back into the past." },
    { title: "Recovery is not linear", body: "People experience shifting emotions of relief, loneliness, uncertainty and longing, even months after a breakup." },
    { title: "People hesitate to seek support repeatedly", body: "Over time, reaching out to friends or therapists can feel burdensome, especially when people fear being judged or overwhelming others." },
  ],
  methods: "Interviews / Surveys / Secondary research via articles, other media",
};

export const missing = [
  { title: "Digital boundaries (blocking, muting, no-contact tools)", gap: "Removing access doesn’t remove temptation.", visual: "blocker" as const },
  { title: "Structured breakup recovery apps", gap: "Limited support for changing emotional needs.", visual: "apps" as const },
  { title: "AI-based emotional support", gap: "Reassurance without fostering emotional independence.", visual: "ai" as const },
];

// A round-screen mockup, rendered in code (components/case-study/bloom/CharmScreen.tsx).
export type Screen = {
  question: string;
  accent?: string;
  buttons: { label: string; icon?: "send" | "wind" | "leaf"; kind: "primary" | "secondary" | "tertiary" }[];
};

const threePaths: Screen = {
  question: "What would you like to do?",
  buttons: [
    { label: "Having second thoughts", icon: "send", kind: "secondary" },
    { label: "Need to clear my head", icon: "wind", kind: "secondary" },
    { label: "Looking for a distraction", icon: "leaf", kind: "secondary" },
  ],
};

// Each iteration shows the before/after screen recordings from the "Key Iterations" slides of the Bloom deck.
// Until a recording is in public/videos/case-studies/bloom/iterations/, `video` stays null and the code-drawn
// CharmScreen stands in for it.
type IterationVideo = { before: string; after: string } | null;
export const V = "/videos/case-studies/bloom/iterations";
export const iterations = [
  {
    id: "good-friction",
    title: "Introducing good friction",
    callout: null,
    quotes: ["“Sometimes I don't even know what I want to say. I just want to feel less lonely.”", "“Whenever I miss them, I usually put on a show or make plans with friends. It helps me get out of my own head.”"],
    before: { question: "What would you like to do?", buttons: [{ label: "Reach Out", icon: "send", kind: "primary" }, { label: "Wait a Little", kind: "secondary" }, { label: "Something Else", kind: "tertiary" }] } as Screen,
    after: threePaths,
    video: null as IterationVideo, // `${V}/good-friction-before.mp4`, `${V}/good-friction-after.mp4`
    problem: "Reaching out was the first and most prominent option, making it the easiest action to take.",
    change: "I reversed the interaction hierarchy, making alternative activities easier to discover and reaching out a more deliberate choice without limiting user agency.",
  },
  {
    id: "check-in-fatigue",
    title: "Reducing check-in fatigue",
    callout: { text: "5/6 users skipped every check-in after the first one." },
    quotes: null,
    before: { question: "How are you feeling now? Where do you notice it?", buttons: [{ label: "Pick What Fits", kind: "primary" }, { label: "Skip", kind: "tertiary" }] } as Screen,
    after: { question: "Feeling a little lighter?", buttons: [{ label: "A Little", kind: "secondary" }, { label: "Not Really", kind: "secondary" }] } as Screen,
    video: null as IterationVideo, // `${V}/check-in-before.mp4`, `${V}/check-in-after.mp4`
    problem: "Users were presented with the same emotional check-in after each interaction, making reflection feel repetitive.",
    change: "I introduced micro check-ins and gentle variability, reducing the effort required to reflect and varying prompts to accommodate different emotional states.",
  },
  {
    id: "ai-dependence",
    title: "Reducing dependence on AI",
    callout: {
      text: "A study of 981 participants found that higher AI chatbot usage was associated with greater emotional dependence.",
      cite: { label: "(Fang et al., 2025)", href: "https://arxiv.org/abs/2503.17473" },
    },
    quotes: ["“What do I do when something happens that brings back bitter memories?”", "“It's showing my constant patterns, where I would use Bloom and what's helped me in those times.”"],
    before: { question: "I think you should talk to them. Want help with what to say?", buttons: [{ label: "Show Me", kind: "primary" }, { label: "Not Now", kind: "tertiary" }] } as Screen,
    after: { question: "Old photos came up 3 times, mostly late at night.", accent: "Notice a pattern?", buttons: [{ label: "Explore More", kind: "secondary" }, { label: "Leave It Here", kind: "secondary" }] } as Screen,
    video: null as IterationVideo, // `${V}/ai-before.mp4`, `${V}/ai-after.mp4`
    problem: "Explored Bloom as an AI companion that provided personalized emotional support, reassurance, and advice.",
    change: "Designed Bloom to build self-awareness by helping users identify emotional triggers, recognize patterns, and understand what helps them feel better.",
  },
];

export const reflections = [
  { lead: "The 412-pixel canvas forced decisions a desktop screen lets you defer.", rest: "I had to choose what mattered in each moment and let the rest wait." },
  { lead: "Good design doesn’t always mean making every action effortless.", rest: "Sometimes, it means encouraging someone to consider a different path while keeping the choice theirs." },
  { lead: "Affective personas reminded me that everyone feels differently.", rest: "I learned that the same experience can feel different for everyone, so the design needed to leave room for different emotions and needs." },
];

export const next = {
  href: "/soakmaster",
  heading: "Psst, you've reached the end…how about another story?",
  image: { src: "/images/case-studies/saciva/next-story.png", w: 1600, h: 821 },
  title: "Driving team productivity with a dashboard that cut soak test time by 81%",
  tags: "Product Strategy/Enterprise Product",
};
