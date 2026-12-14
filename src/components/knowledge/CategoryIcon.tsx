import {
  AlertTriangle,
  GraduationCap,
  LockKeyhole,
  PhoneOff,
  SearchCheck,
  Wallet,
} from "lucide-react";
import type { CategorySlug } from "@/lib/knowledge";

const map: Record<CategorySlug, typeof AlertTriangle> = {
  "fraud-awareness": AlertTriangle,
  "withdrawal-issues": Wallet,
  "recovery-scam-prevention": PhoneOff,
  "broker-verification": SearchCheck,
  "digital-security": LockKeyhole,
  "financial-education": GraduationCap,
};

export function CategoryIcon({
  slug,
  className,
}: {
  slug: CategorySlug;
  className?: string;
}) {
  const Icon = map[slug];
  return <Icon className={className} aria-hidden />;
}
