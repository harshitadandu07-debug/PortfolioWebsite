import { CONTACT_EMAIL } from "../utils/animationConfig";

type Props = { width: number; height: number };

const RALEWAY = { fontFamily: "var(--font-raleway), Raleway, sans-serif" } as const;

/** The contact note beside the girl and the puppy: a few lines of white text on the blue, with my email. */
export default function ContactNote({ width, height }: Props) {
  return (
    <div style={{ ...RALEWAY, width, height, display: "flex", flexDirection: "column", justifyContent: "center", color: "#fff" }}>
      <p style={{ fontSize: 28, lineHeight: 1.2, fontWeight: 700, margin: 0 }}>
        You scrolled all the way
        <br />
        to the end.
      </p>
      <p style={{ fontSize: 28, lineHeight: 1.2, fontWeight: 500, margin: "6px 0 0", fontStyle: "italic" }}>
        Clearly, we should cook
        <br />
        something up!
      </p>
      <p style={{ fontSize: 18, fontWeight: 600, margin: "22px 0 0" }}>
        Contact me at:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 4 }}>
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
