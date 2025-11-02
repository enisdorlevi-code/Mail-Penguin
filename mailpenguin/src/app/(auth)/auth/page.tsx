import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth/auth-form";
import { getServerSession } from "@/lib/auth";

export default async function AuthPage() {
  const session = await getServerSession();

  if (session) {
    redirect("/create");
  }

  return (
    <main className="grid min-h-screen grid-cols-1 bg-background text-foreground lg:grid-cols-[1.1fr_1fr]">
      <section className="relative hidden h-full flex-col border-r border-border/60 bg-surface px-16 py-12 lg:flex">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.12),_transparent_60%)]" />
        <div className="flex items-center gap-3 text-2xl font-semibold text-foreground">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-lg shadow-accent/30">
            MP
          </span>
          MailPenguin
        </div>
        <div className="mt-auto space-y-6">
          <h1 className="text-4xl font-semibold leading-[1.1] text-foreground">
            AI-crafted campaigns that feel unmistakably on brand.
          </h1>
          <p className="max-w-lg text-base text-foreground-subtle">
            Connect your Shopify storefront, blend in product data with your brand voice, and let MailPenguin deliver ready-to-send email journeys in minutes.
          </p>
          <div className="grid gap-3 text-sm text-foreground-subtle">
            <p>- Realtime previews that mirror your brand palette.</p>
            <p>- Chat-style prompting with Shopify product context.</p>
            <p>- Seamless Supabase Auth with secure session handling.</p>
          </div>
        </div>
        <footer className="mt-16 text-xs text-foreground-subtle/70">
          (c) {new Date().getFullYear()} MailPenguin Inc. All rights reserved.
        </footer>
      </section>
      <section className="flex h-full flex-col items-center justify-center px-6 py-16 sm:px-12">
        <div className="w-full max-w-md rounded-3xl border border-border/60 bg-surface/90 p-10 shadow-[var(--shadow-soft)] backdrop-blur">
          <div className="mb-8 space-y-1 text-center">
            <h2 className="text-2xl font-semibold text-foreground">Welcome back</h2>
            <p className="text-sm text-foreground-subtle">
              Sign in or create a new account to start generating your campaigns.
            </p>
          </div>
          <AuthForm />
        </div>
      </section>
    </main>
  );
}
