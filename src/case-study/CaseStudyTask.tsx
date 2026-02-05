import { useMemo, useState } from "react";
import { useTasks } from "./useTask";
import type { Task } from "./taskTypes";

export default function CaseStudyTasks() {
  const {
    visibleTasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    removeTask,
    clearDone,
    stats,
  } = useTasks();

  const [title, setTitle] = useState("");
  const [priority, setPriority] =
    useState<Task["priority"]>("medium");

  const canSubmit = useMemo(
    () => title.trim().length >= 3,
    [title]
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    addTask(title, priority);
    setTitle("");
    setPriority("medium");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 space-y-6">

        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Task Manager
          </h1>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-xl font-semibold">{stats.total}</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-3">
            <p className="text-sm text-gray-500">Active</p>
            <p className="text-xl font-semibold">{stats.active}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <p className="text-sm text-gray-500">Done</p>
            <p className="text-xl font-semibold">{stats.done}</p>
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="flex gap-2"
        >
          <input
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Tambah task baru..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            className="border rounded-lg px-3"
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as Task["priority"])
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button
            type="submit"
            disabled={!canSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-lg disabled:opacity-40"
          >
            Add
          </button>
        </form>

        {/* FILTER */}
        <div className="flex justify-center gap-2">
          {["all", "active", "done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-1 rounded-full text-sm transition ${
                filter === f
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        {/* TASK LIST */}
        <div className="space-y-3">
          {visibleTasks.map((task) => (
            <div
              key={task.id}
              className="flex justify-between items-center bg-gray-50 rounded-lg px-4 py-3 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  className="w-4 h-4"
                />

                <div>
                  <p
                    className={`font-medium ${
                      task.done
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {task.title}
                  </p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${
                      task.priority === "high"
                        ? "bg-red-100 text-red-600"
                        : task.priority === "medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>
              </div>

              <button
                onClick={() => removeTask(task.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>

        {/* CLEAR DONE */}
        {stats.done > 0 && (
          <button
            onClick={clearDone}
            className="w-full bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100"
          >
            Clear Completed Tasks
          </button>
        )}
      </div>
    </div>
  );
}
