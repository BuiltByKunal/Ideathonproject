import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import type { Complaint } from "../types";
import StatCard from "../components/StatCard";

export default function AuthorityDashboardPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  useEffect(() => {
    api.get("/complaints").then((res) => setComplaints(res.data.complaints || [])).catch(() => setComplaints([]));
  }, []);

  const metrics = useMemo(() => {
    const today = new Date().toDateString();
    return {
      assignedToday: complaints.filter((c) => new Date(c.createdAt).toDateString() === today).length,
      pending: complaints.filter((c) => c.status !== "resolved").length,
      highPriority: complaints.filter((c) => c.priority === "High").length,
      breached: complaints.filter((c) => c.escalationLevel > 0 || c.status === "escalated").length,
      resolvedMonth: complaints.filter((c) => c.status === "resolved" && new Date(c.updatedAt).getMonth() === new Date().getMonth()).length
    };
  }, [complaints]);

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-bold font-display">Authority Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-5">
        <StatCard label="Assigned Today" value={metrics.assignedToday} />
        <StatCard label="Pending" value={metrics.pending} tone="warn" />
        <StatCard label="High Priority" value={metrics.highPriority} tone="warn" />
        <StatCard label="SLA Breached" value={metrics.breached} tone="warn" />
        <StatCard label="Resolved This Month" value={metrics.resolvedMonth} tone="good" />
      </div>

      <div className="card overflow-auto p-4">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead>
            <tr className="border-b border-stone text-slate-500">
              <th className="py-2">Complaint ID</th><th className="py-2">Citizen</th><th className="py-2">Category</th><th className="py-2">Location</th><th className="py-2">Priority</th><th className="py-2">Status</th><th className="py-2">SLA</th><th className="py-2">Assigned Date</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c.id} className="border-b border-stone/70">
                <td className="py-2"><Link className="text-jade" to={`/authority/complaints/${c.id}`}>{c.complaintId}</Link></td>
                <td className="py-2">{c.citizenId}</td>
                <td className="py-2">{c.category}</td>
                <td className="py-2">{c.location.district}</td>
                <td className="py-2">{c.priority}</td>
                <td className="py-2">{c.status}</td>
                <td className="py-2">L{c.escalationLevel}</td>
                <td className="py-2">{new Date(c.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
