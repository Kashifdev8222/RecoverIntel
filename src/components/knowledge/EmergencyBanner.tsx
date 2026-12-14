import { AlertTriangle } from "lucide-react";

export function EmergencyBanner() {
  return (
    <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-amber-950">
        <AlertTriangle className="size-5 shrink-0 text-amber-600" aria-hidden />
        Are You Currently Concerned About a Financial Transaction?
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-amber-900">
        If you suspect that someone has gained unauthorized access to your
        financial accounts or is pressuring you to transfer additional money:
      </p>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm font-medium leading-relaxed text-amber-950">
        <li>Stop further payments.</li>
        <li>Contact your bank or payment provider through official channels.</li>
        <li>Secure your accounts and devices.</li>
        <li>Preserve relevant communications and transaction records.</li>
        <li>Report suspected fraud through recognized official reporting channels.</li>
      </ol>
      <p className="mt-4 border-t border-amber-200 pt-3 text-xs text-amber-800">
        RecoverIntel does not provide emergency financial assistance or fund
        recovery services.
      </p>
    </div>
  );
}
