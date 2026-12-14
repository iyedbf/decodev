import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { AdminPageHeader, InquiryStatusBadge } from "@/components/admin/ui";
import { DeleteButton } from "@/components/admin/actions";
import { InquiryNoteForm, InquiryStatusSwitch } from "@/components/admin/InquiryControls";
import { adminGet, adminSettings } from "@/lib/data/admin";
import { deleteInquiry } from "@/lib/actions/admin/inquiries";
import { formatDateTime, formatPhone, phoneHref } from "@/lib/utils";

export const metadata: Metadata = { title: "Demande" };
export const instant = false;

export default async function InquiryDetailPage({ params }: PageProps<"/admin/demandes/[id]">) {
  const { id } = await params;
  const [inquiry, settings] = await Promise.all([adminGet("inquiries", id), adminSettings()]);
  if (!inquiry) notFound();
  const i = inquiry;

  const replySubject = encodeURIComponent(`Re : ${i.subject}`);
  const replyBody = encodeURIComponent(`Bonjour ${i.fullName},\n\nMerci pour votre ${i.kind === "quote" ? "demande de devis" : "message"}.\n\n\n— ${settings.companyName}\n${settings.phone}`);
  const digits = i.phone.replace(/\D/g, "");
  const waNumber = digits.length === 8 ? `216${digits}` : digits.replace(/^00/, "");

  const facts = [
    { label: "Type", value: i.kind === "quote" ? "Demande de devis" : "Message de contact" },
    { label: "Catégorie", value: i.requestType },
    { label: "Reçue le", value: formatDateTime(i.createdAt) },
    { label: "Dernière mise à jour", value: formatDateTime(i.updatedAt) },
    { label: "Origine", value: i.source },
  ];

  return (
    <>
      <AdminPageHeader
        title={i.subject}
        description={<InquiryStatusBadge status={i.status} />}
        back={{ href: "/admin/demandes", label: "Demandes" }}
        action={<DeleteButton compact={false} itemLabel={`la demande de ${i.fullName}`} onDelete={deleteInquiry.bind(null, i.id)} />}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid content-start gap-6">
          <section className="admin-card p-6">
            <h2 className="mb-4 font-sans text-sm font-semibold">Message</h2>
            <p className="text-[0.95rem] leading-relaxed whitespace-pre-line text-ink/85">{i.message}</p>
          </section>
          <section className="admin-card p-6">
            <h2 className="mb-4 font-sans text-sm font-semibold">Note interne</h2>
            <InquiryNoteForm id={i.id} note={i.internalNote} />
          </section>
        </div>
        <aside className="grid content-start gap-6">
          <section className="admin-card p-5">
            <h2 className="mb-3 font-sans text-sm font-semibold">Statut</h2>
            <InquiryStatusSwitch id={i.id} status={i.status} />
          </section>
          <section className="admin-card p-5">
            <h2 className="font-sans text-sm font-semibold">{i.fullName}</h2>
            <div className="mt-4 grid gap-2">
              <a href={`mailto:${i.email}?subject=${replySubject}&body=${replyBody}`} className="btn-sm justify-start bg-espresso px-4 py-2.5 text-ivory hover:bg-ink">
                <Mail className="h-4 w-4" /> Répondre par e-mail
              </a>
              <a href={phoneHref(i.phone)} className="btn-sm justify-start border border-espresso/15 px-4 py-2.5 hover:bg-linen">
                <Phone className="h-4 w-4" /> Appeler le {formatPhone(i.phone)}
              </a>
              <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" className="btn-sm justify-start border border-espresso/15 px-4 py-2.5 hover:bg-linen">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <p className="mt-3 text-xs break-all text-stone">{i.email}</p>
          </section>
          <section className="admin-card p-5">
            <dl className="grid gap-3 text-sm">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs text-stone">{f.label}</dt>
                  <dd className="font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </>
  );
}
