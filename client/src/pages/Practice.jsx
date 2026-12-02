import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import ProgressBar from "../components/ProgressBar";

const GOAL = 100;
const todayStr = () => new Date().toLocaleDateString("en-CA");

export default function Practice() {
  const [items, setItems] = useLocalStorage("skilltrack-practice", []);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("DSA");
  const [difficulty, setDifficulty] = useState("Easy");
  const [date, setDate] = useState(todayStr());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setItems((prev) => [
      { id: Date.now(), title: title.trim(), type, difficulty, date },
      ...prev,
    ]);
    setTitle("");
  };

  const deleteItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const dsaCount = items.filter((i) => i.type === "DSA").length;
  const sqlCount = items.filter((i) => i.type === "SQL").length;
  const percent = Math.min(100, Math.round((items.length / GOAL) * 100));

  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-900">Practice</h1>
          <span className="font-bold text-indigo-600">
            {items.length} / {GOAL}
          </span>
        </div>
        <ProgressBar percent={percent} />
        <p className="mt-2 text-sm text-slate-500">
          DSA: {dsaCount} · SQL: {sqlCount}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-6 space-y-3 rounded-xl bg-white p-5 shadow-sm">
        <label className="block text-sm text-slate-600">
          Problem title
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Two Sum"
            className="mt-1 w-full rounded-lg border border-slate-300 p-2"
          />
        </label>

        <div className="grid grid-cols-3 gap-3">
          <label className="text-sm text-slate-600">
            Type
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            >
              <option>DSA</option>
              <option>SQL</option>
            </select>
          </label>
          <label className="text-sm text-slate-600">
            Difficulty
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </label>
          <label className="text-sm text-slate-600">
            Date
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            />
          </label>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Add problem
        </button>
      </form>

      <div className="space-y-2">
        {items.length === 0 && (
          <p className="text-center text-slate-500">No problems yet. Add your first one above.</p>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm"
          >
            <div>
              <div className="font-medium text-slate-900">{item.title}</div>
              <div className="text-xs text-slate-500">
                {item.type} · {item.difficulty} · {item.date}
              </div>
            </div>
            <button
              onClick={() => deleteItem(item.id)}
              className="text-xs text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}