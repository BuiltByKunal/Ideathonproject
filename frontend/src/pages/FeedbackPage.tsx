import { FormEvent, useState } from "react";
import { useToast } from "../hooks/useToast";
import api from "../services/api";

export default function FeedbackPage() {
  const [complaintId, setComplaintId] = useState("");
  const [rating, setRating] = useState(5);
  const [resolutionStatus, setResolutionStatus] = useState<"Yes" | "Partially" | "No">("Yes");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const { push } = useToast();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/complaints/${complaintId}/feedback`, { rating, resolutionStatus, comment });
      push("Feedback submitted.", "success");
      if (resolutionStatus === "No") push("Review requested and complaint may be reopened.", "info");
    } catch {
      push("Feedback submission failed.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl card p-6">
      <h1 className="text-2xl font-bold">Feedback</h1>
      <p className="mt-1 text-sm text-slate-600">Was your problem actually resolved?</p>

      <form onSubmit={submit} className="mt-4 space-y-3">
        <input className="w-full rounded-lg border border-stone p-3" placeholder="Complaint ID" value={complaintId} onChange={(e) => setComplaintId(e.target.value)} required />

        <select className="w-full rounded-lg border border-stone p-3" value={resolutionStatus} onChange={(e) => setResolutionStatus(e.target.value as "Yes" | "Partially" | "No") }>
          <option>Yes</option>
          <option>Partially</option>
          <option>No</option>
        </select>

        <label className="block text-sm">Rating: {rating} / 5</label>
        <input type="range" min="1" max="5" value={rating} onChange={(e) => setRating(Number(e.target.value))} className="w-full" />

        <textarea className="h-28 w-full rounded-lg border border-stone p-3" placeholder="Comment" value={comment} onChange={(e) => setComment(e.target.value)} />

        <button className="rounded-lg bg-ink px-4 py-3 text-white disabled:opacity-50" disabled={loading}>
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
}
