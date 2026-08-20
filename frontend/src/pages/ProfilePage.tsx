import { useAuth } from "../hooks/useAuth";

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="card p-6">
      <h1 className="text-2xl font-bold">Profile</h1>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-lg bg-mist p-3">Name: {user.name}</div>
        <div className="rounded-lg bg-mist p-3">Role: {user.role}</div>
        <div className="rounded-lg bg-mist p-3">Email: {user.email}</div>
        <div className="rounded-lg bg-mist p-3">Phone: {user.phone}</div>
        <div className="rounded-lg bg-mist p-3">State: {user.state}</div>
        <div className="rounded-lg bg-mist p-3">District: {user.district}</div>
      </div>
    </div>
  );
}
