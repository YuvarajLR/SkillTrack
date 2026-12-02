import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import Skills from "./pages/Skills";
import Placeholder from "./pages/Placeholder";
import DailyLog from "./pages/DailyLog";
import Practice from "./pages/Practice";
import Jobs from "./pages/Jobs";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/skills", label: "Skills" },
  { to: "/log", label: "Daily Log" },
  { to: "/practice", label: "Practice" },
  { to: "/jobs", label: "Jobs" },
];

function Navbar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center gap-1 overflow-x-auto px-4 py-3">
        <span className="mr-3 font-bold text-indigo-600">SkillTrack</span>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Placeholder title="Dashboard" day="Day 7" />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/log" element={<DailyLog />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/jobs" element={<Jobs />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}