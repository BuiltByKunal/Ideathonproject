import { useEffect, useState } from "react";
import api from "../services/api";

interface Department {
  id: string;
  name: string;
  state: string;
  jurisdiction: string;
  contact: string;
  active: boolean;
}

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    api
      .get("/departments")
      .then((res) => setDepartments(res.data.departments || []))
      .catch(() => setDepartments([]));
  }, []);

  return (
    <div className="card p-6">
      <h1 className="text-3xl font-bold font-display">Departments</h1>
      <div className="mt-4 overflow-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-stone text-slate-500">
              <th className="py-2">Department</th>
              <th className="py-2">State</th>
              <th className="py-2">Jurisdiction</th>
              <th className="py-2">Contact</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dep) => (
              <tr key={dep.id} className="border-b border-stone/70">
                <td className="py-2">{dep.name}</td>
                <td className="py-2">{dep.state}</td>
                <td className="py-2">{dep.jurisdiction}</td>
                <td className="py-2">{dep.contact}</td>
                <td className="py-2">{dep.active ? "Active" : "Inactive"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
