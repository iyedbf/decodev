"use client";

import { useId, useState, type ReactNode } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn, slugify } from "@/lib/utils";
import type { ActionState } from "@/types";

export function Field({
  label,
  hint,
  error,
  htmlFor,
  required,
  children,
  className,
}: {
  label: string;
  hint?: ReactNode;
  error?: string;
  htmlFor?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="admin-label">
        {label}
        {required && <span className="ml-0.5 text-danger">*</span>}
      </label>
      {children}
      {error ? <p className="field-error">{error}</p> : hint ? <p className="admin-hint">{hint}</p> : null}
    </div>
  );
}

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "name"> & {
  name: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  wrapperClassName?: string;
};

export function TextInput({ name, label, hint, error, required, wrapperClassName, className, ...rest }: InputProps) {
  const id = useId();
  return (
    <Field label={label} hint={hint} error={error} htmlFor={id} required={required} className={wrapperClassName}>
      <input id={id} name={name} aria-invalid={Boolean(error)} className={cn("admin-input", className)} {...rest} />
    </Field>
  );
}

type TextAreaProps = Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "name"> & {
  name: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  wrapperClassName?: string;
  counter?: boolean;
};

export function TextArea({ name, label, hint, error, required, wrapperClassName, className, counter, maxLength, defaultValue, ...rest }: TextAreaProps) {
  const id = useId();
  const [length, setLength] = useState(String(defaultValue ?? "").length);
  return (
    <Field
      label={label}
      hint={counter && maxLength ? <span>{hint} {length}/{maxLength}</span> : hint}
      error={error}
      htmlFor={id}
      required={required}
      className={wrapperClassName}
    >
      <textarea
        id={id}
        name={name}
        aria-invalid={Boolean(error)}
        maxLength={maxLength}
        defaultValue={defaultValue}
        onInput={(e) => setLength(e.currentTarget.value.length)}
        className={cn("admin-input resize-y", className)}
        {...rest}
      />
    </Field>
  );
}

export function SelectInput({
  name,
  label,
  options,
  defaultValue,
  error,
  hint,
  emptyLabel,
}: {
  name: string;
  label: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  error?: string;
  hint?: ReactNode;
  emptyLabel?: string;
}) {
  const id = useId();
  return (
    <Field label={label} hint={hint} error={error} htmlFor={id}>
      <select id={id} name={name} defaultValue={defaultValue ?? ""} aria-invalid={Boolean(error)} className="admin-input">
        {emptyLabel !== undefined && <option value="">{emptyLabel}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function Toggle({
  name,
  label,
  description,
  defaultChecked,
}: {
  name: string;
  label: string;
  description?: string;
  defaultChecked?: boolean;
}) {
  const id = useId();
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start justify-between gap-4 py-1">
      <span>
        <span className="block text-sm font-medium text-ink">{label}</span>
        {description && <span className="mt-0.5 block text-xs text-stone">{description}</span>}
      </span>
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input id={id} type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
        <span className="h-5 w-9 rounded-full bg-espresso/15 transition-colors peer-checked:bg-espresso peer-focus-visible:ring-2 peer-focus-visible:ring-bronze peer-focus-visible:ring-offset-2" />
        <span className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" />
      </span>
    </label>
  );
}

/** Titre + slug synchronisés tant que le slug n'a pas été modifié à la main. */
export function TitleSlugFields({
  titleName = "title",
  titleLabel = "Titre",
  defaultTitle = "",
  defaultSlug = "",
  basePath,
  error,
}: {
  titleName?: string;
  titleLabel?: string;
  defaultTitle?: string;
  defaultSlug?: string;
  basePath: string;
  error: (name: string) => string | undefined;
}) {
  const [title, setTitle] = useState(defaultTitle);
  const [slug, setSlug] = useState(defaultSlug);
  const [touched, setTouched] = useState(Boolean(defaultSlug));
  const effectiveSlug = touched ? slug : slugify(title);

  return (
    <div className="grid gap-5">
      <TextInput
        name={titleName}
        label={titleLabel}
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={error(titleName)}
        className="text-base"
      />
      <TextInput
        name="slug"
        label="Adresse de la page (slug)"
        value={effectiveSlug}
        onChange={(e) => {
          setTouched(true);
          setSlug(slugify(e.target.value));
        }}
        error={error("slug")}
        hint={
          <>
            {basePath}/<strong className="text-ink/70">{effectiveSlug || "…"}</strong>
          </>
        }
      />
    </div>
  );
}

export function FormMessage({ state }: { state: ActionState }) {
  if (!state.message) return null;
  return (
    <div
      role={state.ok ? "status" : "alert"}
      className={cn(
        "flex items-start gap-2.5 rounded-sm px-4 py-3 text-sm",
        state.ok ? "bg-success/10 text-success" : "bg-danger/10 text-danger",
      )}
    >
      {state.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
      <span>{state.message}</span>
    </div>
  );
}

export function FormSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="admin-card p-5 sm:p-6">
      <header className="mb-5">
        <h2 className="font-sans text-sm font-semibold text-ink">{title}</h2>
        {description && <p className="mt-1 text-xs text-stone">{description}</p>}
      </header>
      <div className="grid gap-5">{children}</div>
    </section>
  );
}
