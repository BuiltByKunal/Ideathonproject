import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    api.get("/admin/users").then((res) => setUsers(res.data.users || [])).catch(() => setUsers([]));
  }, []);

  return (
    <div className="card p-6">
      <h1 className="text-2xl font-bold">Users</h1>
      <div className="mt-4 overflow-auto">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead><tr className="border-b border-stone text-slate-500"><th className="py-2">Name</th><th className="py-2">Role</th><th className="py-2">Email</th><th className="py-2">Phone</th><th className="py-2">State</th><th className="py-2">District</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-stone/60"><td className="py-2">{u.name}</td><td className="py-2">{u.role}</td><td className="py-2">{u.email}</td><td className="py-2">{u.phone}</td><td className="py-2">{u.state}</td><td className="py-2">{u.district}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">Admin-only dataset. Public dashboard must remain anonymized.</p>
    </div>
  );
}
