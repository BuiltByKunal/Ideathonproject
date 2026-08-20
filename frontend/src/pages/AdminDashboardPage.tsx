import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import api from "../services/api";

export default function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    api.get("/admin/analytics").then((res) => setAnalytics(res.data)).catch(() => setAnalytics(null));
  }, []);

  if (!analytics) return <div className="card p-6">Loading admin dashboard...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-display">Admin Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-8">
        <StatCard label="Total" value={analytics.totals.total} />
        <StatCard label="Active" value={analytics.totals.active} />
        <StatCard label="Resolved" value={analytics.totals.resolved} tone="good" />
        <StatCard label="Escalated" value={analytics.totals.escalated} tone="warn" />
        <StatCard label="Resolution Rate" value={`${analytics.totals.resolutionRate}%`} tone="good" />
        <StatCard label="Avg Response" value={`${analytics.totals.averageResponseHours}h`} />
        <StatCard label="Avg Resolution" value={`${analytics.totals.averageResolutionHours}h`} />
        <StatCard label="Prototype SLA" value="Enabled" />
      </div>

      <div className="card p-4">
        <h3 className="font-semibold">Department Performance</h3>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {analytics.departmentPerformance.slice(0, 8).map((d: any) => (
            <div key={d.name} className="rounded-lg bg-mist p-3 text-sm">
              {d.name} - {d.performance}%
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
