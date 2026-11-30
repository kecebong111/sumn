import Link from "next/link";
import { AuthForm } from "@/features/auth/presentation/auth-form";

export const metadata = { title: "Create account | sumn." };

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#eaf3e9] px-5 py-10 text-[#173b32] sm:py-16">
      <section className="mx-auto max-w-md rounded-2xl border border-[#dbc991] bg-[#fff9e9] p-6 shadow-[0_18px_60px_rgba(47,83,69,0.12)] sm:p-9">
        <Link href="/" className="inline-flex min-h-11 items-center text-sm font-medium text-[#456255] hover:text-[#8d482e]">Back to projects</Link>
        <div className="mt-5 border-b border-[#d5c58f] pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8d482e]">UGM CS community</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.05em] text-[#17463e]">Join the directory</h1>
          <p className="mt-3 text-sm leading-6 text-[#456255]">Create an account to share your work with the community.</p>
        </div>
        <AuthForm mode="register" />
      </section>
    </main>
  );
}
