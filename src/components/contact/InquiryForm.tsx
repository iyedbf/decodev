"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { submitInquiry } from "@/lib/actions/contact";
import { requestTypes } from "@/config/site";
import { cn } from "@/lib/utils";
import type { ActionState, InquiryKind } from "@/types";

const initialState: ActionState = { ok: false, message: "" };

type Values = {
  fullName: string;
  phone: string;
  email: string;
  requestType: string;
  subject: string;
  message: string;
  consent: boolean;
};

const empty: Values = { fullName: "", phone: "", email: "", requestType: "", subject: "", message: "", consent: false };

export function InquiryForm() {
  const params = useSearchParams();
  const initialKind: InquiryKind = params.get("type") === "devis" ? "quote" : "contact";
  const demande = params.get("demande") ?? "";
  const initialValues: Values = {
    ...empty,
    subject: (params.get("sujet") ?? "").slice(0, 160),
    requestType: (requestTypes as readonly string[]).includes(demande) ? demande : "",
  };

  const [kind, setKind] = useState<InquiryKind>(initialKind);
  const [values, setValues] = useState<Values>(initialValues);
  const [startedAt, setStartedAt] = useState("");
  const [state, formAction, pending] = useActionState(async (prev: ActionState, formData: FormData) => {
    const result = await submitInquiry(prev, formData);
    if (result.ok) {
      setValues(empty);
      setStartedAt("");
    }
    return result;
  }, initialState);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.message) statusRef.current?.focus();
  }, [state]);

  const markStarted = () => {
    if (!startedAt) setStartedAt(String(Date.now()));
  };

  const err = (name: keyof Values) => state.errors?.[name]?.[0];
  const set = (name: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [name]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));
  const describedBy = (name: keyof Values) => (err(name) ? `${name}-error` : undefined);

  return (
    <form action={formAction} onFocusCapture={markStarted} noValidate className="space-y-8">
      <div role="tablist" aria-label="Type de demande" className="grid grid-cols-2 border border-espresso/15 p-1">
        {(
          [
            { id: "contact", label: "Nous écrire", short: "Message" },
            { id: "quote", label: "Demander un devis", short: "Devis" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={kind === tab.id}
            onClick={() => setKind(tab.id)}
            className={cn(
              "py-3 text-[0.7rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300",
              kind === tab.id ? "bg-espresso text-ivory" : "text-ink/60 hover:text-espresso",
            )}
          >
            <span className="sm:hidden">{tab.short}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="startedAt" value={startedAt} />
      <input type="hidden" name="source" value={kind === "quote" ? "formulaire-devis" : "formulaire-contact"} />
      {/* Champ piège : invisible pour les visiteurs, rempli par les robots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Site web</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Nom et prénom" name="fullName" error={err("fullName")}>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={set("fullName")}
            aria-invalid={Boolean(err("fullName"))}
            aria-describedby={describedBy("fullName")}
            className="field"
          />
        </Field>
        <Field label="Téléphone" name="phone" error={err("phone")}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="Ex. 22 123 456"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={Boolean(err("phone"))}
            aria-describedby={describedBy("phone")}
            className="field"
          />
        </Field>
        <Field label="Adresse e-mail" name="email" error={err("email")}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={set("email")}
            aria-invalid={Boolean(err("email"))}
            aria-describedby={describedBy("email")}
            className="field"
          />
        </Field>
        <Field label="Type de demande" name="requestType" error={err("requestType")}>
          <div className="relative">
          <select
            id="requestType"
            name="requestType"
            required
            value={values.requestType}
            onChange={set("requestType")}
            aria-invalid={Boolean(err("requestType"))}
            aria-describedby={describedBy("requestType")}
            className={cn("field cursor-pointer appearance-none pr-7", !values.requestType && "text-stone")}
          >
            <option value="" disabled>
              Sélectionnez…
            </option>
            {requestTypes.map((t) => (
              <option key={t} value={t} className="text-ink">
                {t}
              </option>
            ))}
          </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-0 h-4 w-4 -translate-y-1/2 text-stone" />
          </div>
        </Field>
      </div>

      <Field label="Sujet" name="subject" error={err("subject")}>
        <input
          id="subject"
          name="subject"
          required
          maxLength={160}
          placeholder={kind === "quote" ? "Ex. Enseigne lumineuse pour une boutique" : "Ex. Renseignement sur vos prestations"}
          value={values.subject}
          onChange={set("subject")}
          aria-invalid={Boolean(err("subject"))}
          aria-describedby={describedBy("subject")}
          className="field"
        />
      </Field>

      <Field label={kind === "quote" ? "Description du projet" : "Votre message"} name="message" error={err("message")}>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder={
            kind === "quote"
              ? "Lieu, surfaces ou dimensions, délais souhaités, budget indicatif, inspirations…"
              : "Comment pouvons-nous vous aider ?"
          }
          value={values.message}
          onChange={set("message")}
          aria-invalid={Boolean(err("message"))}
          aria-describedby={describedBy("message")}
          className="field resize-y"
        />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink/70">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={set("consent")}
            aria-invalid={Boolean(err("consent"))}
            aria-describedby={describedBy("consent")}
            className="mt-1 h-4 w-4 shrink-0 accent-espresso"
          />
          <span>
            J&apos;accepte que mes informations soient utilisées pour traiter ma demande, conformément à la{" "}
            <Link href="/politique-confidentialite" className="underline underline-offset-4 hover:text-espresso">
              politique de confidentialité
            </Link>
            .
          </span>
        </label>
        {err("consent") && (
          <p id="consent-error" className="field-error">
            {err("consent")}
          </p>
        )}
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        <AnimatePresence mode="wait">
          {state.message && !pending && (
            <motion.div
              key={state.message + String(state.ok)}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn(
                "flex items-start gap-3 px-5 py-4 text-sm",
                state.ok ? "bg-espresso text-ivory" : "border border-red-800/20 bg-red-50 text-red-900",
              )}
            >
              {state.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
              <p>{state.message}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button type="submit" disabled={pending} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Envoi en cours…
          </>
        ) : (
          <>
            {kind === "quote" ? "Envoyer ma demande de devis" : "Envoyer mon message"} <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="field-label">
        {label} <span aria-hidden className="text-bronze">*</span>
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
