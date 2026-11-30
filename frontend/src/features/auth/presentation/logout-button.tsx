"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function logout() {
    setPending(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return <button type="button" onClick={logout} disabled={pending} className="min-h-11 text-sm text-[#456255] underline-offset-4 hover:text-[#8d482e] hover:underline disabled:cursor-not-allowed disabled:opacity-60">{pending ? "Logging out…" : "Log out"}</button>;
}
