import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

// Local date as YYYY-MM-DD
const toDateString = (d) => d.toLocaleDateString("en-CA");

function calcStreak(logs) {
  const dates = new Set(logs.map((l) => l.date));
  const d = new Date();
  // if today isn't logged yet, count from yesterday
  if (!dates.has(toDateString(d))) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (dates.has(toDateString(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

function hoursThisWeek(logs) {
  const start = new Date();
  start.setDate(start.getDate() - 6);
  const startStr = toDateString(start);
  return logs
    .filter((l) => l.date >= startStr)
    .reduce((sum, l) => sum + l.hours, 0);
}

export default function DailyLog() {
  const [logs, setLogs] = useLocalStorage("skilltrack-logs", []);
  const [date, setDate] = useState(toDateString(new Date()));
  const [hours, setHours] = useState("");
  const [notes, setNotes] = useState("");
  const [committed, setCommitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const h = parseFloat(hours);
    if (!date || isNaN(h) || h <= 0) return;

    const newLog = { id: Date.now(), date, hours: h, notes: notes.trim(), committed };
    setLogs((prev) => [newLog, ...prev]);
    setHours("");
    setNotes("");
    setCommitted(false);
  };

  const deleteLog = (id) => setLogs((prev) => prev.filter((l) => l.id !== id));

  const sorted = [...logs].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="mx-auto max-w-3xl p-4">
      {/* Stats */}
      <div className="mb-6 grid grid-cols-3 gap-3">
        <Stat label="Streak" value={`${calcStreak(logs)} days`} />
        <Stat label="This week" value={`${hoursThisWeek(logs)} h`} />
        <Stat label="Total logs" value={logs.length} />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-3 rounded-xl bg-white p-5 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Log today</h1>

        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm text-slate-600">
            Date
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            />
          </label>
          <label className="text-sm text-slate-600">
            Hours studied
            <input
              type="number"
              step="0.5"
              min="0"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              placeholder="e.g. 3"
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            />
          </label>
        </div>

        <label className="block text-sm text-slate-600">
          What did you learn?
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="e.g. Learned useEffect and fetched data from an API"
            className="mt-1 w-full rounded-lg border border-slate-300 p-2"
          />
        </label>

        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={committed}
            onChange={(e) => setCommitted(e.target.checked)}
            className="h-4 w-4 accent-indigo-600"
          />
          I pushed a commit to GitHub today
        </label>

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Add log
        </button>
      </form>

      {/* List */}
      <div className="space-y-3">
        {sorted.length === 0 && (
          <p className="text-center text-slate-500">No logs yet. Add your first one above.</p>
        )}
        {sorted.map((log) => (
          <div key={log.id} className="rounded-xl bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-900">{log.date}</span>
              <span className="text-sm text-slate-600">
                {log.hours} h {log.committed && "· ✅ committed"}
              </span>
            </div>
            {log.notes && <p className="mt-1 text-sm text-slate-700">{log.notes}</p>}
            <button
              onClick={() => deleteLog(log.id)}
              className="mt-2 text-xs text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl bg-white p-4 text-center shadow-sm">
      <div className="text-lg font-bold text-indigo-600">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}