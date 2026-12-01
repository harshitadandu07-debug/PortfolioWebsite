import type { BloomIconName } from "@/components/icons/BloomIcons";

// Content for the Bloom case study (app/bloom). Layout lives in components/case-study/bloom/BloomCaseStudy.tsx.
// Text fields accept simple inline HTML (<b>, <i>).

export const D = "/images/case-studies/bloom";
export const img = (file: string, w: number, h: number, alt: string) => ({ src: `${D}/${file}`, w, h, alt });
export type BloomImg = ReturnType<typeof img>;

export const nav = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "people", label: "Who it's for" },
  { id: "audit", label: "Where apps fall short" },
  { id: "principles", label: "Design principles" },
  { id: "meet-bloom", label: "Meet Bloom" },
  { id: "round-screen", label: "Designing for a circle" },
  { id: "flows", label: "The flows" },
  { id: "patterns", label: "Noticing patterns" },
  { id: "iterations", label: "Iterations" },
  { id: "film", label: "Concept film" },
  { id: "reflections", label: "Reflections" },
];

// TODO(Harshita): confirm role, timeline and team; these were inferred from the Figma file.
export const meta: { label: string; icon: BloomIconName; lines: string[] }[] = [
  { label: "Role", icon: "sparkle", lines: ["Product designer: research, interaction design, character, motion and prototyping"] },
  { label: "Platform", icon: "charm", lines: ["412 px round-screen charm", "Web prototype for testing"] },
  { label: "Timeline", icon: "checkIn", lines: ["Fall 2026"] },
  { label: "Focus", icon: "heartMend", lines: ["Emotional wellbeing", "Character-led interaction"] },
];

export const tldr: { label: string; icon: BloomIconName; body: string }[] = [
  {
    label: "Problem",
    icon: "phoneUrge",
    body: "After a breakup, the person you're moving on from is still one tap away, and the urge to reach out usually wins before you've had a chance to think.",
  },
  {
    label: "Solution",
    icon: "charm",
    body: "Bloom, a round-screen companion you tap when the urge hits. It guides a short STOP pause, then offers three equally weighted paths so the choice stays yours.",
  },
  {
    label: "Delivered",
    icon: "sparkle",
    body: "10 end-to-end flows, 25 character states across the STOP journey, an onboarding storyboard, a web prototype to test Bloom's personality, and a concept film.",
  },
];

// TODO(Harshita): add the source for these figures (they come from the research behind the concept film).
export const stats = [
  { n: "3 in 4", label: "American adults have experienced being broken up with" },
  { n: "43%+", label: "of breakups studied led to a significant decline in well-being" },
];

export const personas = [
  {
    name: "Maya",
    context: "Recovering from an emotionally abusive relationship",
    quote: "I know leaving was the right decision, but I still miss them.",
    image: img("persona-maya.png", 1480, 840, "Persona card for Maya, 25: recently left an emotionally abusive relationship. Pain points: urge to reconnect, re-reading old messages, self-doubt, loneliness. Core need: emotional clarity and validation without judgment."),
  },
  {
    name: "Alex",
    context: "Ending a live-in relationship",
    quote: "We broke up, but everything around me still reminds me of us.",
    image: img("persona-alex.png", 1600, 800, "Persona card for Alex, 28: separated after four years but still sharing an apartment until the lease ends. Pain points: constant reminders, lack of privacy, feeling stuck. Core need: personal space and emotional boundaries."),
  },
];

export const behaviours: { icon: BloomIconName; label: string }[] = [
  { icon: "chat", label: "Re-reading old messages" },
  { icon: "phoneUrge", label: "Checking their social media" },
  { icon: "heartMend", label: "Seeking reassurance" },
  { icon: "moon", label: "Spiralling late at night" },
];

export const audit: { icon: BloomIconName; title: string; problem: string; idea: string; image: BloomImg }[] = [
  {
    icon: "flame",
    title: "Streaks",
    problem: "Streak reminders create urgency, so people feel pressure to keep interacting even when they want distance.",
    idea: "Let people pause streak reminders without ending the streak.",
    image: img("snap-streak.png", 436, 926, "Snapchat chat list with a streak about to expire and a Restore button highlighted"),
  },
  {
    icon: "pin",
    title: "Location",
    problem: "Having someone's location a tap away makes it easy to keep checking, even when it only creates more anxiety.",
    idea: "Instead of hiding someone indefinitely, take a break from their location for 7 or 30 days.",
    image: img("snap-location.png", 440, 924, "Snapchat map showing a friend's live location highlighted"),
  },
  {
    icon: "memory",
    title: "Memories",
    problem: "Flashbacks assume memories are happy. After a breakup, an unexpected reminder can bring up feelings people weren't ready for.",
    idea: "After dismissing one memory, hide others from the same period without deleting them.",
    image: img("snap-memories.png", 436, 928, "Snapchat Memories showing two Friend Flashback cards"),
  },
];

