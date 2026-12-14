import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gem, Images, Inbox, Newspaper, Plus, Sparkles, TriangleAlert } from "lucide-react";
import { AdminPageHeader, AdminTable, EmptyState, InquiryStatusBadge } from "@/components/admin/ui";
import { adminList, adminSettings, getDashboardStats } from "@/lib/data/admin";
import { requireAdmin } from "@/lib/auth/session";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Tableau de bord" };
export const instant = false;

export default async function DashboardPage() {
  const session = await requireAdmin();
  const [stats, inquiries, settings, projects, products] = await Promise.all([
    getDashboardStats(),
    adminList("inquiries"),
    adminSettings(),
    adminList("projects"),
    adminList("products"),
  ]);
  const latest = [...inquiries].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);

  const cards = [
    { label: "Demandes", value: stats.inquiries, detail: `${stats.newInquiries} nouvelle${stats.newInquiries > 1 ? "s" : ""}`, href: "/admin/demandes", icon: Inbox, highlight: stats.newInquiries > 0 },
    { label: "Articles", value: stats.articles, detail: `${stats.publishedArticles} publié${stats.publishedArticles > 1 ? "s" : ""}`, href: "/admin/articles", icon: Newspaper },
    { label: "Services", value: stats.services, detail: "prestations", href: "/admin/services", icon: Sparkles },
    { label: "Réalisations", value: stats.projects, detail: "projets", href: "/admin/realisations", icon: Images },
    { label: "Collection", value: stats.products, detail: "objets", href: "/admin/collection", icon: Gem },
  ];

  const todo = [
    !settings.addressConfirmed && { label: "Confirmer l'adresse de l'entreprise", href: "/admin/parametres#coordonnees" },
    !settings.about.history && { label: "Rédiger l'historique de l'entreprise (page À propos)", href: "/admin/parametres#a-propos" },
    !Object.values(settings.social).some(Boolean) && { label: "Ajouter les liens vers vos réseaux sociaux", href: "/admin/parametres#reseaux" },
    !settings.legalInfo && { label: "Compléter les mentions légales (identifiant fiscal, RC…)", href: "/admin/parametres#legal" },
    projects.some((p) => p.isIllustration) && {
      label: `Remplacer les ${projects.filter((p) => p.isIllustration).length} réalisations d'illustration par vos projets réels`,
      href: "/admin/realisations",
    },
    products.length > 0 && settings.showDraftNotice && { label: "Valider le catalogue puis masquer la mention « contenu provisoire »", href: "/admin/parametres#affichage" },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <>
      <AdminPageHeader
        title={`Bonjour, ${session.name.split(" ")[0]}`}
        description="Vue d'ensemble de votre site et des dernières demandes reçues."
        action={
          <>
            <Link href="/admin/articles/nouveau" className="btn-sm border border-espresso/15 bg-white px-4 py-2.5 hover:bg-ivory">
              <Plus className="h-4 w-4" /> Article
            </Link>
            <Link href="/admin/realisations/nouveau" className="btn-sm bg-espresso px-4 py-2.5 text-ivory hover:bg-ink">
              <Plus className="h-4 w-4" /> Réalisation
            </Link>
          </>
        }
      />

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {cards.map(({ label, value, detail, href, icon: Icon, highlight }) => (
          <li key={label}>
            <Link href={href} className="admin-card group flex h-full flex-col p-5 transition-shadow hover:shadow-md">
              <span className="flex items-center justify-between text-xs font-semibold text-stone">
                {label}
                <Icon className="h-4 w-4 text-bronze" strokeWidth={1.7} />
              </span>
              <span className="mt-4 font-display text-4xl font-medium text-espresso">{value}</span>
              <span className={highlight ? "mt-1 text-xs font-semibold text-danger" : "mt-1 text-xs text-stone"}>{detail}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="xl:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-sans text-sm font-semibold">Dernières demandes</h2>
            <Link href="/admin/demandes" className="inline-flex items-center gap-1 text-xs font-medium text-bronze-dark hover:underline">
              Tout voir <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {latest.length === 0 ? (
            <EmptyState title="Aucune demande pour le moment" description="Les messages envoyés depuis le formulaire de contact apparaîtront ici." />
          ) : (
            <AdminTable head={["Contact", "Type", "Reçue le", "Statut"]}>
              {latest.map((i) => (
                <tr key={i.id} className="hover:bg-linen/40">
                  <td className="px-4 py-3">
                    <Link href={`/admin/demandes/${i.id}`} className="font-medium text-ink hover:text-bronze-dark">
                      {i.fullName}
                    </Link>
                    <p className="line-clamp-1 text-xs text-stone">{i.subject}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <span className="font-medium">{i.kind === "quote" ? "Devis" : "Contact"}</span>
                    <p className="text-stone">{i.requestType}</p>
                  </td>
                  <td className="px-4 py-3 text-xs whitespace-nowrap text-stone">{formatDateTime(i.createdAt)}</td>
                  <td className="px-4 py-3 text-right">
                    <InquiryStatusBadge status={i.status} />
                  </td>
                </tr>
              ))}
            </AdminTable>
          )}
        </section>

        <section>
          <h2 className="mb-3 font-sans text-sm font-semibold">Contenus à finaliser</h2>
          <div className="admin-card divide-y divide-line">
            {todo.length === 0 ? (
              <p className="p-5 text-sm text-stone">Tout est à jour.</p>
            ) : (
              todo.map((t) => (
                <Link key={t.label} href={t.href} className="flex items-start gap-3 p-4 text-sm hover:bg-linen/40">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" strokeWidth={1.8} />
                  <span className="flex-1">{t.label}</span>
                  <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone" />
                </Link>
              ))
            )}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-stone">
            Les contenus d&apos;exemple sont signalés sur le site public tant qu&apos;ils n&apos;ont pas été validés.
          </p>
        </section>
      </div>
    </>
  );
}
