export default function Footer() {
  return (
    <footer className="mt-12 border-t border-stone bg-white">
      <div className="container-gov grid gap-4 py-8 text-sm text-slate-600 md:grid-cols-3">
        <div>
          <h4 className="font-semibold text-ink">JanSetu</h4>
          <p className="mt-2">Prototype for Ideathon demonstration. This is not an official Government of India portal.</p>
        </div>
        <div>
          <h4 className="font-semibold text-ink">Emergency Notice</h4>
          <p className="mt-2">JanSetu is not a replacement for emergency services. For immediate danger, contact emergency authorities.</p>
        </div>
        <div>
          <h4 className="font-semibold text-ink">Prototype SLA</h4>
          <p className="mt-2">Escalation timelines shown are JanSetu Prototype SLA for demo use, not legal timelines.</p>
        </div>
      </div>
    </footer>
  );
}
