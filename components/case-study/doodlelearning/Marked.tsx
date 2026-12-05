import { note } from "./tokens";

// A note's text with its key words on the green highlighter (Harshita's After-note style). `mark` must appear in
// `text` verbatim; without it the text is returned as is.
export default function Marked({ text, mark }: { text: string; mark?: string }) {
  const i = mark ? text.indexOf(mark) : -1;
  if (!mark || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <b className={note.mark}>{mark}</b>
      {text.slice(i + mark.length)}
    </>
  );
}
