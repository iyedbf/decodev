"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import type { ActionState } from "@/types";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

const initial: ActionState = { ok: false, message: "" };

/**
 * Soumet un formulaire via une Server Action sans la réinitialisation automatique
 * de React 19 : les saisies sont conservées en cas d'erreur de validation.
 */
export function useFormAction(action: Action, { onSuccess }: { onSuccess?: (state: ActionState) => void } = {}) {
  const [state, dispatch, pending] = useActionState(action, initial);
  const onSuccessRef = useRef(onSuccess);
  useEffect(() => {
    onSuccessRef.current = onSuccess;
  });

  useEffect(() => {
    if (state.ok && state.message) onSuccessRef.current?.(state);
    if (!state.ok && state.errors) {
      const first = Object.keys(state.errors).find((k) => k !== "_form");
      if (first) document.querySelector<HTMLElement>(`[name="${CSS.escape(first)}"]`)?.focus({ preventScroll: false });
    }
  }, [state]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const fd = new FormData(event.currentTarget, submitter);
    startTransition(() => dispatch(fd));
  };

  const error = (name: string) => state.errors?.[name]?.[0];

  return { state, pending, onSubmit, error };
}
