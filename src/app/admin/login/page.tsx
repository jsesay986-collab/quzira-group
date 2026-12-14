import type { Metadata } from "next";
import { loginAdmin } from "../actions";
import { isAdminAuthConfigured } from "@/lib/admin-auth";

export const instant = false;

export const metadata: Metadata = {
  title: "Staff login",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const { error } = await searchParams;
  const configured = isAdminAuthConfigured();

  return (
    <main className="grid min-h-screen place-items-center bg-silver-50 px-6 py-16">
      <section className="w-full max-w-md rounded-2xl border border-silver-200 bg-white p-8 shadow-xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">Authorized staff</p>
        <h1 className="mt-3 text-3xl font-bold text-navy-950">Quozira administration</h1>
        <p className="mt-3 leading-7 text-ink-soft">Sign in to access the staff review dashboard.</p>

        {!configured && (
          <p role="alert" className="mt-6 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Admin authentication is not configured yet.
          </p>
        )}

        {error === "invalid" && (
          <p role="alert" className="mt-6 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
            The username or password was not accepted.
          </p>
        )}
        {error === "limited" && (
          <p role="alert" className="mt-6 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
            Too many login attempts. Please wait before trying again.
          </p>
        )}

        <form action={loginAdmin} className="mt-7 space-y-5">
          <div>
            <label htmlFor="username" className="font-semibold text-navy-950">Username</label>
            <input id="username" name="username" required autoComplete="username" className="mt-2 w-full rounded-md border border-silver-300 px-4 py-3 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
          </div>
          <div>
            <label htmlFor="password" className="font-semibold text-navy-950">Password</label>
            <input id="password" name="password" required type="password" autoComplete="current-password" className="mt-2 w-full rounded-md border border-silver-300 px-4 py-3 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
          </div>
          <button type="submit" disabled={!configured} className="w-full rounded-md bg-brand px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">
            Sign in
          </button>
        </form>
      </section>
    </main>
  );
}
