"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { loginAction } from "@/lib/actions/auth";
import { FormMessage, TextInput } from "./form/fields";
import { useFormAction } from "./form/use-form-action";

export function LoginForm() {
  const params = useSearchParams();
  const next = params.get("next") ?? "";
  const { state, pending, onSubmit, error } = useFormAction(loginAction);
  const [show, setShow] = useState(false);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <input type="hidden" name="next" value={next} />
      <TextInput name="email" label="Adresse e-mail" type="email" autoComplete="username" required autoFocus error={error("email")} />
      <div className="relative">
        <TextInput
          name="password"
          label="Mot de passe"
          type={show ? "text" : "password"}
          autoComplete="current-password"
          required
          error={error("password")}
          className="pr-10"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          className="absolute top-[30px] right-2 p-1.5 text-stone hover:text-espresso"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {!state.ok && state.message && <FormMessage state={state} />}
      <button type="submit" disabled={pending} className="btn-primary mt-2 w-full">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />} Se connecter
      </button>
    </form>
  );
}
