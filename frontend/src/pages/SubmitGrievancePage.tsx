import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GrievanceWizard from "../components/GrievanceWizard";
import type { Complaint } from "../types";
import { useToast } from "../hooks/useToast";

export default function SubmitGrievancePage() {
  const [ack, setAck] = useState<Complaint | null>(null);
  const nav = useNavigate();
  const { push } = useToast();

  async function shareComplaintId(id: string) {
    if (navigator.share) {
      await navigator.share({ title: "JanSetu Complaint ID", text: id });
      return;
    }
    await navigator.clipboard.writeText(id);
    push("Complaint ID copied to clipboard.", "success");
  }

  if (ack) {
    return (
      <div className="card p-6">
        <h1 className="text-2xl font-bold text-jade">Your complaint has been successfully registered.</h1>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-mist p-3">Complaint ID: {ack.complaintId}</div>
          <div className="rounded-xl bg-mist p-3">Department: {ack.department}</div>
          <div className="rounded-xl bg-mist p-3">Priority: {ack.priority}</div>
          <div className="rounded-xl bg-mist p-3">Submission Date: {new Date(ack.createdAt).toLocaleString()}</div>
          <div className="rounded-xl bg-mist p-3">Expected first response: {new Date(ack.slaDeadline).toLocaleString()}</div>
          <div className="rounded-xl bg-mist p-3">Current status: {ack.status}</div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => nav(`/track/${ack.complaintId}`)} className="rounded-lg bg-ink px-4 py-2 text-white" type="button">Track Complaint</button>
          <button onClick={() => window.print()} className="rounded-lg border border-stone px-4 py-2" type="button">Download Acknowledgement</button>
          <button onClick={() => shareComplaintId(ack.complaintId)} className="rounded-lg border border-stone px-4 py-2" type="button">Share Complaint ID</button>
        </div>
      </div>
    );
  }

  return <GrievanceWizard onSubmitted={setAck} />;
}
