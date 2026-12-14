import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { AdminPageHeader, AdminTable, EmptyState, InquiryStatusBadge } from "@/components/admin/ui";
import { adminList } from "@/lib/data/admin";
import { inquiryStatusLabels } from "@/config/site";
import { cn, formatDateTime } from "@/lib/utils";
import type { InquiryStatus } from "@/types";

export const metadata: Metadata = { title: "Demandes" };
export const instant = false;

const STATUSES = Object.keys(inquiryStatusLabels) as InquiryStatus[];

export default async function AdminInquiriesPage({ searchParams }: PageProps<"/admin/demandes">) {
  const sp = await searchParams;
  const statut = STATUSES.includes(sp.statut as InquiryStatus) ? (sp.statut as InquiryStatus) : null;
  const type = sp.type === "quote" || sp.type === "contact" ? sp.type : null;
  const q = typeof sp.q === "string" ? sp.q.trim().toLowerCase() : "";

  const inquiries = (await adminList("inquiries")).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const list = inquiries.filter(
    (i) =>
      (!statut || i.status === statut) &&
      (!type || i.kind === type) &&
      (!q || `${i.fullName} ${i.email} ${i.phone} ${i.subject} ${i.message}`.toLowerCase().includes(q)),
  );

  const href = (params: Record<string, string | null>) => {
    const next = new URLSearchParams();
    const merged = { statut, type, q: q || null, ...params };
    for (const [k, v] of Object.entries(merged)) if (v) next.set(k, v);
    const qs = next.toString();
    return `/admin/demandes${qs ? `?${qs}` : ""}`;
  };

  const chip = (active: boolean) =>
    cn("btn-sm px-3.5", active ? "bg-espresso text-ivory" : "border border-espresso/10 bg-white text-ink/70 hover:text-espresso");

  return (
    <>
      <AdminPageHeader title="Demandes" description="Messages et demandes de devis envoyés depuis le formulaire de contact." />

      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1">
          <Link href={href({ statut: null })} className={chip(!statut)}>
            Toutes <span className="opacity-60">{inquiries.length}</span>
          </Link>
          {STATUSES.map((s) => (
            <Link key={s} href={href({ statut: s })} className={chip(statut === s)}>
              {inquiryStatusLabels[s]} <span className="opacity-60">{inquiries.filter((i) => i.status === s).length}</span>
            </Link>
          ))}
          <span className="mx-1 w-px self-stretch bg-line" aria-hidden />
          <Link href={href({ type: type === "quote" ? null : "quote" })} className={chip(type === "quote")}>
            Devis uniquement
          </Link>
        </div>
        <form action="/admin/demandes" className="relative w-full lg:w-72">
          {statut && <input type="hidden" name="statut" value={statut} />}
          {type && <input type="hidden" name="type" value={type} />}
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone" />
          <input name="q" type="search" defaultValue={q} placeholder="Nom, e-mail, sujet…" aria-label="Rechercher une demande" className="admin-input pl-9" />
        </form>
      </div>

      {list.length === 0 ? (
        <EmptyState
          title={inquiries.length ? "Aucun résultat" : "Aucune demande reçue"}
          description={inquiries.length ? "Modifiez les filtres ou la recherche." : "Les demandes envoyées depuis le site apparaîtront ici."}
        />
      ) : (
        <AdminTable head={["Contact", "Demande", "Reçue le", "Statut"]}>
          {list.map((i) => (
            <tr key={i.id} className={cn("hover:bg-linen/40", i.status === "new" && "bg-bronze/[0.04]")}>
              <td className="px-4 py-3">
                <Link href={`/admin/demandes/${i.id}`} className={cn("hover:text-bronze-dark", i.status === "new" ? "font-semibold" : "font-medium")}>
                  {i.fullName}
                </Link>
                <p className="text-xs text-stone">
                  {i.email} · {i.phone}
                </p>
              </td>
              <td className="max-w-sm px-4 py-3">
                <p className="text-xs">
                  <span className={cn("mr-1.5 rounded-sm px-1.5 py-0.5 text-[0.65rem] font-bold uppercase", i.kind === "quote" ? "bg-bronze/15 text-bronze-dark" : "bg-espresso/8 text-ink/60")}>
                    {i.kind === "quote" ? "Devis" : "Contact"}
                  </span>
                  {i.requestType}
                </p>
                <Link href={`/admin/demandes/${i.id}`} className="mt-0.5 line-clamp-1 text-sm hover:text-bronze-dark">
                  {i.subject}
                </Link>
              </td>
              <td className="px-4 py-3 text-xs whitespace-nowrap text-stone">{formatDateTime(i.createdAt)}</td>
              <td className="px-4 py-3 text-right">
                <InquiryStatusBadge status={i.status} />
              </td>
            </tr>
          ))}
        </AdminTable>
      )}
    </>
  );
}
