"use client";

import { useActionState } from "react";
import { Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login, type LoginState } from "./actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    login,
    {}
  );

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <Input
        type="password"
        name="password"
        placeholder="Mot de passe"
        autoComplete="current-password"
        aria-label="Mot de passe"
        aria-invalid={!!state.error}
        required
        autoFocus
      />
      {state.error && (
        <p role="alert" className="text-sm text-red-500">
          {state.error}
        </p>
      )}
      <Button type="submit" variant="gradient" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" /> : <Lock />}
        Accéder
      </Button>
    </form>
  );
}
