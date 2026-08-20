import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    state: "",
    district: "",
    language: "en" as "en" | "hi"
  });
  const [otp, setOtp] = useState("");
  const [otpPhase, setOtpPhase] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { push } = useToast();
  const nav = useNavigate();

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!otpPhase) {
      setOtpPhase(true);
      push("OTP sent in prototype mode. Use 123456.", "info");
      return;
    }

    if (otp !== "123456") {
      push("Invalid OTP in prototype flow.", "error");
      return;
    }

    setLoading(true);
    try {
      await register(form);
      push("Registration successful.", "success");
      nav("/dashboard");
    } catch (err: any) {
      push(err?.response?.data?.message || "Registration failed.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl card p-6">
      <h1 className="text-2xl font-bold">Citizen Registration</h1>
      <form onSubmit={submit} className="mt-4 grid gap-3 md:grid-cols-2">
        <input required placeholder="Full Name" className="rounded-lg border border-stone p-3" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required placeholder="Mobile Number" className="rounded-lg border border-stone p-3" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input required placeholder="Email" type="email" className="rounded-lg border border-stone p-3" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input required placeholder="Password" type="password" className="rounded-lg border border-stone p-3" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <input required placeholder="State" className="rounded-lg border border-stone p-3" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
        <input required placeholder="District" className="rounded-lg border border-stone p-3" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} />
        <select className="rounded-lg border border-stone p-3" value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value as "en" | "hi" })}>
          <option value="en">English</option>
          <option value="hi">Hindi - अपनी भाषा चुनें</option>
        </select>

        {otpPhase && (
          <input
            required
            placeholder="Enter OTP"
            className="rounded-lg border border-stone p-3"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
        )}

        <button className="md:col-span-2 rounded-lg bg-ink p-3 text-white disabled:opacity-50" disabled={loading} type="submit">
          {loading ? "Creating account..." : otpPhase ? "Verify OTP & Register" : "Continue to OTP"}
        </button>
      </form>
    </div>
  );
}
