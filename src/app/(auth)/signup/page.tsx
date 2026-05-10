"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { saveUser } from "@/utils/localStorage";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    saveUser({ name, email, password });
    router.push("/login");
  };

  return (
    <section className="mx-auto mt-10 max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900">Signup</h1>
      <form className="mt-4 space-y-3" onSubmit={onSubmit}>
        <input
          className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder:text-gray-400"
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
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
        <input
          className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder:text-gray-400"
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <button className="w-full rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-800" type="submit">
          Create Account
        </button>
      </form>
      {error ? <p className="mt-3 text-sm text-red-400">{error}</p> : null}
      <p className="mt-3 text-sm text-gray-600">
        Already have account?{" "}
        <Link className="text-gray-900 underline underline-offset-2" href="/login">
          Login
        </Link>
      </p>
    </section>
  );
}
