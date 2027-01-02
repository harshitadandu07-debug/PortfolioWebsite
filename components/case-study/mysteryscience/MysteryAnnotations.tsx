import Image from "next/image";
import Fit from "@/components/ui/Fit";
import { note, surface } from "../doodlelearning/tokens";

type Callout = {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string[];
  boldLines?: number;
  overMockup?: boolean;
};

// Positions are in the 1008px, half-resolution coordinate space of the
// original Figma exports. Keep their mockups, arrows and green annotations,
// and render the problem callouts using DoodleLearning's live-text style.
const annotations: Record<string, Callout[]> = {
  "hyperlinks.png": [
    { x: 21, y: 165, w: 127, h: 123, lines: ["Poor link", "discoverability:", "Links resemble", "regular body", "text."], boldLines: 2 },
    { x: 434, y: 225, w: 150, h: 123, lines: ["Reliance on color:", "Non-underlined", "links rely solely on", "color to signal", "interactivity."], boldLines: 1 },
  ],
  "selection-controls.png": [
    { x: 27, y: 210, w: 134, h: 61, lines: ["Ambiguous", "selection states"], boldLines: 2 },
    { x: 318, y: 239, w: 139, h: 61, lines: ["Color-only error", "indicators"] },
    { x: 98, y: 349, w: 122, h: 121, lines: ["Insufficient", "color contrast", "between", "background", "and text"] },
  ],
  "assessment-modal.png": [
    { x: 60, y: 162, w: 164, h: 38, lines: ["Outdated messaging"], boldLines: 1 },
    { x: 64, y: 236, w: 160, h: 98, lines: ["Unclear content", "hierarchy: Unit and", "lesson assessments", "lack separation."] },
    { x: 65, y: 357, w: 159, h: 118, lines: ["Competing primary", "actions: Multiple", "prominent buttons", "make it unclear", "where to start."] },
  ],
  "login-modal.png": [
    { x: 380, y: 235, w: 125, h: 104, lines: ["Password", "recovery lacks", "contextual", "placement"] },
    { x: 34, y: 324, w: 128, h: 64, lines: ["Low signup", "discoverability"], overMockup: true },
    { x: 203, y: 411, w: 150, h: 84, lines: ["The login button", "lacks visual", "prominence"] },
  ],
};

export default function MysteryAnnotations({ src, w, h, alt }: { src: string; w: number; h: number; alt: string }) {
  const cards = annotations[src.split("/").pop() ?? ""];
  if (!cards) {
    return <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1048px) 1008px, 100vw" className="h-auto w-full rounded-[8px]" />;
  }

  return (
    <Fit w={1008} h={h / 2} className="rounded-[8px]">
      <div className="relative h-full w-full">
        <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1048px) 1008px, 100vw" className="block h-auto w-full rounded-[8px]" />
        {cards.map(({ x, y, w: width, h: height, lines, boldLines = 0, overMockup }) => (
          <div
            key={lines[0]}
            className={`absolute ${overMockup ? "" : "bg-[#f8f8f8]"}`}
            style={{ left: x, top: y, width, height }}
          >
            <p className={`${note.text} ${surface.red} flex h-full flex-col justify-center !px-[10px] !py-[6px] !leading-[20px] ${overMockup ? "!rounded-[8px]" : ""}`}>
              {lines.map((line, index) => (
                <span key={line} className={index < boldLines ? "font-semibold" : undefined}>{line}</span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </Fit>
  );
}
