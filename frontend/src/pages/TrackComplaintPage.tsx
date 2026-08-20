import { FormEvent, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ComplaintTimeline from "../components/ComplaintTimeline";
import api from "../services/api";

export default function TrackComplaintPage() {
  const params = useParams();
  const [query, setQuery] = useState("");
  const [payload, setPayload] = useState<any>(null);
  const [error, setError] = useState("");

  async function fetchTracking(id: string) {
    const { data } = await api.get(`/public/track/${id}`);
    setPayload(data);
  }

  useEffect(() => {
    if (params.id) {
      setQuery(params.id);
      fetchTracking(params.id).catch(() => setError("Complaint not found."));
    }
  }, [params.id]);

  async function onTrack(e: FormEvent) {
    e.preventDefault();
    try {
      setError("");
      await fetchTracking(query);
    } catch {
      setError("Complaint not found.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="card p-6">
        <h1 className="text-2xl font-bold">Track Complaint</h1>
        <form onSubmit={onTrack} className="mt-3 flex flex-wrap gap-2">
          <input className="min-w-60 flex-1 rounded-lg border border-stone p-3" placeholder="Enter Complaint ID" value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="rounded-lg bg-ink px-4 py-3 text-white">Track</button>
        </form>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </div>

      {payload && (
        <>
          <div className="card p-6">
            <p className="font-semibold">{payload.sla.label}</p>
            <p className="mt-1 text-sm">Initial response target: {payload.sla.initialResponseTargetHours} hours</p>
            {payload.sla.breached ? (
              <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                SLA BREACHED. This complaint has automatically been escalated to the next authority.
              </div>
            ) : (
              <div className="mt-3 rounded-lg bg-jade/10 p-3 text-sm text-jade">{payload.sla.remainingHours} hours remaining</div>
            )}
          </div>
          <div className="card p-6"><ComplaintTimeline timeline={payload.complaint.timeline} /></div>
        </>
      )}
    </div>
  );
}
