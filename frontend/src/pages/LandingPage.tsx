import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";

export default function LandingPage() {
  return (
    <div className="space-y-8">
      <section className="card overflow-hidden p-8">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="badge bg-jade/10 text-jade">JanSetu Ideathon Prototype</p>
            <h1 className="mt-4 text-4xl font-black leading-tight font-display text-ink">Your Problem. Our System. Accountable Action.</h1>
            <p className="mt-4 text-slate-700">Report government service issues, civic problems and eligible incidents through one unified platform and track every step of the resolution.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/submit" className="rounded-xl bg-jade px-5 py-3 text-sm font-semibold text-white">Report a Problem</Link>
              <Link to="/track" className="rounded-xl border border-ink px-5 py-3 text-sm font-semibold">Track Complaint</Link>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-ink to-jade p-6 text-white">
            <p className="text-sm font-semibold">Emergency?</p>
            <p className="mt-2 text-sm">JanSetu is not a replacement for emergency services. For immediate danger, contact the appropriate emergency authority.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Complaints Registered" value="12,540+" />
        <StatCard label="Resolved" value="9,820+" tone="good" />
        <StatCard label="Resolution Rate" value="87%" tone="good" />
        <StatCard label="Avg First Response" value="18 hrs" tone="warn" />
      </section>

      <section className="card p-6">
        <h2 className="text-2xl font-bold">No department hunting. No lost complaints. No uncertainty.</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-5">
          {["Citizen describes the problem", "JanSetu identifies category and department", "Complaint assigned to authority", "Citizen tracks updates", "Resolved or escalated"]
            .map((step, idx) => (
              <div key={step} className="rounded-xl border border-stone p-3 text-sm">
                <p className="font-semibold">Step {idx + 1}</p>
                <p className="mt-1 text-slate-600">{step}</p>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
