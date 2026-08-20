import { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "../services/api";

export default function DepartmentAnalyticsPage() {
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    api.get("/admin/analytics").then((res) => setAnalytics(res.data)).catch(() => setAnalytics(null));
  }, []);

  if (!analytics) return <div className="card p-6">Loading analytics...</div>;

  return (
    <div className="card p-6">
      <h1 className="text-2xl font-bold">Department Analytics</h1>
      <div className="mt-4 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={analytics.departmentPerformance}>
            <XAxis dataKey="name" hide />
            <YAxis />
            <Tooltip />
            <Bar dataKey="performance" fill="#1f7a69" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
