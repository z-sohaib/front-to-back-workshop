"use client";

import { useEffect, useState } from "react";
import { Task } from "@/types/task";
import {
  fetchTasks,
  addTask,
  updateTask,
  removeTask,
} from "@/services/tasks.service";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    const loadTasks = async () => {
      const tasks = await fetchTasks();
      setTasks(tasks);
    };
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const tasks = await fetchTasks();
    setTasks(tasks);
  };

  // Create
  const createTask = async () => {
    if (!title.trim()) return;
    await addTask(title);
    setTitle("");
    loadTasks();
  };

  // Toggle
  const toggleTask = async (id: number, completed: boolean) => {
    await updateTask(id, completed);
    loadTasks();
  };

  // Delete
  const deleteTask = async (id: number) => {
    await removeTask(id);
    loadTasks();
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-2xl">
        {/* HEADER */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Task Manager (CRUD)
        </h1>

        {/* CREATE TASK CARD */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Add New Task
          </h2>

          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="e.g. Learn TypeScript"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <button
              onClick={createTask}
              className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg transition-colors"
            >
              Add
            </button>
          </div>
        </div>

        {/* TASK LIST */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Your Tasks
          </h2>

          {tasks.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No tasks yet 🎉</p>
          ) : (
            <ul className="space-y-3">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between bg-gray-100 hover:bg-gray-200 transition-colors px-4 py-3 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={(e) => toggleTask(task.id, e.target.checked)}
                      className="h-5 w-5 cursor-pointer"
                    />

                    <span
                      className={`text-gray-800 ${
                        task.completed ? "line-through opacity-60" : ""
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
