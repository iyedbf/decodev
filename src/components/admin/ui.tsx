import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { InquiryStatus } from "@/types";
import { inquiryStatusLabels } from "@/config/site";

export function AdminPageHeader({
  title,
  description,
  back,
  action,
}: {
  title: string;
  description?: ReactNode;
  back?: { href: string; label: string };
  action?: ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {back && (
          <Link href={back.href} className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-stone hover:text-espresso">
            <ArrowLeft className="h-3.5 w-3.5" /> {back.label}
          </Link>
        )}
        <h1 className="font-display text-3xl font-medium text-espresso sm:text-4xl">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-stone">{description}</p>}
      </div>
      {action && <div className="flex shrink-0 flex-wrap gap-2">{action}</div>}
    </header>
  );
}

export function NewButton({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="btn-sm bg-espresso px-4 py-2.5 text-ivory hover:bg-ink">
      <Plus className="h-4 w-4" /> {label}
    </Link>
  );
}

export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "success" | "warning" | "danger" | "info"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold whitespace-nowrap",
        tone === "success" && "bg-success/12 text-success",
        tone === "warning" && "bg-warning/15 text-warning",
        tone === "danger" && "bg-danger/10 text-danger",
        tone === "info" && "bg-bronze/15 text-bronze-dark",
        tone === "neutral" && "bg-espresso/8 text-ink/60",
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {children}
    </span>
  );
}

export function PublishedBadge({ published }: { published: boolean }) {
  return <Badge tone={published ? "success" : "neutral"}>{published ? "Publié" : "Brouillon"}</Badge>;
}

export function InquiryStatusBadge({ status }: { status: InquiryStatus }) {
  const tone = status === "new" ? "danger" : status === "in_progress" ? "warning" : "success";
  return <Badge tone={tone}>{inquiryStatusLabels[status]}</Badge>;
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="admin-card flex flex-col items-center px-6 py-16 text-center">
      <p className="font-display text-2xl text-espresso">{title}</p>
      {description && <p className="mt-2 max-w-md text-sm text-stone">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function AdminTable({ head, children }: { head: ReactNode[]; children: ReactNode }) {
  return (
    <div className="admin-card overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-line bg-linen/50 text-[0.7rem] font-semibold tracking-wider text-stone uppercase">
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className={cn("px-4 py-3 font-semibold", i === head.length - 1 && "text-right")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}

export function AdminPanelSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-9 w-64 rounded-sm bg-espresso/8" />
      <div className="h-4 w-96 max-w-full rounded-sm bg-espresso/6" />
      <div className="admin-card h-80" />
    </div>
  );
}
