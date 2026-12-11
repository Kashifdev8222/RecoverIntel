import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-teal-600 text-white hover:bg-teal-700 focus-visible:outline-teal-600",
  secondary:
    "bg-brand-900 text-white hover:bg-brand-800 focus-visible:outline-brand-900",
  outline:
    "border border-white/40 bg-white/5 text-white hover:bg-white/15 focus-visible:outline-white",
  outlineDark:
    "border border-brand-300 bg-white text-brand-800 hover:bg-brand-50 focus-visible:outline-brand-700",
} as const;

const sizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
} as const;

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
