"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

type AuthFormProps = { mode: "login" | "register" };

export function AuthForm({ mode }: AuthFormProps) {
  return <Suspense fallback={<p className="mt-8 text-sm text-[#456255]">Loading sign-in form…</p>}><AuthFormContent mode={mode} /></Suspense>;
}

function AuthFormContent({ mode }: AuthFormProps) {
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
        body: JSON.stringify({
          ...(isRegister ? { username: formData.get("username") } : {}),
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });
      const result = await response.json() as { error?: string; user?: { username: string } };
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
      {isRegister ? <div>
        <label htmlFor="username" className="mb-2 block text-sm font-medium text-[#244d43]">Username</label>
        <input id="username" name="username" type="text" autoComplete="username" required minLength={3} maxLength={30} pattern="[A-Za-z0-9_]+" aria-describedby="username-hint" className="h-12 w-full rounded-lg border border-[#637e69] bg-[#fffdf4] px-3.5 text-sm text-[#173b32] placeholder:text-[#536b5d] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]" />
        <p id="username-hint" className="mt-2 text-xs text-[#456255]">3–30 characters: letters, numbers, or underscores.</p>
      </div> : null}
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#244d43]">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={320} className="h-12 w-full rounded-lg border border-[#637e69] bg-[#fffdf4] px-3.5 text-sm text-[#173b32] placeholder:text-[#536b5d] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]" />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#244d43]">Password</label>
        <input id="password" name="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} required minLength={isRegister ? 8 : undefined} maxLength={128} className="h-12 w-full rounded-lg border border-[#637e69] bg-[#fffdf4] px-3.5 text-sm text-[#173b32] placeholder:text-[#536b5d] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]" />
        {isRegister ? <p className="mt-2 text-xs text-[#456255]">Use at least 8 characters.</p> : null}
      </div>
      {error ? <p role="alert" className="border border-[#b77557] bg-[#fff0e3] px-4 py-3 text-sm text-[#713c2d]">{error}</p> : null}
      <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#225b50] px-5 text-sm font-semibold text-[#fff9e9] transition-colors hover:bg-[#17463e] active:bg-[#123a33] disabled:cursor-not-allowed disabled:opacity-60">
        {pending ? "Please wait…" : isRegister ? "Create account" : "Log in"}
      </button>
      <p className="text-center text-sm text-[#456255]">
        {isRegister ? "Already have an account? " : "New to sumn? "}
        <Link href={isRegister ? "/login" : "/register"} className="font-semibold text-[#8d482e] underline decoration-[#c68b43] underline-offset-4 hover:text-[#633821]">
          {isRegister ? "Log in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
