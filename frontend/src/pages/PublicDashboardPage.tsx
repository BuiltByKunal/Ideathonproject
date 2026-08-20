import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "../services/api";
import StatCard from "../components/StatCard";

export default function PublicDashboardPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.get("/public/transparency").then((res) => setData(res.data)).catch(() => setData(null));
  }, []);

  if (!data) return <div className="card p-6">Loading transparency dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-3xl font-bold font-display">Public Transparency Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">Aggregated and anonymized prototype data only. No personal information is displayed.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <StatCard label="Complaints Received" value={data.complaintsReceived} />
        <StatCard label="Complaints Resolved" value={data.complaintsResolved} tone="good" />
        <StatCard label="Resolution Rate" value={`${data.resolutionRate}%`} tone="good" />
        <StatCard label="Avg Response" value={`${data.averageResponseHours} hrs`} />
        <StatCard label="Escalation Rate" value={`${data.escalationRate}%`} tone="warn" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-4">
          <h3 className="mb-3 font-semibold">District-wise Complaint Volume</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data.districtVolume}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="district" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#1f7a69" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-4">
          <h3 className="mb-3 font-semibold">Category-wise Complaints</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={data.categoryVolume} dataKey="count" nameKey="category" outerRadius={90} fill="#f08c2e" />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
