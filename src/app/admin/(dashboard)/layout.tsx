import Link from "next/link";
import { Suspense } from "react";
import { BarChart3, FileText, Inbox, Mail, ShieldCheck } from "lucide-react";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { requireAdmin } from "@/lib/admin-auth";

const navItems = [
  { label: "Overview", href: "/admin/overview", icon: BarChart3 },
  { label: "Submissions", href: "/admin/submissions", icon: Inbox },
  { label: "Articles", href: "/admin/articles", icon: FileText },
  { label: "Emails", href: "/admin/emails", icon: Mail },
];

function AdminLoading() {
  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-slate-50">
      <p className="text-sm font-medium text-slate-500">Checking access…</p>
    </div>
  );
}

async function AdminShell({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="hidden w-60 shrink-0 flex-col bg-brand-950 p-4 md:flex">
        <div className="flex items-center gap-2.5 px-2 py-3">
          <span className="flex size-8 items-center justify-center rounded-lg bg-white/10 text-teal-300">
            <ShieldCheck className="size-4" aria-hidden />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-white">RecoverIntel</p>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-teal-300">
              Admin
            </p>
          </div>
        </div>
        <nav className="mt-6 flex flex-1 flex-col gap-1" aria-label="Admin">
          {navItems.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-white/10 pt-3">
          <LogoutButton />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3 md:hidden">
          <p className="text-sm font-bold text-brand-950">Admin</p>
          <LogoutButton />
        </header>
        <main className="p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
