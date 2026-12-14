import { Suspense } from "react";
import { SidebarNav } from "@/components/admin/SidebarNav";
import { Toaster } from "@/components/admin/Toaster";
import { AdminPanelSkeleton } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/session";
import { adminList } from "@/lib/data/admin";
import { isSupabaseConfigured } from "@/lib/data/store";

// Espace privé rendu à chaque requête (session) : pas de navigation instantanée pré-rendue.
export const instant = false;

async function Sidebar() {
  const session = await requireAdmin();
  const inquiries = await adminList("inquiries");
  return (
    <SidebarNav
      user={{ name: session.name, email: session.sub }}
      newInquiries={inquiries.filter((i) => i.status === "new").length}
    />
  );
}

function SidebarFallback() {
  return (
    <>
      <div className="h-14 bg-espresso lg:hidden" />
      <div className="sticky top-0 hidden h-svh w-64 shrink-0 bg-espresso lg:block" />
    </>
  );
}

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="lg:flex">
      <Suspense fallback={<SidebarFallback />}>
        <Sidebar />
      </Suspense>
      <main id="contenu" className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">
          {process.env.VERCEL && !isSupabaseConfigured() && (
            <p role="status" className="mb-8 border border-bronze/40 bg-bronze/10 px-5 py-4 text-sm leading-relaxed text-ink">
              <strong>Mode lecture seule.</strong> La base de données Supabase n&apos;est pas encore configurée sur cet hébergement :
              les contenus s&apos;affichent, mais les modifications, les envois d&apos;images et les demandes de contact ne peuvent pas
              être enregistrés.
            </p>
          )}
          <Suspense fallback={<AdminPanelSkeleton />}>{children}</Suspense>
        </div>
      </main>
      <Suspense>
        <Toaster />
      </Suspense>
    </div>
  );
}
