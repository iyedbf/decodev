import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LoginForm } from "@/components/admin/LoginForm";
import { DEV_ADMIN, devCredentialsActive } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Connexion" };

export default function LoginPage() {
  const showDev = devCredentialsActive();
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-espresso lg:block">
        <Image src="/images/hero/arches-lumiere.jpg" alt="" fill priority sizes="50vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
        <div className="absolute inset-x-12 bottom-12 text-ivory">
          <Logo variant="stacked" className="mb-10 h-40 w-auto text-ivory" />
          <p className="max-w-sm font-display text-3xl leading-snug italic">Gérez vos contenus, vos réalisations et vos demandes en un seul endroit.</p>
        </div>
      </div>
      <div className="flex flex-col justify-center bg-ivory px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Logo className="mb-10 h-10 w-auto text-espresso lg:hidden" />
          <p className="eyebrow mb-3 flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5" /> Espace sécurisé
          </p>
          <h1 className="mb-8 font-display text-4xl font-medium">Administration</h1>
          <Suspense>
            <LoginForm />
          </Suspense>
          {showDev && (
            <div className="mt-8 rounded-sm border border-warning/30 bg-warning/10 px-4 py-3 text-xs leading-relaxed text-ink/80">
              <strong>Mode développement</strong> — aucun compte n&apos;est configuré. Identifiants temporaires :
              <br />
              <code>{DEV_ADMIN.email}</code> / <code>{DEV_ADMIN.password}</code>
              <br />
              Configurez Supabase Auth ou <code>ADMIN_EMAIL</code>/<code>ADMIN_PASSWORD</code> avant la mise en ligne.
            </div>
          )}
          <Link href="/" className="mt-10 inline-flex items-center gap-1.5 text-xs text-stone hover:text-espresso">
            <ArrowLeft className="h-3.5 w-3.5" /> Retour au site
          </Link>
        </div>
      </div>
    </div>
  );
}
