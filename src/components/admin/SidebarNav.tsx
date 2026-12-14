"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ExternalLink,
  FolderTree,
  Gem,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { logoutAction } from "@/lib/actions/auth";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/Logo";

const NAV = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard, exact: true },
  { href: "/admin/demandes", label: "Demandes", icon: Inbox, badge: "inquiries" as const },
  { href: "/admin/services", label: "Services", icon: Sparkles },
  { href: "/admin/realisations", label: "Réalisations", icon: Images },
  { href: "/admin/collection", label: "Collection", icon: Gem },
  { href: "/admin/articles", label: "Articles", icon: Newspaper },
  { href: "/admin/categories", label: "Catégories", icon: FolderTree },
  { href: "/admin/parametres", label: "Paramètres", icon: Settings },
];

export function SidebarNav({ user, newInquiries }: { user: { name: string; email: string }; newInquiries: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav aria-label="Administration" className="flex flex-1 flex-col gap-0.5 px-3">
      {NAV.map(({ href, label, icon: Icon, exact, badge }) => {
        const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors",
              active ? "bg-ivory/10 font-semibold text-ivory" : "text-ivory/65 hover:bg-ivory/5 hover:text-ivory",
            )}
          >
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.7} />
            <span className="flex-1">{label}</span>
            {badge && newInquiries > 0 && (
              <span className="rounded-full bg-bronze px-2 py-0.5 text-[0.65rem] font-bold text-white" aria-label={`${newInquiries} nouvelles`}>
                {newInquiries}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  const footer = (
    <div className="border-t border-ivory/10 p-3">
      <Link
        href="/"
        target="_blank"
        className="mb-1 flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-ivory/65 hover:bg-ivory/5 hover:text-ivory"
      >
        <ExternalLink className="h-4 w-4" strokeWidth={1.7} /> Voir le site
      </Link>
      <div className="flex items-center gap-3 rounded-sm px-3 py-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bronze text-xs font-bold text-white uppercase">
          {user.name.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-ivory">{user.name}</p>
          <p className="truncate text-xs text-ivory/50">{user.email}</p>
        </div>
        <form action={logoutAction}>
          <button type="submit" title="Se déconnecter" aria-label="Se déconnecter" className="rounded-sm p-2 text-ivory/60 hover:bg-ivory/10 hover:text-ivory">
            <LogOut className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      {/* Barre mobile */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-espresso px-4 py-3 lg:hidden">
        <Link href="/admin" aria-label="Tableau de bord">
          <Logo className="text-ivory h-8 w-auto" />
        </Link>
        <button type="button" onClick={() => setOpen(true)} aria-label="Ouvrir le menu" aria-expanded={open} className="relative p-2 text-ivory">
          <Menu className="h-5 w-5" />
          {newInquiries > 0 && <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-bronze" />}
        </button>
      </div>

      {/* Tiroir mobile */}
      <div className={cn("fixed inset-0 z-50 lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-ink/50 transition-opacity", open ? "opacity-100" : "opacity-0")} />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 flex w-72 flex-col bg-espresso transition-transform duration-300",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between px-6 py-5">
            <Logo className="text-ivory h-9 w-auto" />
            <button type="button" onClick={() => setOpen(false)} aria-label="Fermer le menu" className="p-1 text-ivory/70">
              <X className="h-5 w-5" />
            </button>
          </div>
          {nav}
          {footer}
        </aside>
      </div>

      {/* Barre latérale bureau */}
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col bg-espresso lg:flex">
        <Link href="/admin" className="px-6 py-7" aria-label="Tableau de bord">
          <Logo variant="stacked" className="h-auto w-full text-ivory" />
        </Link>
        <p className="px-6 pb-3 text-[0.65rem] font-semibold tracking-[0.2em] text-ivory/40 uppercase">Administration</p>
        {nav}
        {footer}
      </aside>
    </>
  );
}
