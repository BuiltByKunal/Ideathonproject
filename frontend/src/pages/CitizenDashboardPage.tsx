import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import api from "../services/api";
import type { Complaint } from "../types";

export default function CitizenDashboardPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [filters, setFilters] = useState({ status: "", category: "", priority: "", search: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get("/complaints")
      .then((res) => setComplaints(res.data.complaints || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return complaints.filter((c) => {
      if (filters.status && c.status !== filters.status) return false;
      if (filters.category && c.category !== filters.category) return false;
      if (filters.priority && c.priority !== filters.priority) return false;
      if (filters.search && !(c.complaintId.toLowerCase().includes(filters.search.toLowerCase()) || c.description.toLowerCase().includes(filters.search.toLowerCase()))) return false;
      return true;
    });
  }, [complaints, filters]);

  const total = complaints.length;
  const active = complaints.filter((c) => c.status !== "resolved").length;
  const resolved = complaints.filter((c) => c.status === "resolved").length;
  const pending = complaints.filter((c) => ["submitted", "assigned", "pending", "in_review"].includes(c.status)).length;
  const escalated = complaints.filter((c) => c.escalationLevel > 0 || c.status === "escalated").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-display">Citizen Dashboard</h1>
        <Link to="/submit" className="rounded-xl bg-jade px-4 py-2 text-sm font-semibold text-white">Submit Grievance</Link>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <StatCard label="Total" value={total} />
        <StatCard label="Active" value={active} tone="warn" />
        <StatCard label="Resolved" value={resolved} tone="good" />
        <StatCard label="Pending" value={pending} />
        <StatCard label="Escalated" value={escalated} tone="warn" />
      </div>

      <div className="card p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <input placeholder="Search" className="rounded-lg border border-stone p-2" onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
          <input placeholder="Status" className="rounded-lg border border-stone p-2" onChange={(e) => setFilters({ ...filters, status: e.target.value })} />
          <input placeholder="Category" className="rounded-lg border border-stone p-2" onChange={(e) => setFilters({ ...filters, category: e.target.value })} />
          <input placeholder="Priority" className="rounded-lg border border-stone p-2" onChange={(e) => setFilters({ ...filters, priority: e.target.value })} />
        </div>

        {loading ? (
          <div className="mt-4 animate-pulse rounded-lg bg-mist p-6">Loading complaints...</div>
        ) : (
          <div className="mt-4 overflow-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone text-slate-500">
                  <th className="py-2">Complaint ID</th><th className="py-2">Category</th><th className="py-2">Department</th><th className="py-2">Status</th><th className="py-2">Priority</th><th className="py-2">Last Update</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b border-stone/60">
                    <td className="py-2"><Link className="text-jade" to={`/complaints/${c.id}`}>{c.complaintId}</Link></td>
                    <td className="py-2">{c.category}</td>
                    <td className="py-2">{c.department}</td>
                    <td className="py-2">{c.status}</td>
                    <td className="py-2">{c.priority}</td>
                    <td className="py-2">{new Date(c.updatedAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="py-8 text-center text-slate-500">No complaints found for the selected filters.</div>}
          </div>
        )}
      </div>
    </div>
  );
}
