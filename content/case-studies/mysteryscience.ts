import type { StoryData } from "./story-types";

// Mystery Science accessibility and design system work (Discovery Education). Copy comes from the
// "Discovery Unwrapped" Figma Slides deck (slides 49–73). Image slots are placeholders until the artwork is exported;
// each label names the slide it comes from.
const V = "/videos/case-studies/mysteryscience";
const D = "/images/case-studies/mysteryscience";

const data: StoryData = {
  slug: "mysteryscience",
  title: "Mystery Science",
  hero: {
    gradient: "linear-gradient(180deg, #f3f2ee 0%, #e6e2d6 100%)",
    video: { src: `${V}/mystery-science-promo.mp4`, poster: `${D}/video-poster.jpg`, label: "Mystery Science accessible design system promo film" },
  },
  description: [
    "Mystery Science and Mystery Writing are Discovery Education’s elementary science and writing curricula, aligned to the Next Generation Science Standards. The platform <b>had accessibility gaps against WCAG 2.2 AA,</b> so teachers and students with disabilities faced challenges navigating it, accessing resources and completing everyday tasks.",
    "I worked on <b>addressing accessibility barriers at scale</b> by creating accessible, consistent and reusable design patterns, an initiative associated with <b>$4.78M in potential subscription renewals.</b>",
  ],
  // TODO(Harshita): add the timeline length and the team.
  meta: [
    { label: "Role", lines: ["Product Design Intern"] },
    { label: "Timeline", lines: ["Fall ’26"] },
    { label: "Focus", lines: ["Accessibility (WCAG 2.2 AA)", "Design Systems"] },
  ],
  jump: { label: "Jump to Solution", target: "links" },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "links", label: "Hyperlinks" },
    { id: "controls", label: "Selection controls" },
    { id: "modals", label: "Assessment modal" },
    { id: "login", label: "Login modal" },
    { id: "layouts", label: "Responsive patterns" },
    { id: "resources", label: "Resources" },
  ],
  blocks: [
    {
      t: "section", id: "problem", eyebrow: "Problem", heading: "Mystery Science had accessibility gaps against WCAG 2.2 AA standards",
      body: ["Teachers and students with disabilities faced challenges navigating the platform, accessing resources and completing everyday tasks."],
    },
    { t: "northstar", eyebrow: "Business impact", text: "$4.78M in potential subscription renewals associated with this initiative" },
    { t: "northstar", eyebrow: "The goal", text: "Address accessibility barriers at scale by creating accessible, consistent, and reusable design patterns." },

    // Hyperlinks and tertiary buttons
    {
      t: "section", id: "links", eyebrow: "Key design decision", accent: true, heading: "Standardizing hyperlinks and tertiary buttons",
      body: ["Some hyperlinks resembled regular body text, and links without underlines relied solely on color to indicate interactivity."],
      bulletsLabel: "After:",
      bullets: ["Simplified color variations remove redundant styles for a predictable hyperlink treatment", "Consistent underlining, so links never rely on color alone"],
    },
    { t: "slots", items: [{ label: "Before: hyperlink variations (slide 54)", w: 4, h: 3 }, { label: "After: simplified, underlined hyperlinks (slide 54)", w: 4, h: 3 }] },
    { t: "northstar", eyebrow: "Across the pricing, lesson, home and unit pages", text: "Can we consolidate tertiary buttons into a single style?" },
    { t: "section", heading: "An underlined tertiary button variant with clear usage guidelines", eyebrow: "Solution", body: ["I introduced an underlined tertiary button variant and defined clear usage guidelines for both variations."] },
    { t: "slots", items: [{ label: "Tertiary buttons across pages (slides 55–57)", w: 16, h: 9 }] },

    // Checkboxes and radios
    {
      t: "section", id: "controls", eyebrow: "Key design decision", accent: true, heading: "Addressing accessibility and usability gaps in checkboxes and radio buttons",
      bulletsLabel: "Before:",
      bullets: [
        "Small clickable areas made selection controls harder to use, particularly for users with limited motor precision",
        "Control boundaries had less than 3:1 contrast against Sand and White backgrounds",
        "Filled checkboxes were difficult to distinguish",
        "Errors were communicated through red alone, without explaining what went wrong",
      ],
    },
    {
      t: "section", eyebrow: "After",
      bullets: [
        "Expanded interaction targets to 24 × 24 px without enlarging the visible control, making selection easier and reducing accidental clicks",
        "Improved color contrast for better visibility",
        "Distinct selection indicators using a checkmark",
        "Descriptive error messages beyond color alone",
      ],
    },
    { t: "slots", items: [{ label: "Before: checkboxes and radios (slide 58)", w: 4, h: 3 }, { label: "After: checkboxes and radios (slide 59)", w: 4, h: 3 }] },

    // Assessment modal
    {
      t: "section", id: "modals", eyebrow: "Key design decision", accent: true, heading: "Establishing a clearer action hierarchy in assessment modals",
      bullets: [
        "Outdated messaging: Google Forms were still introduced as a new feature, despite becoming an established option",
        "Unclear content hierarchy: unit and lesson assessments lacked clear visual separation",
        "Competing primary actions: multiple prominent buttons made it hard for teachers to know where to start",
      ],
    },
    { t: "slots", items: [{ label: "Before: assessment modal (slide 60)", w: 16, h: 9 }] },
    { t: "northstar", eyebrow: "How might we", text: "How might we make all assessment options discoverable without overwhelming teachers or distracting them from their primary task?" },
    {
      t: "section", eyebrow: "Exploration", heading: "Looking beyond button styles to improve information hierarchy",
      body: [
        "I started from three questions: what is the teacher’s primary goal when opening this modal, are Google Forms still a feature we need to promote, and what is the one primary action we want to promote?",
        "Repeated primary buttons created visual competition, chips are typically used for filtering rather than accessing assessments, and secondary buttons were rarely used across the product, so I kept existing button patterns rather than introducing a new style.",
      ],
      bulletsLabel: "After:",
      bullets: [
        "Repositioned digital assessments: Google Forms moved to the bottom to prioritize core assessment actions",
        "Clearer content hierarchy: subheadings for unit, lesson and digital assessments",
        "Simplified copy: only essential information, for better scannability",
      ],
    },
    { t: "slots", items: [{ label: "Explorations (slide 63)", w: 4, h: 3 }, { label: "After: assessment modal (slide 64)", w: 4, h: 3 }] },

    // Login modal
    {
      t: "section", id: "login", eyebrow: "Key design decision", accent: true, heading: "Migrating the login modal and refining its interaction patterns",
      body: ["Password recovery was visually disconnected from the password field, login, signup and password recovery had equal visual emphasis, and signup competed with the login action."],
      bulletsLabel: "After:",
      bullets: [
        "Clear action hierarchy: a full-width login button emphasizes the primary action",
        "Contextual recovery: password recovery sits directly below login",
        "Distinct signup path: signup moved above the form for users without an account",
      ],
    },
    { t: "slots", items: [{ label: "Before: login modal (slide 65)", w: 4, h: 3 }, { label: "After: login modal (slide 66)", w: 4, h: 3 }] },

    // Responsive patterns
    {
      t: "section", id: "layouts", eyebrow: "Key design decision", accent: true, heading: "Building reusable patterns for responsive page design",
      body: ["The aim was to enable developers to build new pages using predefined, responsive layouts."],
      bullets: [
        "Simplifying component architecture: reduced unnecessary variants using configurable properties, making components easier to use and maintain",
        "Fixing responsive behavior: resolved components breaking across screen sizes by addressing their underlying layout properties",
        "Refined component sizing so image-text blocks fit narrower containers while keeping the relationship between image and text",
      ],
    },
    { t: "northstar", eyebrow: "Variants: 22 → 14", text: "Reduce the effort required to find, configure and maintain components." },
    { t: "slots", items: [{ label: "Before / after responsive components (slide 69)", w: 16, h: 9 }, { label: "Image-text block sizing (slide 71)", w: 16, h: 9 }] },

    // Resources
    {
      t: "section", id: "resources", eyebrow: "Key design decision", accent: true, heading: "Unifying the Mystery Science and Mystery Writing resources experience",
      bulletsLabel: "Before:",
      bullets: [
        "Fragmented navigation: resources lived on separate product websites",
        "Inconsistent page headers: Science lacked an overarching Resources heading, while Writing used a large image banner",
        "Resource links closely resembled regular text",
        "A single column of resources created excessive scrolling and unused horizontal space",
      ],
    },
    {
      t: "section", eyebrow: "After",
      bullets: [
        "Consistent content hierarchy: standardized headings, category labels and resource link treatments across both subjects",
        "Single resource destination: both products’ resources in one place",
        "Accessible navigation: switch between Science and Writing with clear selected tab indicators",
      ],
    },
    { t: "slots", items: [{ label: "Before: resources pages (slide 72)", w: 4, h: 3 }, { label: "After: unified resources (slide 73)", w: 4, h: 3 }] },
  ],
  next: {
    href: "/soldesignsystem",
    heading: "Psst, you've reached the end…how about another story?",
    image: { src: `${D}/video-poster.jpg`, w: 1600, h: 900 },
    title: "",
    tags: "",
  },
};

export default data;
