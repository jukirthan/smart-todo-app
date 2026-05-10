"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Task } from "@/types";
import { getTasks } from "@/utils/localStorage";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const total = tasks.length;
  const completed = useMemo(() => tasks.filter((t) => t.completed).length, [tasks]);
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <section>
      <div className="text-center">
        <h1 className=" mt-5 text-5xl font-bold  text-black-900">Smart Todo App</h1>
        <p className="mt-4 text-gray-600">
          Stay organised. Stay productive. One task at a time.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/tasks"
            className="rounded-lg bg-gray-900 px-6 py-3 font-medium text-white "
          >
            Manage Tasks
          </Link>
          <Link
            href="/signup"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 "
          >
            Get Started
          </Link>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-gray-200 bg-white p-6 text-center">
          <p className="text-3xl font-bold text-gray-900">{total}</p>
          <p className="mt-1 text-gray-600">Total Tasks</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-6 text-center">
          <p className="text-3xl font-bold text-gray-900">{pending}</p>
          <p className="mt-1 text-gray-600">Pending</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-6 text-center">
          <p className="text-3xl font-bold text-gray-900">{completed}</p>
          <p className="mt-1 text-gray-600">Completed</p>
        </article>
      </div>

      <div className="mt-5">
        <div className="h-2 w-full rounded-full bg-gray-200">
          <div
            className="h-2 rounded-full bg-gray-700 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-2 text-right text-sm text-gray-600">Progress: {percent}%</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900">Add Tasks Quickly</h2>
          <p className="mt-2 text-gray-600">Type your task and press Enter. Its that simple.</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900">Filter with Ease</h2>
          <p className="mt-2 text-gray-600">Switch between All, Pending, and Completed views.</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900">Saved Automatically</h2>
          <p className="mt-2 text-gray-600">All your tasks are stored in localStorage.</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900">Fully Responsive</h2>
          <p className="mt-2 text-gray-600">Works beautifully on desktop, tablet, and mobile.</p>
        </article>
      </div>
    </section>
  );
}
