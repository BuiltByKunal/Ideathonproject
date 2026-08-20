import { useEffect, useState } from "react";
import api from "../services/api";

export default function EscalationsPage() {
  const [complaints, setComplaints] = useState<any[]>([]);

  useEffect(() => {
    api.get("/complaints").then((res) => {
      const rows = (res.data.complaints || []).filter((c: any) => c.escalationLevel > 0 || c.status === "escalated");
      setComplaints(rows);
    });
  }, []);

  return (
    <div className="card p-6">
      <h1 className="text-2xl font-bold">Escalations</h1>
      <p className="mt-1 text-sm text-slate-600">JanSetu Prototype SLA escalations</p>
      <div className="mt-4 space-y-3">
        {complaints.map((c) => (
          <div key={c.id} className="rounded-xl border border-saffron/40 bg-saffron/10 p-3 text-sm">
            <p className="font-semibold">{c.complaintId} - Level {c.escalationLevel}</p>
            <p>{c.category} | {c.department}</p>
          </div>
        ))}
      </div>
      {complaints.length === 0 && <div className="mt-3 rounded-xl bg-mist p-3 text-sm">No escalated complaints.</div>}
    </div>
  );
}
