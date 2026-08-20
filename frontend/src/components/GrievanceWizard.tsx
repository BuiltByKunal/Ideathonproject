import { Mic, Upload, AlertTriangle } from "lucide-react";
import { useMemo, useState } from "react";
import api from "../services/api";
import { CATEGORIES } from "../utils/constants";
import { useToast } from "../hooks/useToast";
import MapPicker from "./MapPicker";
import type { AIClassification, Complaint } from "../types";

interface Props {
  onSubmitted: (complaint: Complaint) => void;
}

export default function GrievanceWizard({ onSubmitted }: Props) {
  const [step, setStep] = useState(1);
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [location, setLocation] = useState({
    state: "Delhi",
    district: "New Delhi",
    cityVillage: "",
    latitude: 28.6139,
    longitude: 77.209
  });
  const [category, setCategory] = useState("Roads & Infrastructure");
  const [ai, setAi] = useState<AIClassification | null>(null);
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [incidentType, setIncidentType] = useState("");
  const [loading, setLoading] = useState(false);

  const { push } = useToast();

  const isCrime = useMemo(() => category === "Crime/Incident", [category]);

  async function runClassification() {
    if (!description.trim()) {
      push("Please describe your problem.", "error");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post("/complaints/classify", { text: description });
      setAi(data);
      setCategory(data.category || category);
      setPriority(data.priority || "Medium");
      setStep(4);
    } catch {
      push("AI classification could not be completed.", "error");
    } finally {
      setLoading(false);
    }
  }

  async function submitComplaint() {
    setLoading(true);
    try {
      const evidence = files.map((f) => f.name);
      const { data } = await api.post("/complaints", {
        description,
        category,
        priority,
        location,
        evidence,
        title: incidentType ? `Incident: ${incidentType}` : undefined
      });
      push("Complaint registered successfully.", "success");
      onSubmitted(data.complaint);
    } catch {
      push("Your complaint could not be submitted. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-bold">Submit Grievance</h3>
        <span className="text-xs text-slate-500">Step {step} of 4</span>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <label className="block text-sm font-semibold">What happened?</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="h-40 w-full rounded-xl border border-stone p-3"
            placeholder="Describe the issue in detail"
            aria-label="Complaint description"
          />
          <div className="flex flex-wrap gap-2">
            <button className="rounded-lg border border-stone px-3 py-2 text-sm" type="button" onClick={() => push("Voice input is a prototype feature in this demo build.", "info")}>
              <Mic size={14} className="mr-1 inline" /> Voice Input (Prototype)
            </button>
            <label className="rounded-lg border border-stone px-3 py-2 text-sm">
              <Upload size={14} className="mr-1 inline" /> Upload Evidence
              <input
                type="file"
                multiple
                className="hidden"
                onChange={(e) => setFiles(Array.from(e.target.files || []))}
                accept="image/*,video/*,.pdf,.doc,.docx"
              />
            </label>
            <span className="text-xs text-slate-600">{files.length} file(s) selected</span>
          </div>
          <div className="flex justify-end">
            <button onClick={() => setStep(2)} className="rounded-lg bg-ink px-4 py-2 text-white" type="button">
              Next: Location
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <input className="rounded-lg border border-stone p-2" placeholder="State" value={location.state} onChange={(e) => setLocation({ ...location, state: e.target.value })} />
            <input className="rounded-lg border border-stone p-2" placeholder="District" value={location.district} onChange={(e) => setLocation({ ...location, district: e.target.value })} />
            <input className="rounded-lg border border-stone p-2" placeholder="City/Village" value={location.cityVillage} onChange={(e) => setLocation({ ...location, cityVillage: e.target.value })} />
            <button
              type="button"
              className="rounded-lg border border-jade bg-jade/10 p-2 text-sm text-jade"
              onClick={() => {
                if (!navigator.geolocation) return push("Geolocation unavailable.", "error");
                navigator.geolocation.getCurrentPosition(
                  (pos) => {
                    setLocation({ ...location, latitude: pos.coords.latitude, longitude: pos.coords.longitude });
                    push("Current location applied.", "success");
                  },
                  () => push("Unable to determine location. You can select it manually.", "error")
                );
              }}
            >
              Use Current Location
            </button>
          </div>

          <MapPicker latitude={location.latitude} longitude={location.longitude} onChange={(lat, lng) => setLocation({ ...location, latitude: lat, longitude: lng })} />

          <div className="grid gap-3 md:grid-cols-2">
            <input className="rounded-lg border border-stone p-2" value={location.latitude} onChange={(e) => setLocation({ ...location, latitude: Number(e.target.value) })} />
            <input className="rounded-lg border border-stone p-2" value={location.longitude} onChange={(e) => setLocation({ ...location, longitude: Number(e.target.value) })} />
          </div>

          <div className="flex justify-between">
            <button onClick={() => setStep(1)} className="rounded-lg border border-stone px-4 py-2" type="button">Back</button>
            <button onClick={() => setStep(3)} className="rounded-lg bg-ink px-4 py-2 text-white" type="button">Next: Category</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <label className="block text-sm font-semibold">Select Category</label>
          <select className="w-full rounded-lg border border-stone p-3" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {isCrime && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <p className="font-semibold">Important</p>
              <p className="mt-1">JanSetu is not an emergency response service and does not replace police emergency services or the official FIR process.</p>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                <button type="button" onClick={() => { setIncidentType("Immediate danger"); push("For immediate danger call emergency services first.", "error"); }} className="rounded-lg border border-red-300 px-3 py-2 text-left">Immediate danger</button>
                <button type="button" onClick={() => setIncidentType("Crime/incident report")} className="rounded-lg border border-red-300 px-3 py-2 text-left">Crime/incident report</button>
                <button type="button" onClick={() => setIncidentType("Suspicious activity")} className="rounded-lg border border-red-300 px-3 py-2 text-left">Suspicious activity</button>
                <button type="button" onClick={() => setIncidentType("Cybercrime / safety concern")} className="rounded-lg border border-red-300 px-3 py-2 text-left">Cybercrime / safety concern</button>
              </div>
              {incidentType && <p className="mt-2 font-semibold">Selected report type: {incidentType}</p>}
              <p className="mt-2">For immediate danger call emergency services first.</p>
            </div>
          )}

          <div className="flex justify-between">
            <button onClick={() => setStep(2)} className="rounded-lg border border-stone px-4 py-2" type="button">Back</button>
            <button onClick={runClassification} disabled={loading} className="rounded-lg bg-ink px-4 py-2 text-white disabled:opacity-50" type="button">
              {loading ? "Analyzing..." : "Next: AI Classification"}
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <h4 className="text-lg font-semibold">AI Suggested Classification</h4>
          {ai ? (
            <div className="rounded-xl bg-mist p-4 text-sm">
              <p>Category: {ai.category}</p>
              <p>Department: {ai.department}</p>
              <p>Priority: {ai.priority}</p>
              <p>Confidence: {ai.confidence}%</p>
              <p className="mt-2 text-slate-600">Reason: {ai.explanation}</p>
            </div>
          ) : (
            <p className="text-sm text-slate-600">AI analysis unavailable, manual category will be used.</p>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            <select className="rounded-lg border border-stone p-3" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <select className="rounded-lg border border-stone p-3" value={priority} onChange={(e) => setPriority(e.target.value as "Low" | "Medium" | "High")}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          {isCrime && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              <AlertTriangle size={18} />
              <p>JanSetu complaint submission does not automatically create an FIR. This route is a prototype integration flow.</p>
            </div>
          )}

          <div className="flex justify-between">
            <button onClick={() => setStep(3)} className="rounded-lg border border-stone px-4 py-2" type="button">Back</button>
            <button onClick={submitComplaint} disabled={loading} className="rounded-lg bg-jade px-4 py-2 text-white disabled:opacity-50" type="button">
              {loading ? "Submitting..." : "Confirm Classification & Submit"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
