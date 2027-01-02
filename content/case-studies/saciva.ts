import type { StoryData } from "./story-types";

const D = "/images/case-studies/saciva";
const img = (path: string, w: number, h: number, alt = "") => ({ src: `${D}/${path}`, w, h, alt });

// Copy is the live Saciva case study, unchanged. Only the page design (Discovery Education / SoL style) is new.
const data: StoryData = {
  slug: "saciva",
  title: "Saciva",
  logo: img("sections/logo.png", 88, 120),
  hero: {
    gradient: "linear-gradient(180deg, #e6cdf3 0%, #a77be0 55%, #5b3a9c 100%)",
    image: `${D}/hero/hero-card.png`,
    phones: [img("hero/phone-left.png", 415, 1024), img("hero/phone-center.png", 501, 1024), img("hero/phone-right.png", 416, 1024)],
  },
  description: [
    "Saciva is a <b>student housing marketplace</b>, providing homes, housemates, and essentials, but new <b>users were dropping off before exploring or taking action,</b> making the platform feel empty and limiting activity.",
    "My team and I delivered 9+ recommendations that <b>reduced onboarding time by 62% and enabled first-try feature discovery</b>, improving content discoverability, system clarity, and result relevance to drive adoption and repeat engagement.",
  ],
  meta: [
    { label: "Role", lines: ["Usability Testing, Ideation & Interaction Design"] },
    { label: "Team", lines: ["4 UX Designers,", "1 Design Mentor", "1 Developer", "1 PM"] },
  ],
  jump: { label: "Jump to solution", target: "solution-1" },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "mission", label: "The mission" },
    { id: "problem", label: "Problem" },
    { id: "research", label: "Research" },
    { id: "usability", label: "Usability testing" },
    { id: "mapping", label: "Mapping insights" },
    { id: "insight-1", label: "Key insights" },
    { id: "solution-1", label: "Solutions" },
    { id: "ai-1", label: "AI recommendations" },
    { id: "round-2", label: "Second round" },
    { id: "reflections", label: "Reflections" },
  ],
  blocks: [
    { t: "section", id: "mission", eyebrow: "The mission", heading: "Turning a first-time download into a reason to come back", body: ["Users struggled to find and evaluate relevant options and lacked clear reasons to come back and use the platform again."] },
    { t: "media", items: [img("sections/mission-1.png", 1600, 1284), img("sections/mission-2.png", 1600, 1284)], card: true },
    {
      t: "section", id: "problem", eyebrow: "Problem", heading: "New users were dropping off before discovering anything valuable enough to take action",
      body: [
        "Saciva aims to bring compatible rooms, roommates, and essentials into one platform for students navigating a new city.",
        "A founder-led survey of 250+ students confirmed overwhelming demand: 93% wanted a trusted platform to find housing and roommates, yet new users were still dropping off before taking a single action, <b>limiting Saciva's ability to attract and retain users.</b>",
      ],
    },
    { t: "media", items: [img("sections/problem.png", 1024, 490, "A student who has found a house but still needs a roommate and supplies")] },
    {
      t: "section", id: "research", eyebrow: "Research", heading: "We conducted 8+ usability tests to understand user behavior and decision-making",
      body: ["We knew <i>that</i> something was wrong, but not <i>why.</i> What better way to understand the process (and avoid assumptions!) then to ask the users and observe their interactions in real-time."],
      bulletsLabel: "Goals:", bullets: ["Understand why users drop off after discovery", "Identify what influences users to take action and contribute"],
    },
    { t: "research", people: [img("sections/research-a.png", 1438, 1446), img("sections/research-b.png", 1600, 764)], peopleCaption: "<b>8 real users:</b> 6 Students, 2 Recent Graduates", card: img("sections/research-card.png", 1600, 1284) },
    {
      t: "section", id: "usability", eyebrow: "Usability testing", heading: "Users couldn't discover, evaluate, or trust what was already there",
      body: [
        "Across 8 <b>usability tests</b>, I realized that <b>users struggled to discover, evaluate, and trust what was already there, making them less likely to take action or contribute to the platform.</b>",
        "<b>What was preventing users from taking the next step?</b>",
      ],
    },
    { t: "media", items: [img("sections/usability.png", 1600, 709, "Breakdowns across key tasks")], caption: "Breakdowns across key tasks." },
    {
      t: "section", id: "mapping", eyebrow: "Mapping insights", heading: "Transforming notes into insights",
      body: ["<b>Affinity mapping our research revealed recurring patterns in how users struggled across five key pillars: onboarding, navigation, familiarity, trust, and communication:</b>"],
      bullets: [
        "Onboarding friction slowed users before they could explore the platform",
        "Unclear navigation and entry points made it difficult to discover core features",
        "Weak filtering made it difficult for users to find relevant options",
        "Users struggled to trust listings due to unclear details and missing credibility signals",
        "Marketplace flows lacked structure, making it unclear how to browse or contribute",
      ],
    },
    {
      t: "pair",
      left: { heading: "Marketplace signal repeat usage potential", body: "Interest in Marketplace and roommate features (4/8 each) suggests these areas can support continuous user activity and returning behavior." },
      right: { heading: "Trust directly impacts retention", body: "4/8 users were unsure if they would continue using the app, revealing that a lack of trust and credibility prevented them from committing." },
    },
    { t: "media", items: [img("sections/mapping.png", 1600, 663, "Affinity mapping of research notes")] },
    { t: "northstar", eyebrow: "Our north star guiding principle", text: "Enable users to quickly discover and trust relevant options, so they can take action and contribute to the platform." },

    { t: "section", id: "insight-1", eyebrow: "Key insight 1", heading: "Onboarding friction and unclear navigation made it difficult to discover core features", body: ["Users struggled to answer onboarding questions because location and preference prompts lacked context and felt restrictive, leading to hesitation and a less assured entry."] },
    { t: "media", items: [img("sections/insight-1.png", 1600, 787)], max: 816 },
    {
      t: "section", id: "solution-1", eyebrow: "Solution 1", accent: true, heading: "Simplify location selection and expand preference options to make choices feel easier and more intentional",
      body: [
        "We clarified the purpose of location selection and introduced a more flexible preference model to make onboarding feel intuitive rather than restrictive.",
        "This helps students understand why certain inputs were needed and gives them options that better reflect their real-life habits. It encourages students to complete setup without hesitation.",
      ],
    },
    { t: "phones", videos: [{ src: `${D}/sections/solution-1a.mp4`, frame: img("sections/frame-b.png", 1090, 2558) }, { src: `${D}/sections/solution-1b.mp4`, frame: img("sections/frame-a.png", 1090, 2503) }] },

    { t: "section", id: "insight-2", eyebrow: "Key insight 2", heading: "Unclear navigation made it difficult to discover core features", body: ["A lack of a persistent navigation bar and unclear iconography led to frequent mis-taps and extra effort while moving between core actions.", "The unlabeled future features added to this confusion distracting them from the primary tasks."] },
    { t: "media", items: [img("sections/insight-2.png", 1600, 1529)], max: 1008 },
    { t: "section", id: "solution-2", eyebrow: "Solution 2", accent: true, heading: "Introduce a consistent global nav and group primary features to make them immediately accessible", body: ["We added a global bottom navigation with clear icons so students always know where the core app features live, reducing mis-taps and backtracking between core actions."] },
    { t: "media", items: [img("sections/solution-2.png", 1600, 964)], max: 907 },

    {
      t: "section", id: "insight-3", eyebrow: "Key insight 3", heading: "Users struggled to trust matches due to missing credibility signals and unclear details",
      body: [
        "Profiles had no verification, no history, and no visible reason to trust them.",
        "Room and marketplace listings were missing basic details like lease terms, poster identity, and condition, so students couldn't evaluate fit without leaving the app to verify things on their own.",
      ],
    },
    { t: "media", items: [img("sections/insight-3a.png", 1600, 834), img("sections/insight-3b.png", 1600, 777)], max: 816 },
    {
      t: "section", id: "solution-3", eyebrow: "Solution 3", accent: true, heading: "Add the missing signals: verification, match logic, and listing detail to build trust and reduce hesitation",
      body: [
        "We added verification badges and a compatibility breakdown so students can immediately see which profiles are real and why someone is a good match, not just that they are one.",
        "For listings, we surfaced the most relevant details up front and added dedicated detail pages, so students can assess fit without guessing and wishlists so they can save what looks promising and come back when they're ready.",
      ],
    },
    { t: "media", items: [img("sections/solution-3a.png", 1600, 834), img("sections/solution-3b.png", 1600, 937)], max: 774 },

    { t: "section", id: "insight-4", eyebrow: "Key insight 4", heading: "Marketplace flows lacked structure, making it unclear how to browse or contribute", body: ["Marketplace was hard to browse because buying and selling lived in separate pathways and category-heavy flows often led to empty pages, reducing confidence in its value."] },
    { t: "media", items: [img("sections/insight-4.png", 1600, 1658)], max: 907 },
    { t: "section", id: "solution-4", eyebrow: "Solution 4", accent: true, heading: "Unify marketplace flows to reduce confusion and make it easier for users to browse, list, and take action", body: ["We replaced the split buy/sell pathways with a single entry point and \"Sell a product\" CTA, and shifted focus from category-heavy paths to real inventory first."] },
    { t: "media", items: [img("sections/solution-4.png", 1600, 1082)], max: 927 },

    { t: "section", id: "ai-1", eyebrow: "AI recommendation 1", heading: "Integrate AI assisted search bar that works on top of the existing filters surfacing personalized results so students can spend less time looking and more time acting" },
    { t: "media", items: [img("sections/ai-1.png", 1600, 396)], max: 585 },
    { t: "section", id: "ai-2", eyebrow: "AI recommendation 2", heading: "Allow users to save searches and use AI to surface relevant results and timely alerts, making discovery faster and encouraging repeat engagement" },
    { t: "media", items: [img("sections/ai-2.png", 1600, 851)], max: 927 },

    { t: "section", id: "round-2", eyebrow: "Second round of user testing", heading: "How users responded to the redesign", body: ["After ideating many wireframes, I consolidated our recommendations into a final prototype, for testing with 4 users."] },
    // TODO(Harshita): drop the compressed prototype video at /videos/case-studies/saciva/round-2.mp4 and set `src` below.
    { t: "video", w: 183, h: 391, caption: "Final Prototype, made with Figma Make & Vercel v0" },
    { t: "note", body: "Overall, user responses suggest that the redesign has strong potential to reduce time to complete key tasks and improve feature discoverability." },
    {
      t: "stats",
      items: [
        { n: "~62%", label: "Reduction in time to complete onboarding" },
        { n: "3/4", label: "Found how to sell on first try and used product pages to evaluate listings" },
        { n: "All 4", label: "understood how the compatibility percentage was derived" },
      ],
    },
    { t: "section", id: "reflections", eyebrow: "Reflections", body: ["<b>Technical constraints are design constraints.</b> Not every feature was feasible in 4 months. Learning to scope, prioritize, and design for future extensibility was as important as the pixels."] },
    { t: "gallery", slides: [img("carousel/slide-1.jpg", 1600, 1478, "The team"), img("carousel/slide-2.png", 1600, 921, "A research readout"), img("carousel/phones.png", 1600, 987, "Affinity notes")] },
  ],
  next: {
    href: "/soakmaster",
    heading: "Psst, you've reached the end… how about another story?",
    image: img("next-story.png", 1600, 821),
    title: "Driving team productivity with a dashboard that cut soak test time by 81%",
    tags: "Product Strategy/Enterprise Product",
  },
};

export default data;
