// Temporary page. Replace each one with the real page on its build day.
export default function Placeholder({ title, day }) {
  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="rounded-xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
        <p className="mt-2 text-slate-500">Coming on {day}</p>
      </div>
    </div>
  );
}
