const faqs = [
  {
    q: "Do I need to know the responsible department before submitting?",
    a: "No. JanSetu routes your grievance to the likely department.",
  },
  {
    q: "Is JanSetu an emergency service?",
    a: "No. For immediate danger, contact emergency authorities first.",
  },
  {
    q: "Are SLA timelines legal mandates?",
    a: "No. Timelines are JanSetu Prototype SLA for demonstration only.",
  }
];

export default function FAQPage() {
  return (
    <div className="card p-6">
      <h1 className="text-3xl font-bold font-display">FAQ</h1>
      <div className="mt-4 space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="rounded-xl border border-stone p-3">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-2 text-sm text-slate-700">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
