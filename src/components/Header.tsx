"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clearUser, getUser } from "@/utils/localStorage";

export default function Header() {
  const [name, setName] = useState<string>("");

  useEffect(() => {
    const user = getUser();
    setName(user?.name ?? "");
  }, []);

  const logout = () => {
    clearUser();
    setName("");
  };

  return (
    <header className="border-b ">
      <div className=" mt-3 flex  justify-between px-4 py-3">
        <p className="text-lg font-semibold text-gray-900">Smart Todo</p>
        <nav className="flex items-center gap-2 text-sm">
          <Link href="/" className="rounded px-3 py-1 text-gray-700 hover:bg-gray-100">
            Home
          </Link>
          <Link href="/tasks" className="rounded px-3 py-1 text-gray-700 hover:bg-gray-100">
            Tasks
          </Link>
          <Link
            href="/login"
            className="rounded border border-gray-300 px-3 py-1 text-gray-700 hover:bg-gray-100"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="rounded bg-gray-900 px-3 py-1 font-medium text-white hover:bg-gray-800"
          >
            Sign Up
          </Link>
        </nav>
      </div>
    
    </header>
  );
}
