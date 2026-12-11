import { AlertTriangle, Info, ShieldAlert, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutVariant = "info" | "warning" | "danger" | "success";

const styles: Record<CalloutVariant, string> = {
  info: "border-brand-200 bg-brand-50 text-brand-950 [&_.callout-icon]:text-brand-700",
  warning:
    "border-amber-200 bg-amber-50 text-amber-950 [&_.callout-icon]:text-amber-600",
  danger:
    "border-red-200 bg-red-50 text-red-950 [&_.callout-icon]:text-red-600",
  success:
    "border-teal-200 bg-teal-50 text-teal-950 [&_.callout-icon]:text-teal-700",
};

const icons: Record<CalloutVariant, typeof Info> = {
  info: Info,
  warning: AlertTriangle,
  danger: ShieldAlert,
  success: ShieldCheck,
};

export function Callout({
  variant = "info",
  title,
  children,
  className,
}: {
  variant?: CalloutVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const Icon = icons[variant];
  return (
    <div
      role="note"
      className={cn(
        "rounded-xl border p-5",
        styles[variant],
        className
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className="callout-icon mt-0.5 size-5 shrink-0" aria-hidden />
        <div className="text-sm leading-relaxed">
          {title && <p className="mb-1 font-semibold">{title}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}
