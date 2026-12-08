"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/app/admin/login/actions";

const initialState: LoginState = { error: "" };

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);

  return (
    <form action={action} className="mt-8 space-y-5">
      <div>
        <label className="mb-2 block text-sm font-semibold text-white" htmlFor="admin-email">Email address</label>
        <input className="form-field" id="admin-email" name="email" type="email" autoComplete="username" required />
      </div>
      <div>
        <label className="mb-2 block text-sm font-semibold text-white" htmlFor="admin-password">Password</label>
        <input className="form-field" id="admin-password" name="password" type="password" autoComplete="current-password" minLength={8} required />
      </div>
      {state.error && <p className="rounded-xl border border-red-300/25 bg-red-500/10 p-3 text-sm text-red-100" role="alert">{state.error}</p>}
      <button className="min-h-12 w-full rounded-full bg-violet-500 px-6 font-semibold text-white transition hover:bg-violet-400 disabled:cursor-wait disabled:opacity-60" type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in securely"}
      </button>
    </form>
  );
}
