"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

type AuthFormProps = { mode: "login" | "register" };

export function AuthForm({ mode }: AuthFormProps) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const isRegister = mode === "register";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: formData.get("email"), password: formData.get("password") }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error ?? "Could not sign you in.");
        return;
      }
      const next = searchParams.get("next");
      router.push(next?.startsWith("/") && !next.startsWith("//") ? next : "/");
      router.refresh();
    } catch {
      setError("Could not reach the authentication service.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={320} className="h-12 w-full rounded-md border border-[#3a4036] bg-[#171916] px-3.5 text-sm text-[#f0f0e9] placeholder:text-[#777c72] hover:border-[#59614f] focus:border-[#c6ed72] focus:outline-none focus:ring-1 focus:ring-[#c6ed72]" />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label>
        <input id="password" name="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} required minLength={isRegister ? 8 : undefined} maxLength={128} className="h-12 w-full rounded-md border border-[#3a4036] bg-[#171916] px-3.5 text-sm text-[#f0f0e9] placeholder:text-[#777c72] hover:border-[#59614f] focus:border-[#c6ed72] focus:outline-none focus:ring-1 focus:ring-[#c6ed72]" />
        {isRegister ? <p className="mt-2 text-xs text-[#a4a79e]">Use at least 8 characters.</p> : null}
      </div>
      {error ? <p role="alert" className="border border-[#6b3933] bg-[#211513] px-4 py-3 text-sm text-[#f0b6a9]">{error}</p> : null}
      <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#c6ed72] px-5 text-sm font-semibold text-[#17200b] transition-colors hover:bg-[#d7f69a] active:bg-[#b6df5d] disabled:cursor-not-allowed disabled:opacity-60">
        {pending ? "Please wait…" : isRegister ? "Create account" : "Log in"}
      </button>
      <p className="text-center text-sm text-[#a4a79e]">
        {isRegister ? "Already have an account? " : "New to sumn? "}
        <Link href={isRegister ? "/login" : "/register"} className="font-medium text-[#c6ed72] underline-offset-4 hover:underline">
          {isRegister ? "Log in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
