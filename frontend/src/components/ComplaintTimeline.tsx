import type { TimelineEvent } from "../types";

export default function ComplaintTimeline({ timeline }: { timeline: TimelineEvent[] }) {
  return (
    <ol className="relative border-s-2 border-stone ps-5">
      {timeline.map((item, idx) => (
        <li key={`${item.status}-${idx}`} className="mb-6 ms-2">
          <span className={`absolute -start-[9px] mt-1 h-4 w-4 rounded-full border ${idx <= 2 ? "border-jade bg-jade" : "border-stone bg-white"}`} />
          <h4 className="text-sm font-semibold text-ink">{item.status}</h4>
          <time className="text-xs text-slate-500">{new Date(item.at).toLocaleString()}</time>
          <p className="mt-1 text-sm text-slate-600">{item.note}</p>
        </li>
      ))}
    </ol>
  );
}