export const principles: { icon: BloomIconName; title: string; body: string }[] = [
  { icon: "paths", title: "Offer, never nudge", body: "Every choice shares one button style, so staying with today is just as valid as reaching out." },
  { icon: "breath", title: "Breathing is offered, not required", body: "Two equal ways in: breathe first, or go straight to talking about what's going on." },
  { icon: "shieldHeart", title: "Remember only with a yes", body: "Bloom keeps an insight only when asked, and can forget it just as easily." },
  { icon: "sparkle", title: "A friend, not a therapist", body: "Warmth and a little humour make a check-in feel like an invitation rather than a form." },
];

export const stop: { letter: string; icon: BloomIconName; title: string; body: string }[] = [
  { letter: "S", icon: "pause", title: "Stop", body: "One tap wakes Bloom. \"Let's pause for a bit.\"" },
  { letter: "T", icon: "breath", title: "Take a breath", body: "Bloom grows as you breathe in and shrinks as you breathe out." },
  { letter: "O", icon: "observe", title: "Observe", body: "One gentle question at a time: what happened, and what you're feeling." },
  { letter: "P", icon: "paths", title: "Proceed mindfully", body: "Pick what would help now. Every option is equally welcome." },
];

export const screenRules: { icon: BloomIconName; rule: string }[] = [
  { icon: "grid", rule: "Everything sits inside a 5.2% safe margin of the circle" },
  { icon: "sparkle", rule: "8 px rhythm: 8 between related lines, 20 from text to actions" },
  { icon: "tap", rule: "62 px tap targets (above the 44 pt minimum)" },
  { icon: "paths", rule: "At most two actions on any screen" },
  { icon: "mic", rule: "Questions open on their choices, with voice, Select and Skip below" },
];

export const paths: { icon: BloomIconName; label: string; title: string; body: string; image: BloomImg; tall?: boolean }[] = [
  {
    icon: "phoneUrge",
    label: "Path A",
    title: "Having second thoughts",
    body: "Bloom helps people see what set the urge off and what they're hoping for, mirrors it back without judging, then lets them decide. If they still reach out, Bloom checks in later to ask how it felt.",
    image: img("flow-reach-out.png", 1762, 2400, "Reach Out flow on the round screen in four stages: observe what set it off, understand the intention, proceed mindfully with Do Something Else or Reach Out Anyway, and a later check-in asking how it felt"),
    tall: true,
  },
  {
    icon: "drift",
    label: "Path B",
    title: "Need to clear my head",
    body: "A short noticing exercise: thoughts drift past as dots on a slow wave. Getting caught up is normal, so Bloom says so and invites you back to noticing.",
    image: img("flow-notice-thoughts.png", 1404, 603, "Three round screens: Notice a thought, Watch thoughts drift by with dots on a wave, and Got caught up? That's okay"),
  },
  {
    icon: "leaf",
    label: "Path C",
    title: "Looking for a distraction",
    body: "Bloom suggests small things drawn from what the person enjoys and what helped before, like making tea or stepping outside, and offers to check in later.",
    image: img("flow-activities.png", 1888, 603, "Four round screens: I've got a few ideas, Make Some Tea, Something Else, and Off you go with Check In Later or No Thanks"),
  },
];

export const iterations: { icon: BloomIconName; before: string; after: string }[] = [
  {
    icon: "tap",
    before: "In early sessions people needed me to explain how to use Bloom; the screens alone didn't give enough context.",
    after: "A guided first meeting: Bloom introduces itself, teaches the tap, and walks through one gentle pause before anything else.",
  },
  {
    icon: "paths",
    before: "A \"Pick What Fits\" button before every question added a step that didn't need to be there.",
    after: "Questions now open straight on their choices, with voice, Select and Skip underneath.",
  },
  {
    icon: "observe",
    before: "It wasn't evident that people could swipe through the options.",
    after: "Position dots under each choice, Bloom reading the option aloud, and a visible row of controls.",
  },
];

export const reflections: { icon: BloomIconName; title: string; body: string }[] = [
  {
    icon: "heartMend",
    title: "Restraint is a feature",
    body: "Designing for vulnerable moments meant removing the streaks, scores and nudges I'd normally reach for to drive engagement. Success is someone putting Bloom down and getting on with their evening.",
  },
  {
    icon: "charm",
    title: "Small screens force honest priorities",
    body: "One question, two actions and one character per screen made every word earn its place, and made the copy as important as the layout.",
  },
  {
    icon: "sparkle",
    title: "Personality earns permission",
    body: "A tool asking how you feel can feel clinical. A small friend asking is an invitation. Getting Bloom's tone right mattered as much as the flows.",
  },
];

export const nextSteps = [
  "Test the full journey with people who are going through a breakup, not only with the personality prototype",
  "Decide the hardware form: a wearable pendant, a desk object, or both",
  "Finalise Bloom's illustration and motion set, including reduced-motion versions",
];
