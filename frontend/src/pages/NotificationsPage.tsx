import { useEffect, useState } from "react";
import api from "../services/api";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    api.get("/notifications").then((res) => setNotifications(res.data.notifications || [])).catch(() => setNotifications([]));
  }, []);

  async function markRead(id: string) {
    await api.patch(`/notifications/${id}/read`);
    setNotifications((old) => old.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  return (
    <div className="card p-6">
      <h1 className="text-2xl font-bold">Notifications</h1>
      <div className="mt-4 space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className={`rounded-xl border p-3 ${n.read ? "border-stone bg-white" : "border-jade bg-jade/5"}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{n.title}</p>
                <p className="mt-1 text-sm text-slate-700">{n.message}</p>
                <p className="mt-1 text-xs text-slate-500">{new Date(n.createdAt).toLocaleString()}</p>
              </div>
              {!n.read && <button className="rounded-lg border border-stone px-2 py-1 text-xs" onClick={() => markRead(n.id)}>Mark read</button>}
            </div>
          </div>
        ))}
      </div>
      {notifications.length === 0 && <div className="mt-5 rounded-xl bg-mist p-4 text-sm text-slate-600">No notifications yet.</div>}
    </div>
  );
}
