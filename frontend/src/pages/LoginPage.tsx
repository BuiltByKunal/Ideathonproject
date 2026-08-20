import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { DEMO_LOGINS } from "../utils/constants";
import api from "../services/api";

export default function LoginPage({ authorityOnly = false }: { authorityOnly?: boolean }) {
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, logout } = useAuth();
  const { push } = useToast();
  const nav = useNavigate();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(identity, password);
      if (authorityOnly && user.role === "citizen") {
        logout();
        push("This login is for authority users only.", "error");
        return;
      }
      nav("/");
      push("Login successful.", "success");
    } catch (err: any) {
      push(err?.response?.data?.message || "Login failed.", "error");
    } finally {
      setLoading(false);
    }
  }

  async function forgotPassword() {
    if (!identity) {
      push("Enter mobile/email first.", "error");
      return;
    }
    try {
      const { data } = await api.post("/auth/forgot-password", { identity });
      push(data.message || "OTP sent.", "info");
    } catch {
      push("Unable to initiate password reset.", "error");
    }
  }

  return (
    <div className="mx-auto max-w-lg card p-6">
      <h1 className="text-2xl font-bold">{authorityOnly ? "Authority Login" : "Citizen Login"}</h1>
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input className="w-full rounded-lg border border-stone p-3" value={identity} onChange={(e) => setIdentity(e.target.value)} placeholder="Mobile or Email" required />
        <input className="w-full rounded-lg border border-stone p-3" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" required />
        <button className="w-full rounded-lg bg-ink p-3 text-white disabled:opacity-50" disabled={loading} type="submit">
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>

      <div className="mt-4 rounded-xl bg-mist p-3 text-sm">
        <p className="font-semibold">Demo Accounts</p>
        <p className="mt-1">Citizen: {DEMO_LOGINS.citizen.identity} / {DEMO_LOGINS.citizen.password}</p>
        <p>Authority: {DEMO_LOGINS.authority.identity} / {DEMO_LOGINS.authority.password}</p>
        <p>Admin: {DEMO_LOGINS.admin.identity} / {DEMO_LOGINS.admin.password}</p>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <Link className="text-jade" to="/register">Create account</Link>
        <button type="button" className="text-jade" onClick={forgotPassword}>Forgot password (Prototype OTP)</button>
      </div>
    </div>
  );
}
