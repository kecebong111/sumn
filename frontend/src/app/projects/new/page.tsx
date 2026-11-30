import Link from "next/link";
import { submitProject } from "./actions";
import { headers, cookies } from "next/headers";
import { LogoutButton } from "@/features/auth/presentation/logout-button";

const fields = [
  { name: "name", label: "Project name", placeholder: "e.g. Campus navigation app", maxLength: 100 },
  { name: "githubUrl", label: "GitHub repository URL", placeholder: "https://github.com/owner/repository", maxLength: 500 },
  { name: "language", label: "Main programming language", placeholder: "e.g. TypeScript", maxLength: 50 },
] as const;

export default async function NewProjectPage({ searchParams }: PageProps<"/projects/new">) {
  const params = await searchParams;
  const error = Array.isArray(params.error) ? params.error[0] : params.error;
  const cookieHeader = (await cookies()).toString();
  const host = (await headers()).get("host");
  const apiUrl = process.env.API_URL ?? (host?.includes("localhost") ? "http://localhost:4000" : "http://127.0.0.1:4000");
  const authResponse = await fetch(`${apiUrl}/api/auth/me`, { headers: { cookie: cookieHeader }, cache: "no-store" }).catch(() => null);
  const session = authResponse?.ok ? await authResponse.json() as { user: { email: string } | null } : null;

  return (
    <main className="min-h-screen bg-[#10110f] px-5 py-10 text-[#f0f0e9] sm:py-16">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="inline-flex min-h-11 items-center text-sm text-[#a4a79e] transition-colors hover:text-white">Back to projects</Link>
        <div className="mt-8 border-b border-[#30352d] pb-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c6ed72]">Community project index</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em]">Submit a project</h1>
          <p className="mt-3 text-sm leading-6 text-[#a4a79e]">Share an open-source repository with the UGM computer science community.</p>
        </div>

        {error ? <p className="mt-6 border border-[#6b3933] bg-[#211513] px-4 py-3 text-sm text-[#f0b6a9]" role="alert">{error}</p> : null}

        {session?.user ? <><div className="mt-6 flex items-center justify-between border border-[#30352d] bg-[#171916] px-4 py-3 text-sm"><span className="text-[#a4a79e]">Submitting as <strong className="font-medium text-[#f0f0e9]">{session.user.email}</strong></span><LogoutButton /></div><form action={submitProject} className="mt-7 space-y-5">
          {fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-2 block text-sm font-medium">{field.label}</label>
              <input id={field.name} name={field.name} placeholder={field.placeholder} maxLength={field.maxLength} required className="h-12 w-full rounded-md border border-[#3a4036] bg-[#171916] px-3.5 text-sm text-[#f0f0e9] placeholder:text-[#777c72] transition-colors hover:border-[#59614f] focus:border-[#c6ed72] focus:outline-none focus:ring-1 focus:ring-[#c6ed72]" />
            </div>
          ))}
          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-medium">Short description</label>
            <textarea id="description" name="description" placeholder="What does the project do, and how can others contribute?" minLength={10} maxLength={5000} required rows={5} className="w-full resize-y rounded-md border border-[#3a4036] bg-[#171916] px-3.5 py-3 text-sm leading-6 text-[#f0f0e9] placeholder:text-[#777c72] transition-colors hover:border-[#59614f] focus:border-[#c6ed72] focus:outline-none focus:ring-1 focus:ring-[#c6ed72]" />
          </div>
          <div className="flex flex-col gap-3 border-t border-[#30352d] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-xs leading-5 text-[#858a80]">Listings must link to a public GitHub repository.</p>
            <button type="submit" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#c6ed72] px-5 text-sm font-semibold text-[#17200b] transition-colors hover:bg-[#d7f69a] active:bg-[#b6df5d]">Add to directory</button>
          </div>
        </form></> : <p className="mt-7 border border-[#30352d] bg-[#171916] px-5 py-5 text-sm leading-6 text-[#a4a79e]">Log in with a registered account to submit a project. <Link href="/login?next=%2Fprojects%2Fnew" className="font-medium text-[#c6ed72] underline-offset-4 hover:underline">Log in</Link></p>}
      </div>
    </main>
  );
}
