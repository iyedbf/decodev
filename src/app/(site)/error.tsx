"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[80svh] items-center bg-espresso text-ivory">
      <div className="container-site pt-32 pb-20">
        <p className="eyebrow text-ivory/60">Erreur</p>
        <h1 className="display-title mt-6 text-5xl text-ivory sm:text-6xl">
          Un incident <em>est survenu</em>
        </h1>
        <p className="mt-6 max-w-xl text-ivory/75">
          Cette page n&apos;a pas pu être affichée. Réessayez dans un instant ; si le problème persiste, contactez-nous par téléphone.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <button type="button" onClick={reset} className="btn-light">
            <RotateCcw className="h-4 w-4" /> Réessayer
          </button>
          <Link href="/" className="btn-outline-light">
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </section>
  );
}
