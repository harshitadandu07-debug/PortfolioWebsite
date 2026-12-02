import type { Screen } from "@/content/case-studies/bloom";
import { F } from "@/content/case-studies/bloom";

// Bloom's 412 px round charm screen, drawn in code at Figma's 225 px mockup size (teal glow, cyan rim, capsule
// buttons). Used for the before/after comparisons so the screens stay sharp and editable.
// Button styles follow the Figma "Button" component: primary = cyan, secondary = teal glass, tertiary = text only.

const ICONS = { send: "icon-send.svg", wind: "icon-wind.svg", leaf: "icon-leaf.svg" } as const;

export default function CharmScreen({ screen, label }: { screen: Screen; label: string }) {
  const description = `${label}: Bloom's round screen asks “${screen.question}${screen.accent ? ` ${screen.accent}` : ""}” with ${screen.buttons
    .map((b) => b.label)
    .join(", ")}.`;
  return (
    <div
      role="img"
      aria-label={description}
      className="relative flex size-[225px] shrink-0 flex-col items-center justify-center gap-[7px] rounded-full border-[6px] border-[#20272e] px-[20px] text-center font-normal shadow-[inset_0_0_0_1px_rgba(155,231,241,0.22),0_18px_40px_rgba(0,0,0,0.25)]"
      style={{ background: "radial-gradient(circle at 50% 32%, #0f3238 0%, #081d21 38%, #020606 82%)", fontFamily: "Roboto, ui-sans-serif, system-ui, sans-serif" }}
    >
      <p className="mb-[3px] max-w-[150px] text-[13px] font-normal leading-[1.25] text-white">{screen.question}</p>
      {screen.accent && <p className="-mt-[6px] mb-[3px] text-[12px] font-medium leading-[1.25] text-[#8fe6f3]">{screen.accent}</p>}
      {screen.buttons.map((b) => (
        <span
          key={b.label}
          aria-hidden
          className={`flex h-[32px] w-[150px] items-center justify-center gap-[5px] whitespace-nowrap rounded-full text-[10.5px] font-medium leading-none ${
            b.kind === "primary"
              ? "bg-[#8fe6f3] text-[#05232a]"
              : b.kind === "secondary"
                ? "border border-[rgba(155,231,241,0.28)] bg-[#183c42] text-[#e9fbfd]"
                : "h-[24px] text-[#8fe6f3]"
          }`}
        >
          {b.icon && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${F}/${ICONS[b.icon]}`} alt="" width={10} height={10} className={b.kind === "primary" ? "invert" : ""} />
          )}
          {b.label}
        </span>
      ))}
    </div>
  );
}
