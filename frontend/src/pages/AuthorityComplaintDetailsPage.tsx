import { FormEvent, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ComplaintTimeline from "../components/ComplaintTimeline";
import api from "../services/api";
import { useToast } from "../hooks/useToast";

export default function AuthorityComplaintDetailsPage() {
  const { id = "" } = useParams();
  const [payload, setPayload] = useState<any>(null);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("in_review");
  const [loading, setLoading] = useState(false);
  const [evidenceFile, setEvidenceFile] = useState<File | null>(null);
  const { push } = useToast();

  const fetchData = () => api.get(`/complaints/${id}`).then((res) => setPayload(res.data)).catch(() => setPayload(null));

  useEffect(() => {
    fetchData();
  }, [id]);

  async function update(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await api.patch(`/complaints/${id}`, { status, note, timelineStatus: "Authority Update" });
      push("Complaint updated.", "success");
      setNote("");
      fetchData();
    } catch {
      push("Unable to update complaint.", "error");
    } finally {
      setLoading(false);
    }
  }

  async function escalate() {
    if (!confirm("Escalate this complaint?")) return;
    await api.post(`/complaints/${id}/escalate`);
    push("Complaint escalated.", "info");
    fetchData();
  }

  async function requestInfo() {
    setLoading(true);
    try {
      await api.patch(`/complaints/${id}`, {
        status: "pending",
        note: "Authority requested additional information from citizen.",
        timelineStatus: "Additional Info Requested"
      });
      push("Additional information requested.", "info");
      fetchData();
    } finally {
      setLoading(false);
    }
  }

  if (!payload) return <div className="card p-6">Loading authority complaint details...</div>;

  return (
    <div className="space-y-4">
      <div className="card p-6">
        <h1 className="text-2xl font-bold">{payload.complaint.complaintId}</h1>
        <p className="mt-2 text-sm text-slate-700">{payload.complaint.description}</p>
        <form className="mt-4 grid gap-3 md:grid-cols-2" onSubmit={update}>
          <select className="rounded-lg border border-stone p-3" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="assigned">Assigned</option>
            <option value="in_review">Authority Reviewing</option>
            <option value="action_taken">Action Taken</option>
            <option value="resolved">Resolved</option>
            <option value="pending">Pending Additional Info</option>
          </select>
          <input className="rounded-lg border border-stone p-3" placeholder="Internal note / action note" value={note} onChange={(e) => setNote(e.target.value)} required />
          <label className="rounded-lg border border-stone p-3 text-sm">
            Upload action evidence (Prototype)
            <input type="file" className="mt-1 block" onChange={(e) => setEvidenceFile(e.target.files?.[0] || null)} />
          </label>
          <button className="rounded-lg bg-jade p-3 text-white" disabled={loading}>{loading ? "Updating..." : "Update Complaint Status"}</button>
          <button type="button" onClick={escalate} className="rounded-lg border border-red-300 p-3 text-red-700">Escalate</button>
          <button type="button" onClick={requestInfo} className="rounded-lg border border-stone p-3">Request Additional Information</button>
        </form>
        {evidenceFile && <p className="mt-2 text-xs text-slate-600">Selected evidence: {evidenceFile.name}</p>}
      </div>
      <div className="card p-6">
        <ComplaintTimeline timeline={payload.complaint.timeline} />
      </div>
    </div>
  );
}
