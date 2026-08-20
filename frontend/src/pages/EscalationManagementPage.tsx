import { FormEvent, useEffect, useState } from "react";
import api from "../services/api";
import { useToast } from "../hooks/useToast";

export default function EscalationManagementPage() {
  const [sla, setSla] = useState({ firstEscalationHours: 48, higherAuthorityHours: 72, departmentEscalationHours: 96 });
  const { push } = useToast();

  useEffect(() => {
    api.get("/admin/settings").then((res) => setSla(res.data.sla || sla)).catch(() => undefined);
  }, []);

  async function save(e: FormEvent) {
    e.preventDefault();
    await api.patch("/admin/settings/sla", sla);
    push("Prototype SLA updated.", "success");
  }

  return (
    <form onSubmit={save} className="card max-w-2xl space-y-3 p-6">
      <h1 className="text-2xl font-bold">Escalation Management</h1>
      <p className="text-sm text-slate-600">JanSetu Prototype SLA</p>
      <label className="block text-sm">0-48h First escalation trigger
        <input type="number" className="mt-1 w-full rounded-lg border border-stone p-2" value={sla.firstEscalationHours} onChange={(e) => setSla({ ...sla, firstEscalationHours: Number(e.target.value) })} />
      </label>
      <label className="block text-sm">Higher authority trigger (hours)
        <input type="number" className="mt-1 w-full rounded-lg border border-stone p-2" value={sla.higherAuthorityHours} onChange={(e) => setSla({ ...sla, higherAuthorityHours: Number(e.target.value) })} />
      </label>
      <label className="block text-sm">Department-level escalation trigger (hours)
        <input type="number" className="mt-1 w-full rounded-lg border border-stone p-2" value={sla.departmentEscalationHours} onChange={(e) => setSla({ ...sla, departmentEscalationHours: Number(e.target.value) })} />
      </label>
      <button className="rounded-lg bg-ink px-4 py-2 text-white">Save SLA Settings</button>
    </form>
  );
}
