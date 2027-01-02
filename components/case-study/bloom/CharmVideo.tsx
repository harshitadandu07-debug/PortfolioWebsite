import ClipVideo from "../VideoControls";

// One of the round before/after screen recordings from Harshita's Bloom deck ("Key Iterations" slides). The controls sit in
// the corner of the square around the circle, clear of the recording.
export default function CharmVideo({ src, label }: { src: string; label: string }) {
  return <ClipVideo small src={src} label={`${label} screen recording`} className="size-[260px] shrink-0 rounded-full md:size-[300px]" corner="bottom-0 right-0 gap-1.5" />;
}
