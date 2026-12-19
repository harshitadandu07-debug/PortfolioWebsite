import { CONTACT_EMAIL } from "../utils/animationConfig";

type Props = { width: number; height: number };

const RALEWAY = { fontFamily: "var(--font-raleway), Raleway, sans-serif" } as const;

/** The contact note beside the girl and the puppy (Figma › Footer / Contact, node 671:159): one SemiBold line of
 *  28 / 32 at -2%, then 16 below it the email in Regular 10 / 14. */
export default function ContactNote({ width, height }: Props) {
  return (
    <div style={{ ...RALEWAY, width, height, display: "flex", flexDirection: "column", gap: 16, color: "#fff" }}>
      <p style={{ fontSize: 28, lineHeight: "32px", fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>
        You scrolled all the way to the end, clearly, we should cook something up!
      </p>
      <p style={{ fontSize: 10, lineHeight: "14px", fontWeight: 400, margin: 0 }}>
        Contact me at:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "inherit", textDecoration: "underline" }}>
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
