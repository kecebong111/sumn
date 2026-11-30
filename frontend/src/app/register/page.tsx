import Link from "next/link";
import { AuthForm } from "@/features/auth/presentation/auth-form";

export const metadata = { title: "Create account | sumn." };

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#10110f] px-5 py-10 text-[#f0f0e9] sm:py-16">
      <section className="mx-auto max-w-md">
        <Link href="/" className="inline-flex min-h-11 items-center text-sm text-[#a4a79e] hover:text-white">Back to projects</Link>
        <div className="mt-8 border-b border-[#30352d] pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c6ed72]">UGM CS community</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em]">Create your account</h1>
          <p className="mt-3 text-sm leading-6 text-[#a4a79e]">Sign up to share projects with the community.</p>
        </div>
        <AuthForm mode="register" />
      </section>
    </main>
  );
}
