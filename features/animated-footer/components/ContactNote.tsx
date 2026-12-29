import { CONTACT_EMAIL } from "../utils/animationConfig";

type Props = { width: number; height: number; emailSize?: number; caseStudy?: boolean; contactHeading?: readonly [string, string] };

const RALEWAY = { fontFamily: "var(--font-raleway), Raleway, sans-serif" } as const;

/** The contact note beside the girl and the puppy (Figma › Footer / Contact, node 671:159): one Medium line of
 *  28 / 32 at -2%, then 16 below it the email in Regular 14 / 20. */
export default function ContactNote({ width, height, emailSize = 14, caseStudy = false, contactHeading }: Props) {
  const [firstLine, secondLine] = contactHeading ?? (caseStudy ? ["The story doesn’t have to end here.", "Let’s cook something up!"] : ["Oh, you found the hidden page!", "Might as well say hi."]);
  return (
    <div style={{ ...RALEWAY, width, height, display: "flex", flexDirection: "column", gap: 16, color: "#fff" }}>
      <p style={{ fontSize: 28, lineHeight: "32px", fontWeight: 500, letterSpacing: "-0.02em", margin: 0 }}>
        {firstLine}<br />{secondLine}
      </p>
      <p style={{ fontSize: emailSize, lineHeight: `${emailSize + 6}px`, fontWeight: 400, margin: 0 }}>
        Contact me at:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "inherit", textDecoration: "underline" }}>
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
