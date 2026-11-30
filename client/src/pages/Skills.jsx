import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import ProgressBar from "../components/ProgressBar";
import { roadmap } from "../data/roadmap";

const percentDone = (topics) =>
  topics.length === 0
    ? 0
    : Math.round((topics.filter((t) => t.done).length / topics.length) * 100);

export default function Skills() {
  const [skills, setSkills] = useLocalStorage("skilltrack-skills", roadmap);
  const [openId, setOpenId] = useState(skills[0]?.id);

  const toggleTopic = (skillId, topicId) => {
    setSkills((prev) =>
      prev.map((skill) =>
        skill.id !== skillId
          ? skill
          : {
              ...skill,
              topics: skill.topics.map((t) =>
                t.id === topicId ? { ...t, done: !t.done } : t
              ),
            }
      )
    );
  };

  const resetAll = () => {
    if (window.confirm("Reset all progress?")) setSkills(roadmap);
  };

  const allTopics = skills.flatMap((s) => s.topics);
  const overall = percentDone(allTopics);

  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-900">My Roadmap</h1>
          <span className="text-lg font-bold text-indigo-600">{overall}%</span>
        </div>
        <ProgressBar percent={overall} />
        <p className="mt-2 text-sm text-slate-500">
          {allTopics.filter((t) => t.done).length} of {allTopics.length} topics
          done
        </p>
      </div>

      <div className="space-y-3">
        {skills.map((skill) => {
          const percent = percentDone(skill.topics);
          const isOpen = openId === skill.id;

          return (
            <div key={skill.id} className="rounded-xl bg-white shadow-sm">
              <button
                onClick={() => setOpenId(isOpen ? null : skill.id)}
                className="w-full p-4 text-left"
              >
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold text-slate-900">
                      {skill.name}
                    </h2>
                    <p className="text-xs text-slate-500">{skill.weeks}</p>
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {percent}%
                  </span>
                </div>
                <ProgressBar percent={percent} />
              </button>

              {isOpen && (
                <ul className="border-t border-slate-100 px-4 py-2">
                  {skill.topics.map((topic) => (
                    <li key={topic.id}>
                      <label className="flex cursor-pointer items-center gap-3 py-2">
                        <input
                          type="checkbox"
                          checked={topic.done}
                          onChange={() => toggleTopic(skill.id, topic.id)}
                          className="h-4 w-4 accent-indigo-600"
                        />
                        <span
                          className={
                            topic.done
                              ? "text-slate-400 line-through"
                              : "text-slate-800"
                          }
                        >
                          {topic.title}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={resetAll}
        className="mt-6 text-sm text-slate-500 underline hover:text-slate-700"
      >
        Reset all progress
      </button>
    </div>
  );
}
