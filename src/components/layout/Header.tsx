"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, ShieldCheck, X } from "lucide-react";
import { mainNav } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = usePathname();

  // Close menus whenever the route changes (render-time state adjustment)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  // Close menus on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Top strip — scrolls away */}
      <div className="bg-brand-950 text-brand-100">
        <Container className="py-1.5 text-center text-xs sm:text-sm">
          Free educational resources — RecoverIntel is an informational
          platform, not a fund recovery service.
        </Container>
      </div>

      {/* Sticky main bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-900 text-teal-300">
              <ShieldCheck className="size-5" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block whitespace-nowrap text-lg font-bold tracking-tight text-brand-950">
                RecoverIntel
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 sm:block">
                Consumer awareness
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center xl:flex" aria-label="Main">
            {mainNav.map((item) =>
              item.children ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.href)}
                  onMouseLeave={() =>
                    setOpenMenu((cur) => (cur === item.href ? null : cur))
                  }
                  onBlur={(e) => {
                    if (
                      e.relatedTarget &&
                      !e.currentTarget.contains(e.relatedTarget as Node)
                    ) {
                      setOpenMenu(null);
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    aria-haspopup="true"
                    aria-expanded={openMenu === item.href}
                    onFocus={() => setOpenMenu(item.href)}
                    className={cn(
                      "flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm",
                      isActive(item.href)
                        ? "text-brand-800"
                        : "text-slate-600 hover:text-brand-800"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "size-3.5 opacity-60 transition-transform duration-200",
                        openMenu === item.href && "rotate-180"
                      )}
                      aria-hidden
                    />
                  </Link>
                  <div
                    className={cn(
                      "absolute top-full z-50 w-72 pt-1.5 transition-opacity duration-150",
                      item.align === "right" ? "right-0" : "left-0",
                      openMenu === item.href
                        ? "visible opacity-100"
                        : "invisible pointer-events-none opacity-0"
                    )}
                  >
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block rounded-lg px-3 py-2 text-sm transition-colors",
                            isActive(child.href)
                              ? "bg-brand-50 font-medium text-brand-800"
                              : "text-slate-600 hover:bg-slate-50 hover:text-brand-800"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm",
                    isActive(item.href)
                      ? "text-brand-800"
                      : "text-slate-600 hover:text-brand-800"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/safety-center/assessment"
              className="hidden whitespace-nowrap rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700 2xl:inline-block"
            >
              Free Safety Assessment
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-md p-2 text-slate-600 transition-colors hover:bg-slate-100 xl:hidden"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="size-5" aria-hidden />
              ) : (
                <Menu className="size-5" aria-hidden />
              )}
            </button>
          </div>
        </Container>

        {/* Mobile navigation */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white xl:hidden">
            <Container className="max-h-[75vh] overflow-y-auto py-4">
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {mainNav.map((item) =>
                  item.children ? (
                    <details key={item.href} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                        {item.label}
                        <ChevronDown
                          className="size-4 transition-transform duration-200 group-open:rotate-180"
                          aria-hidden
                        />
                      </summary>
                      <div className="ml-3 mt-1 flex flex-col gap-0.5 border-l-2 border-slate-100 pl-3">
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="rounded-lg px-3 py-2 text-sm font-medium text-teal-700 hover:bg-slate-50"
                        >
                          {item.label} overview
                        </Link>
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {item.label}
                    </Link>
                  )
                )}
                <Link
                  href="/safety-center/assessment"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 rounded-lg bg-teal-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-teal-700"
                >
                  Free Safety Assessment
                </Link>
              </nav>
            </Container>
          </div>
        )}
      </header>
    </>
  );
}
