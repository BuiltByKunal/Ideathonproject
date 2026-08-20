import { FormEvent, useEffect, useState } from "react";
import api from "../services/api";
import { useToast } from "../hooks/useToast";

export default function AdminDepartmentsPage() {
  const [deps, setDeps] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", state: "", jurisdiction: "", contact: "", active: true });
  const { push } = useToast();

  const load = () => api.get("/admin/departments").then((res) => setDeps(res.data.departments || [])).catch(() => setDeps([]));
  useEffect(load, []);

  async function save(e: FormEvent) {
    e.preventDefault();
    await api.post("/admin/departments", form);
    push("Department saved.", "success");
    setForm({ name: "", state: "", jurisdiction: "", contact: "", active: true });
    load();
  }

  return (
    <div className="space-y-4">
      <form onSubmit={save} className="card grid gap-3 p-4 md:grid-cols-2">
        <input required className="rounded-lg border border-stone p-2" placeholder="Department name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required className="rounded-lg border border-stone p-2" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
        <input className="rounded-lg border border-stone p-2" placeholder="Jurisdiction" value={form.jurisdiction} onChange={(e) => setForm({ ...form, jurisdiction: e.target.value })} />
        <input className="rounded-lg border border-stone p-2" placeholder="Contact" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
        <button className="rounded-lg bg-ink p-2 text-white md:col-span-2">Save Department</button>
      </form>

      <div className="card p-4">
        <h2 className="font-semibold">Departments</h2>
        <div className="mt-3 grid gap-2">
          {deps.map((d) => <div key={d.id} className="rounded-lg bg-mist p-3 text-sm">{d.name} - {d.state} - {d.contact}</div>)}
        </div>
      </div>
    </div>
  );
}
