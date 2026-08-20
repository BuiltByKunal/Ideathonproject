import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ComplaintTimeline from "../components/ComplaintTimeline";
import api from "../services/api";

export default function ComplaintDetailsPage() {
  const { id = "" } = useParams();
  const [payload, setPayload] = useState<any>(null);

  useEffect(() => {
    api.get(`/complaints/${id}`).then((res) => setPayload(res.data)).catch(() => setPayload(null));
  }, [id]);

  if (!payload) return <div className="card p-6">Loading complaint details...</div>;

  return (
    <div className="space-y-4">
      <div className="card p-6">
        <h1 className="text-2xl font-bold">Complaint {payload.complaint.complaintId}</h1>
        <p className="mt-2 text-sm text-slate-700">{payload.complaint.description}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3 text-sm">
          <div className="rounded-lg bg-mist p-3">Department: {payload.complaint.department}</div>
          <div className="rounded-lg bg-mist p-3">Priority: {payload.complaint.priority}</div>
          <div className="rounded-lg bg-mist p-3">Status: {payload.complaint.status}</div>
        </div>
      </div>
      <div className="card p-6">
        <h3 className="font-semibold">Tracking Timeline</h3>
        <div className="mt-3"><ComplaintTimeline timeline={payload.complaint.timeline} /></div>
      </div>
    </div>
  );
}
