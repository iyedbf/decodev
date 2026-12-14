"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { mainNav } from "@/config/site";
import { cn, formatPhone, phoneHref } from "@/lib/utils";

interface HeaderProps {
  logoUrl: string;
  logoLightUrl: string;
  phone: string;
  email: string;
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function NavItems({ pathname }: { pathname: string | null }) {
  return (
    <>
      {mainNav.slice(1).map((item) => {
        const active = pathname ? isActive(pathname, item.href) : false;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="group relative py-2 text-[0.7rem] font-semibold tracking-[0.2em] uppercase"
            >
              {item.label}
              <span
                className={cn(
                  "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-(--ease-out-soft)",
                  active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                )}
              />
            </Link>
          </li>
        );
      })}
    </>
  );
}

function ActiveNavItems() {
  const pathname = usePathname();
  return <NavItems pathname={pathname} />;
}

export function Header({ logoUrl, logoLightUrl, phone, email }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;
  const customLogo = solid ? logoUrl : logoLightUrl || logoUrl;

  return (
    <>
      <a
        href="#contenu"
        className="fixed top-3 left-3 z-[70] -translate-y-20 bg-espresso px-4 py-2 text-xs text-ivory transition-transform focus:translate-y-0"
      >
        Aller au contenu
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ease-(--ease-out-soft)",
          solid
            ? "bg-ivory/90 text-espresso shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl"
            : "bg-transparent text-ivory",
        )}
      >
        <div
          className={cn(
            "container-site flex items-center justify-between gap-6 transition-[height] duration-500",
            solid ? "h-[72px]" : "h-[88px]",
          )}
        >
          <Link href="/" aria-label="Décor et Développement — accueil" className="relative z-[60] flex h-11 shrink-0 items-center sm:h-12 xl:h-14" onClick={() => setOpen(false)}>
            <Logo customSrc={customLogo || undefined} />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-9">
              <Suspense fallback={<NavItems pathname={null} />}>
                <ActiveNavItems />
              </Suspense>
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact?type=devis#formulaire"
              className={cn(
                "hidden sm:inline-flex",
                solid ? "btn-primary !px-5 !py-3" : "btn-outline-light !px-5 !py-3",
              )}
            >
              Demander un devis
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="relative z-[60] flex h-11 w-11 items-center justify-center lg:hidden"
            >
              {open ? <X className="h-6 w-6" strokeWidth={1.4} /> : <Menu className="h-6 w-6" strokeWidth={1.4} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-espresso px-6 pt-28 pb-10 text-ivory lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="flex-1">
              <ul className="space-y-1">
                {mainNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between border-b border-ivory/10 py-4 font-display text-[2rem] leading-none uppercase"
                    >
                      {item.label}
                      <span className="font-sans text-[0.65rem] tracking-[0.3em] text-ivory/40">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10 space-y-5"
            >
              <Link href="/contact?type=devis#formulaire" onClick={() => setOpen(false)} className="btn-light w-full">
                Demander un devis <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="flex flex-col gap-3 text-sm text-ivory/70">
                <a href={phoneHref(phone)} className="flex items-center gap-3">
                  <Phone className="h-4 w-4" strokeWidth={1.5} /> {formatPhone(phone)}
                </a>
                <a href={`mailto:${email}`} className="flex items-center gap-3 break-all">
                  <Mail className="h-4 w-4 shrink-0" strokeWidth={1.5} /> {email}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
