import Link from "next/link";
import { submitProject } from "./actions";
import { headers, cookies } from "next/headers";
import { LogoutButton } from "@/features/auth/presentation/logout-button";
import { projectIntents } from "@/features/projects/domain/courses";
import { CoursePicker } from "@/features/projects/presentation/course-picker";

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
  const session = authResponse?.ok ? await authResponse.json() as { user: { username: string } | null } : null;

  return (
    <main className="min-h-screen bg-[#eaf3e9] px-5 py-10 text-[#173b32] sm:py-16">
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#dbc991] bg-[#fff9e9] p-6 shadow-[0_18px_60px_rgba(47,83,69,0.12)] sm:p-9">
        <Link href="/" className="inline-flex min-h-11 items-center text-sm font-medium text-[#456255] hover:text-[#8d482e]">Back to projects</Link>
        <div className="mt-5 border-b border-[#d5c58f] pb-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8d482e]">Community project index</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.05em] text-[#17463e]">Share what you&apos;re building</h1>
          <p className="mt-3 text-sm leading-6 text-[#456255]">Add an open-source project for the UGM computer science community.</p>
        </div>

        {error ? <p className="mt-6 border border-[#b77557] bg-[#fff0e3] px-4 py-3 text-sm text-[#713c2d]" role="alert">{error}</p> : null}

        {session?.user ? <><div className="mt-6 flex items-center justify-between border border-[#a1b7a3] bg-[#e8f1e8] px-4 py-3 text-sm"><span className="text-[#456255]">Submitting as <strong className="font-semibold text-[#17463e]">{session.user.username}</strong></span><LogoutButton /></div><form action={submitProject} className="mt-7 space-y-5">
          {fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-2 block text-sm font-medium text-[#244d43]">{field.label}</label>
              <input id={field.name} name={field.name} placeholder={field.placeholder} maxLength={field.maxLength} required className="h-12 w-full rounded-lg border border-[#637e69] bg-[#fffdf4] px-3.5 text-sm text-[#173b32] placeholder:text-[#536b5d] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]" />
            </div>
          ))}
          <CoursePicker />
          <div>
            <label htmlFor="intent" className="mb-2 block text-sm font-medium text-[#244d43]">What are you looking for?</label>
            <select id="intent" name="intent" required defaultValue="SHOWCASE" className="h-12 w-full rounded-lg border border-[#637e69] bg-[#fffdf4] px-3.5 text-sm text-[#173b32] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]">
              {projectIntents.map((intent) => <option key={intent.value} value={intent.value}>{intent.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-medium text-[#244d43]">Short description</label>
            <textarea id="description" name="description" placeholder="What does it do, and how can others contribute?" minLength={10} maxLength={5000} required rows={5} className="w-full resize-y rounded-lg border border-[#637e69] bg-[#fffdf4] px-3.5 py-3 text-sm leading-6 text-[#173b32] placeholder:text-[#536b5d] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]" />
          </div>
          <div className="flex flex-col gap-3 border-t border-[#d5c58f] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-xs leading-5 text-[#536b5d]">Listings must link to a public GitHub repository.</p>
            <button type="submit" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#225b50] px-5 text-sm font-semibold text-[#fff9e9] transition-colors hover:bg-[#17463e] active:bg-[#123a33]">Add to directory</button>
          </div>
        </form></> : <p className="mt-7 border border-[#a1b7a3] bg-[#e8f1e8] px-5 py-5 text-sm leading-6 text-[#456255]">Log in with a registered account to submit a project. <Link href="/login?next=%2Fprojects%2Fnew" className="font-semibold text-[#8d482e] underline decoration-[#c68b43] underline-offset-4 hover:text-[#633821]">Log in</Link></p>}
      </div>
    </main>
  );
}
