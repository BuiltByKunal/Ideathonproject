export default function StatCard({
  label,
  value,
  tone = "default"
}: {
  label: string;
  value: string | number;
  tone?: "default" | "good" | "warn";
}) {
  const toneClass = tone === "good" ? "bg-jade/10 text-jade" : tone === "warn" ? "bg-saffron/10 text-saffron" : "bg-mist text-ink";

  return (
    <div className="card p-4">
      <div className={`badge ${toneClass}`}>{label}</div>
      <p className="mt-3 text-2xl font-bold">{value}</p>
    </div>
  );
}
