"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { getUser } from "@/utils/localStorage";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const user = getUser();
    if (!user || user.email !== email || user.password !== password) {
      setError("Invalid email or password");
      return;
    }
    router.push("/");
  };

  return (
    <section className="mx-auto mt-10 max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900">Login</h1>
      <form className="mt-4 space-y-3" onSubmit={onSubmit}>
        <input
          className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder:text-gray-400"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder:text-gray-400"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="w-full rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-800" type="submit">
          Sign In
        </button>
      </form>
      {error ? <p className="mt-3 text-sm text-red-400">{error}</p> : null}
      <p className="mt-3 text-sm text-gray-600">
        No account?{" "}
        <Link className="text-gray-900 underline underline-offset-2" href="/signup">
          Signup
        </Link>
      </p>
    </section>
  );
}
