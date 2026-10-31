import type { StoryData } from "./story-types";

const D = "/images/case-studies/soakmaster";
const img = (path: string, w: number, h: number, alt = "") => ({ src: `${D}/${path}`, w, h, alt });

// Copy is the live HPE / SoakMaster case study, unchanged. Only the page design (Discovery Education / SoL style) is new.
const data: StoryData = {
  slug: "soakmaster",
  title: "Hewlett Packard Enterprises",
  logo: img("sections/logo.png", 527, 179),
  hero: {
    gradient: "linear-gradient(180deg, #cdd1f7 0%, #8d93d8 50%, #2b2f66 100%)",
    ui: img("hero/hero-ui.png", 1440, 1653, "The SoakMaster dashboard"),
  },
  description: [
    "HPE Aruba Networking ships enterprise switches to 100K+ global customers. Before release, QA engineers spent <b>2+ hrs daily</b> setting up stress tests instead of analyzing results.",
    "I led the end-to-end design, working closely with engineers to ship a production-ready dashboard <b>now used by 40+ QA engineers, reducing manual effort by 96%.</b>",
  ],
  meta: [
    { label: "Role", lines: ["Product Strategy,", "UX Research & Design,", "Full-Stack Development"] },
    { label: "Team", lines: ["1 Product Design Intern (Me),", "1 Senior Manager", "2 Software Developer", "8 QA Engineers"] },
  ],
  jump: { label: "Jump to Solution", target: "dashboard" },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "mission", label: "The mission" },
    { id: "problem", label: "The problem" },
    { id: "research", label: "Research" },
    { id: "insights", label: "Key insights" },
    { id: "ideation", label: "Solution ideation" },
    { id: "dashboard", label: "Introducing SoakMaster" },
    { id: "form", label: "Guided setup" },
    { id: "chips", label: "Health trends" },
    { id: "reflections", label: "Reflections" },
  ],
  blocks: [
    { t: "section", id: "mission", eyebrow: "The Mission", heading: "Replacing a fragmented, manual QA Soak Testing process with a single dashboard.", body: ["The goal was to simplify setup, make system behavior easier to understand over time, and help engineers focus on understanding failures."] },
    {
      t: "cluster", w: 361, h: 175, card: true, caption: "Reduced test setup time from 2+ hours to under 5 min",
      items: [{ ...img("sections/mission-a.png", 851, 717), x: 0, y: 0, w: 215 }, { ...img("sections/mission-b.png", 970, 812), x: 146, y: 0, w: 215 }, { ...img("sections/mission-c.png", 1600, 871), x: 73, y: 22, w: 215 }],
    },
    { t: "section", id: "problem", eyebrow: "The Problem", heading: "Manual soak workflows forced QA engineers to spend more time on setup and log-hunting than on analysis.", body: ["Engineers were forced to manually run soak tests across scattered terminals and files and metrics arrived as raw text, so patterns were easy to miss and progress was hard to share, risking undetected failures reaching customers."] },
    {
      t: "columns",
      cols: [
        { eyebrow: "", heading: "", image: img("sections/problem.png", 1600, 1284), caption: "Target User: QA Engineers running soak tests" },
        // TODO(Harshita): drop the compressed clip at /videos/case-studies/soakmaster/problem.mp4 and set `src`.
        { eyebrow: "", heading: "", video: { w: 358, h: 211 }, caption: "What <b>2+ hours</b> of manual setup looks like. For every test." },
      ],
    },
    { t: "section", id: "research", eyebrow: "Research", center: true },
    {
      t: "section", eyebrow: "Contextual Inquiry", heading: "I conducted 6+ contextual inquiry sessions & ran ~20 soak tests to uncover where the process broke down.",
      body: ["Soak testing is technical and context-heavy, many challenges aren’t visible in documentation and only surface during execution. By stepping into their workflow, I could surface real-time decision points, uncover memory-based workarounds, and understand the cognitive load of managing long-running soak tests."],
      bulletsLabel: "Goals:",
      bullets: ["Map the end-to-end soak workflow: what happens before, during, and after each run.", "Identify the highest-cost friction points, including time sinks and cognitive load.", "Understand how engineers analyze results to determine device health."],
    },
    {
      t: "cluster", w: 546, h: 256, card: true,
      items: [{ ...img("sections/research-a.png", 1103, 918), x: 0, y: 0, w: 253 }, { ...img("sections/research-b.png", 1102, 918), x: 161, y: 20, w: 224 }, { ...img("sections/research-c.png", 1102, 918), x: 290, y: 30, w: 256 }],
    },
    {
      t: "columns",
      cols: [
        { id: "insights", eyebrow: "Key Insight 1", heading: "Repeated setup steps slowed engineers before they could start testing.", body: "Engineers repeated the same setup for every soak run, relying on memory and scattered commands instead of a guided flow. This added <b>2+ hours</b> of daily overhead and delayed time-critical analysis.", image: img("sections/insight-2.png", 1026, 496), caption: "Time breakdown for a typical soak run" },
        { eyebrow: "Key Insight 2", heading: "Scattered metric files slowed root-cause analysis and made long-term failure patterns easy to miss.", body: "Health metrics like CPU, memory, and system stats were logged as raw text without hierarchy or visualization, forcing engineers to manually compare values across timestamps to identify issues.", image: img("sections/insight-1.png", 1600, 1346), caption: "20+ files, 100+ lines each, compared manually for each run." },
      ],
    },
    { t: "section", id: "ideation", eyebrow: "Solution Ideation", heading: "How might we reduce setup friction and make system behavior easier to understand, so engineers can quickly identify issues and ship reliable products?", body: ["I worked closely with software engineers and QA stakeholders to pressure-test ideas against what we learned in from research while staying honest about <b>timeline, technical constraints, and what we could ship in 4 months</b>."] },
    { t: "section", eyebrow: "Introducing SoakMaster", center: true },
    {
      t: "section", id: "dashboard", accent: true, eyebrow: "Solution 1", heading: "Dashboard to view all soak runs, statuses, test logs and their health in one place.",
      body: ["The dashboard surfaces all ongoing and completed soak runs in one place, showing status, resource usage, and failure indicators at a glance. This gives engineers immediate visibility into the health and progress of testing without digging through logs."],
    },
    {
      t: "media", items: [img("sections/dashboard.png", 1440, 784)], max: 658,
      callouts: ["Prominently place CTA to reduce friction when starting tests", "Search to locate any soak run instantly as tests scale", "Unified log links for faster root-cause analysis", "Status labels flag which runs need attention at a glance"],
    },
    {
      t: "section", id: "form", accent: true, eyebrow: "Solution 2", heading: "A guided form that replaces memory-based input, making test setup faster and less error-prone.",
      body: ["Research showed that engineers repeatedly re-entered the same soak configuration details across runs, often relying on memory and manual notes. This guided setup form structures those inputs into clear, labeled fields, making test configuration faster, more consistent, and less error-prone."],
    },
    // TODO(Harshita): drop the compressed clip at /videos/case-studies/soakmaster/form.mp4 and set `src`.
    { t: "video", w: 658, h: 373, wide: true },
    {
      t: "section", id: "chips", accent: true, eyebrow: "Solution 3", heading: "Summary chips flag key issues instantly and line graphs surface trends over time.",
      body: ["SoakMaster tracks key indicators like CPU usage, memory usage, and core dumps, metrics that commonly reveal long-term stability issues such as system crashes or resource leaks. Visual trends make it easier to identify gradual increases or sudden spikes that indicate potential reliability issue."],
    },
    { t: "media", items: [img("sections/chips.png", 1440, 1066)], max: 720, callouts: ["Summary chips flag the key issues immediately", "Line graphs show gradual trends, CPU or memory climbs, at a glance"] },
    {
      t: "section", id: "reflections", eyebrow: "Reflections",
      body: [
        "<b>Pitching beyond the brief pays off.</b> The team asked for automation. Research told me visibility mattered just as much. Advocating for visualization turned a utility tool into something engineers actually wanted to open every morning.",
        "<b>Accessibility is a design decision, not a polish step.</b> I retrofitted contrast and hierarchy improvements after the MVP even though it worked, but building them in from the start would have saved a full iteration cycle.",
      ],
    },
    { t: "gallery", aspect: 878 / 500, slides: [img("carousel/slide-1.png", 1600, 1190), img("carousel/slide-2.jpg", 1206, 677), img("carousel/slide-3.jpg", 1206, 597)] },
  ],
  next: {
    href: "/saciva",
    heading: "Psst, you've reached the end…how about another story?",
    image: img("next-story.png", 1600, 856),
    title: "Eliminating early friction and trust gaps to increase user adoption and return rates",
    tags: "B2C • Usability Testing • Client Management",
  },
};

export default data;
