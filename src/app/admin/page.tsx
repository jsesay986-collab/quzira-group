import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import { logoutAdmin } from "./actions";
import { wrap } from "@/lib/ui";

export const instant = false;

export const metadata: Metadata = {
  title: "Staff dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboard() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <main className="min-h-screen bg-silver-50">
      <div className={`${wrap} py-10 md:py-14`}>
        <header className="flex flex-col gap-5 rounded-2xl border border-silver-200 bg-white p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">Administration</p>
            <h1 className="mt-2 text-3xl font-bold text-navy-950">Staff dashboard</h1>
            <p className="mt-2 text-sm text-ink-soft">Signed in as {session.username}</p>
          </div>
          <form action={logoutAdmin}>
            <button type="submit" className="rounded-md border border-silver-300 px-5 py-2.5 font-semibold text-navy-950 hover:border-brand hover:text-brand">
              Sign out
            </button>
          </form>
        </header>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <section className="rounded-2xl border border-silver-200 bg-white p-7">
            <p className="text-sm font-semibold text-brand">Quotation requests</p>
            <h2 className="mt-3 text-xl font-bold text-navy-950">Email-managed queue</h2>
            <p className="mt-3 leading-7 text-ink-soft">New submissions are sent to the configured Quozira email. A database must be added before persistent in-dashboard review is available.</p>
          </section>
          <section className="rounded-2xl border border-silver-200 bg-white p-7">
            <p className="text-sm font-semibold text-brand">Career applications</p>
            <h2 className="mt-3 text-xl font-bold text-navy-950">Secure email delivery</h2>
            <p className="mt-3 leading-7 text-ink-soft">CV attachments are delivered to the careers recipient and are not stored in the public website or browser.</p>
          </section>
          <section className="rounded-2xl border border-silver-200 bg-white p-7">
            <p className="text-sm font-semibold text-brand">Website content</p>
            <h2 className="mt-3 text-xl font-bold text-navy-950">Source-controlled</h2>
            <p className="mt-3 leading-7 text-ink-soft">Published content remains editable in the maintained Next.js source. CMS publishing should use a separate authenticated database-backed system.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
