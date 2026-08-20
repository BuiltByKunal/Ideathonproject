const steps = [
  "Citizen describes the problem.",
  "JanSetu identifies category and department.",
  "Complaint is assigned to the responsible authority.",
  "Citizen tracks progress in real time.",
  "Complaint is resolved or escalated."
];

export default function HowItWorksPage() {
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-3xl font-bold font-display">How It Works</h1>
        <p className="mt-2 text-slate-700">No department hunting. No lost complaints. No uncertainty.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-5">
        {steps.map((s, i) => (
          <div key={s} className="card p-4">
            <p className="badge bg-ink text-white">Step {i + 1}</p>
            <p className="mt-3 text-sm text-slate-700">{s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
