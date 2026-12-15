import type { StoryData } from "./story-types";

// Target Gauge: Harshita's second DoodleLearning (Discovery Education) project, the student Target Gauge redesign.
// Copy comes from the "Discovery Unwrapped" Figma Slides deck (slides 20–48) and the outline on the Figma page
// "Case Study- Target Gauge". Image slots are placeholders until the artwork is exported; each label names the
// slide it comes from.
const V = "/videos/case-studies/targetgauge";
const D = "/images/case-studies/targetgauge";

const data: StoryData = {
  slug: "targetgauge",
  title: "Target Gauge",
  hero: {
    gradient: "linear-gradient(180deg, #9cccff 0%, #0075f2 100%)",
    video: { src: `${V}/target-gauge-promo.mp4`, poster: `${D}/video-poster.jpg`, label: "Target Gauge redesign promo film" },
  },
  description: [
    "DoodleLearning is a personalised Math and English platform for children aged 4–14 by Discovery Education. <b>~45% of reported free-trial cancellations were attributed to children not using Doodle enough,</b> so the business needed students to come back consistently.",
    "I discovered the opportunity through a technical audit of the student experience, built the case that the <b>Target Gauge was discouraging engagement</b>, and redesigned it around three key design decisions.",
  ],
  // TODO(Harshita): add the timeline length and the team.
  meta: [
    { label: "Role", lines: ["Product Design Intern"] },
    { label: "Timeline", lines: ["Fall ’26"] },
    { label: "Constraints", lines: ["Limited engineering resources", "Unity → Flutter migration"] },
  ],
  jump: { label: "Jump to Solution", target: "decision-1" },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "background", label: "Background" },
    { id: "audit", label: "Audit" },
    { id: "problem", label: "Problem" },
    { id: "goal", label: "The goal" },
    { id: "decision-1", label: "Decision 01" },
    { id: "decision-2", label: "Decision 02" },
    { id: "decision-3", label: "Decision 03" },
    { id: "reflections", label: "Reflections" },
  ],
  blocks: [
    {
      t: "section", id: "background", eyebrow: "Background", heading: "Why are families leaving Doodle?",
      body: ["Between March 9 and September 6, <b>~45% of reported free-trial cancellations</b> were attributed to children not using Doodle enough."],
    },
    { t: "slots", items: [{ label: "Free-trial cancellation reasons (slide 21)", w: 16, h: 9 }] },

    {
      t: "section", id: "audit", eyebrow: "Technical audit: student experience", heading: "Which features are designed to encourage student engagement?",
      body: ["I audited the student experience and landed on the Target Gauge. Alongside customer support tickets, I sourced concerns from across internal Slack channels to see whether it was motivating children in the way we intended."],
    },
    { t: "slots", items: [{ label: "Student experience audit (slide 22)", w: 16, h: 9 }, { label: "User anecdotes from Slack (slide 23)", w: 16, h: 9 }] },
    { t: "northstar", eyebrow: "The insight", text: "A feature intended to encourage engagement was, in some cases, discouraging it." },

    {
      t: "section", id: "problem", eyebrow: "Student’s problem", heading: "Children struggled to understand their progress and felt discouraged despite putting in effort",
      bullets: ["Struggled to understand their progress", "Felt discouraged despite putting in effort", "Weren’t always being guided toward healthy learning habits"],
    },
    {
      t: "columns",
      cols: [
        { eyebrow: "Business opportunities", heading: "", body: "Increase repeat visits and consistent engagement, support long-term subscription retention, reduce customer support enquiries, and reinforce Doodle’s “little and often” approach." },
        { eyebrow: "Technical constraints", heading: "", body: "Limited engineering resources, an ongoing migration from Unity to Flutter, and cross-functional alignment required for changes to a core student experience." },
      ],
    },
    { t: "northstar", eyebrow: "The goal", text: "Make the gauge easier to understand and help children feel motivated to reach their learning targets." },
    {
      t: "section", id: "goal", eyebrow: "What would success look like",
      bullets: ["Improved comprehension", "Consistent student engagement", "Reduced dependency on internal teams"],
    },
    { t: "slots", items: [{ label: "Sneak peek of the redesigned gauge (slide 27)", w: 16, h: 9 }] },

    // Decision 1
    {
      t: "section", id: "decision-1", eyebrow: "Key design decision 01", accent: true, heading: "Making the target feel achievable",
      body: ["<b>34–38% of active school pupils finish the week below their personal target,</b> and students who consistently remain in red are more likely to disengage."],
    },
    { t: "slots", items: [{ label: "Current gauge stuck in the red (slide 31)", w: 16, h: 9 }, { label: "Teacher and parent feedback (slide 32)", w: 16, h: 9 }] },
    { t: "northstar", eyebrow: "How might we", text: "How might we communicate progress in a way that feels encouraging and makes reaching the green zone feel achievable?" },
    {
      t: "columns",
      cols: [
        { eyebrow: "Option A", heading: "Neutral starting point and adjusted thresholds", body: "Starting at 0 frames the beginning as an opportunity to make progress rather than a state of failure, and the personal target of 50 stars becomes the endpoint rather than the beginning of the green zone. <b>Pro:</b> minimal development effort. <b>Con:</b> limited recognition of achievement and motivation to reach the goal." },
        { eyebrow: "Option B", heading: "Upward trajectory and a neutral palette", body: "An upward curve creates a sense of moving forward, and a single colour replaces the red and amber zones. <b>Con:</b> moving backwards contradicts the sense of forward progression, and removing colour zones loses familiar cues for each stage." },
      ],
    },
    { t: "slots", items: [{ label: "Option A (slide 36)", w: 4, h: 3 }, { label: "Option B (slide 37)", w: 4, h: 3 }] },
    {
      t: "section", eyebrow: "Before / After", heading: "A linear progression with a clear end point",
      bullets: [
        "Linear progression with a clear end point makes progress easier to visualise and the target feel more achievable",
        "Actionable subtitles communicate the stars needed and upcoming rewards",
        "Subtler colour zones reduce the negative emphasis on incomplete progress",
        "Intermediate checkpoints recognise smaller achievements along the way",
      ],
    },
    { t: "slots", items: [{ label: "Before: gauge with unclear endpoint (slide 34)", w: 4, h: 3 }, { label: "After: linear progression (slide 35)", w: 4, h: 3 }] },

    // Decision 2
    {
      t: "section", id: "decision-2", eyebrow: "Key design decision 02", accent: true, heading: "Clarifying the 7-day rolling target",
      body: [
        "Children perceived the red over-usage zone as another milestone to achieve, and struggled to understand why target progress decreased despite consistent learning.",
        "Through conversations with internal teams, I learnt that even they sometimes found it challenging to explain how the Target Gauge works. <b>If even we need time to understand the underlying mechanics, how intuitive is it for a child?</b>",
      ],
    },
    { t: "northstar", eyebrow: "Educational Consultant", text: "“I don't really know how to describe the green zone… I don't really know the language to use or why or how it's been chosen.”" },
    { t: "northstar", eyebrow: "How might we", text: "How might we simplify how we communicate the underlying mechanic and reassure children that their earned stars are never lost?" },
    {
      t: "section", eyebrow: "Iteration", heading: "A day indicator and percentage, which still hid which stars would stop counting",
      body: ["Showing the current day and a percentage helped children gauge how close they were, but they still couldn’t anticipate which stars would leave their target, and the day indicator suggested a fixed weekly cycle rather than a rolling seven-day window."],
    },
    { t: "slots", items: [{ label: "Iteration with day and percentage indicator (slide 43)", w: 16, h: 9 }] },
    {
      t: "section", eyebrow: "Solution", heading: "Show the rolling window, not just the total",
      bullets: [
        "Remove the over-usage zone, but retain the underlying over-usage mechanics",
        "A 7-day activity strip shows the days in the rolling window and the stars earned each day",
        "An animated rolling window visualises days entering and leaving the seven-day window",
        "A lifetime stars badge reassures children that earned stars are never lost",
      ],
    },
    { t: "slots", items: [{ label: "Before: over-usage zone (slide 42)", w: 4, h: 3 }, { label: "After: 7-day activity strip and lifetime stars (slide 42)", w: 4, h: 3 }] },

    // Decision 3
    {
      t: "section", id: "decision-3", eyebrow: "Key design decision 03", accent: true, heading: "Encouraging engagement without encouraging over-usage",
      body: [
        "Educational consultants already encourage 3–5 logins per week rather than one long session, reinforcing Doodle’s “little and often” approach.",
        "But the rolling target rewarded volume: a child who earns 50 stars in one long session loses all of them from their target on day 8, while a child who learns little and often loses only 10.",
      ],
    },
    { t: "slots", items: [{ label: "Child A vs Child B: one long session vs little and often (slide 45)", w: 16, h: 9 }] },
    { t: "northstar", eyebrow: "How might we", text: "How might we reward consistency rather than volume, encouraging children to develop sustainable learning habits?" },
    {
      t: "section", eyebrow: "Solution", heading: "Reward the habit, not the hours",
      bullets: [
        "Weekly streaks reward consistent practice while allowing children to take rest days",
        "Daily stars earned make daily effort visible to encourage repeat practice throughout the week",
        "Longest streak encourages healthy self-competition to beat a personal best",
        "A positive completion state celebrates the recommended daily practice and invites children back another day",
      ],
    },
    { t: "slots", items: [{ label: "Weekly streaks and completion state (slide 47)", w: 16, h: 9 }] },

    {
      t: "section", id: "reflections", eyebrow: "That’s a wrap: if I had more time",
      body: [
        "<b>Validating with students.</b> Evaluate whether the redesigned gauge is easier to understand and encourages healthier learning habits.",
        "<b>Simplifying motivation.</b> Explore how to encourage engagement without relying on multiple competing motivators: streaks, progress zones and rewards.",
        "<b>Rethinking streak savers.</b> Explore how streak savers could protect a child’s sense of progress, beyond preserving their streak.",
      ],
    },
  ],
  next: {
    href: "/mysteryscience",
    heading: "Psst, you've reached the end…how about another story?",
    image: { src: `${D}/video-poster.jpg`, w: 1600, h: 900 },
    title: "",
    tags: "",
  },
};

export default data;
