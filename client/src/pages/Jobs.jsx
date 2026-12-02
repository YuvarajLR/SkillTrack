import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];
const todayStr = () => new Date().toLocaleDateString("en-CA");

export default function Jobs() {
  const [jobs, setJobs] = useLocalStorage("skilltrack-jobs", []);
  const [filter, setFilter] = useState("All");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [appliedDate, setAppliedDate] = useState(todayStr());
  const [link, setLink] = useState("");
  const [followUp, setFollowUp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    setJobs((prev) => [
      {
        id: Date.now(),
        company: company.trim(),
        role: role.trim(),
        status,
        appliedDate,
        link: link.trim(),
        followUp,
      },
      ...prev,
    ]);
    setCompany("");
    setRole("");
    setLink("");
    setFollowUp("");
  };

  const updateStatus = (id, newStatus) =>
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: newStatus } : j)));

  const deleteJob = (id) => setJobs((prev) => prev.filter((j) => j.id !== id));

  const visible = filter === "All" ? jobs : jobs.filter((j) => j.status === filter);
  const countOf = (s) => jobs.filter((j) => j.status === s).length;

  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="mb-6 grid grid-cols-4 gap-3">
        {STATUSES.map((s) => (
          <div key={s} className="rounded-xl bg-white p-3 text-center shadow-sm">
            <div className="text-lg font-bold text-indigo-600">{countOf(s)}</div>
            <div className="text-xs text-slate-500">{s}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mb-6 space-y-3 rounded-xl bg-white p-5 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Add application</h1>

        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm text-slate-600">
            Company
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            />
          </label>
          <label className="text-sm text-slate-600">
            Role
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            />
          </label>
          <label className="text-sm text-slate-600">
            Status
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            >
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="text-sm text-slate-600">
            Applied on
            <input
              type="date"
              value={appliedDate}
              onChange={(e) => setAppliedDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            />
          </label>
          <label className="text-sm text-slate-600">
            Job link
            <input
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://..."
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            />
          </label>
          <label className="text-sm text-slate-600">
            Follow-up date
            <input
              type="date"
              value={followUp}
              onChange={(e) => setFollowUp(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            />
          </label>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Add application
        </button>
      </form>

      <div className="mb-3 flex flex-wrap gap-2">
        {["All", ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full px-3 py-1 text-sm ${
              filter === s
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-600 shadow-sm hover:bg-slate-100"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {visible.length === 0 && (
          <p className="text-center text-slate-500">No applications here yet.</p>
        )}
        {visible.map((job) => (
          <div key={job.id} className="rounded-xl bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-medium text-slate-900">{job.company}</div>
                <div className="text-sm text-slate-600">{job.role}</div>
                <div className="mt-1 text-xs text-slate-500">
                  Applied {job.appliedDate}
                  {job.followUp && ` · Follow up ${job.followUp}`}
                </div>
                {job.link && (
                  <a
                    href={job.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-indigo-600 hover:underline"
                  >
                    Open job link
                  </a>
                )}
              </div>
              <select
                value={job.status}
                onChange={(e) => updateStatus(job.id, e.target.value)}
                className="rounded-lg border border-slate-300 p-1 text-sm"
              >
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <button
              onClick={() => deleteJob(job.id)}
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