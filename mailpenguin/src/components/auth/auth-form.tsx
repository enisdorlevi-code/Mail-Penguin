"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";

import { useSupabase } from "@/components/providers/supabase-provider";

const credentialSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirmPassword: z.string().optional(),
});

type AuthMode = "sign-in" | "sign-up";

export const AuthForm = () => {
  const supabase = useSupabase();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = useMemo(
    () => searchParams.get("redirect") || "/create",
    [searchParams],
  );

  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const parseResult = credentialSchema.safeParse({
      email,
      password,
      confirmPassword,
    });

    if (!parseResult.success) {
      const issues = parseResult.error.issues.map((issue) => issue.message).join(" ");
      setErrorMessage(issues);
      return;
    }

    if (mode === "sign-up" && password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    startTransition(async () => {
      if (mode === "sign-up") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) {
          setErrorMessage(error.message);
          return;
        }

        setSuccessMessage("Account created. Redirecting...");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          setErrorMessage(error.message);
          return;
        }
      }

      setEmail("");
      setPassword("");
      setConfirmPassword("");
      router.replace(redirectTo);
      router.refresh();
    });
  };

  const handleShopifyAuth = () => {
    window.location.href = "/api/shopify/install";
  };

  return (
    <div className="space-y-8">
      <button
        type="button"
        onClick={handleShopifyAuth}
        className="flex w-full items-center justify-center gap-3 rounded-full border border-border/70 bg-surface px-6 py-3 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
          S
        </span>
        Continue with Shopify
      </button>

      <div className="relative flex items-center">
        <span className="h-px w-full bg-border/60" />
        <span className="mx-3 text-xs uppercase tracking-wide text-foreground-subtle">or</span>
        <span className="h-px w-full bg-border/60" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="email" className="text-xs font-medium uppercase tracking-wide text-foreground-subtle">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-xs font-medium uppercase tracking-wide text-foreground-subtle">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
        </div>

        {mode === "sign-up" && (
          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-xs font-medium uppercase tracking-wide text-foreground-subtle">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </div>
        )}

        {errorMessage && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
            {successMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {pending ? "Processing..." : mode === "sign-in" ? "Sign in" : "Create account"}
        </button>
      </form>

      <p className="text-center text-xs text-foreground-subtle">
        {mode === "sign-in" ? "New to MailPenguin?" : "Already have an account?"}
        <button
          type="button"
          onClick={() => {
            setMode(mode === "sign-in" ? "sign-up" : "sign-in");
            setErrorMessage(null);
            setSuccessMessage(null);
          }}
          className="ml-2 text-accent underline-offset-2 hover:underline"
        >
          {mode === "sign-in" ? "Create an account" : "Sign in instead"}
        </button>
      </p>
    </div>
  );
};
