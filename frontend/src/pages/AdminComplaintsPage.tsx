import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminComplaintsPage() {
  const [complaints, setComplaints] = useState<any[]>([]);

  useEffect(() => {
    api.get("/admin/complaints").then((res) => setComplaints(res.data.complaints || [])).catch(() => setComplaints([]));
  }, []);

  return (
    <div className="card overflow-auto p-6">
      <h1 className="text-2xl font-bold">All Complaints</h1>
      <table className="mt-4 w-full min-w-[900px] text-left text-sm">
        <thead>
          <tr className="border-b border-stone text-slate-500">
            <th className="py-2">ID</th><th className="py-2">Citizen</th><th className="py-2">Category</th><th className="py-2">Department</th><th className="py-2">Status</th><th className="py-2">Priority</th><th className="py-2">Escalation</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr className="border-b border-stone/60" key={c.id}>
              <td className="py-2">{c.complaintId}</td>
              <td className="py-2">{c.citizenId}</td>
              <td className="py-2">{c.category}</td>
              <td className="py-2">{c.department}</td>
              <td className="py-2">{c.status}</td>
              <td className="py-2">{c.priority}</td>
              <td className="py-2">{c.escalationLevel}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
