"use client";

import { createContext, useContext, useEffect, useMemo } from "react";
import type { CSSProperties, ReactNode } from "react";

import { createInitialDraft, useDashboardStore } from "@/stores/dashboard-store";

import { ChatPanel } from "@/components/dashboard/chat-panel";
import { EmailPreviewPanel } from "@/components/dashboard/email-preview-panel";
import { ProductRail } from "@/components/dashboard/product-rail";
import { ShopifyConnectionBanner } from "@/components/dashboard/shopify-connection-banner";
import { UserMenu } from "@/components/dashboard/user-menu";

export type DashboardInitialData = {
  user: {
    id: string;
    email: string;
    avatarUrl: string | null;
    fullName: string | null;
  };
  profile: {
    id: string;
    userId: string;
    email: string;
    displayName: string | null;
    avatarUrl: string | null;
    shopDomain: string | null;
    onboardedAt: string | null;
    createdAt: string;
    updatedAt: string;
  } | null;
  brand: {
    id: string;
    userId: string;
    brandName: string;
    shopUrl: string;
    logoUrl: string | null;
    primaryColor: string;
    backgroundColor: string;
    tones: string[];
    additionalPrefs: unknown;
    createdAt: string;
    updatedAt: string;
    archivedAt: string | null;
  } | null;
  connection: {
    id: string;
    userId: string;
    shopDomain: string;
    scopes: string[];
    expiresAt: string | null;
    createdAt: string;
    updatedAt: string;
  } | null;
  products: Array<{
    id: string;
    title: string;
    description: string | null;
    price: string | null;
    currency: string | null;
    status: string | null;
    imageUrl: string | null;
    inventoryCount: number | null;
    productHandle: string | null;
    tags: string[];
    updatedAt: string;
    createdAt: string;
  }>;
};

const DashboardDataContext = createContext<DashboardInitialData | null>(null);

const DashboardDataProvider = ({
  value,
  children,
}: {
  value: DashboardInitialData;
  children: ReactNode;
}) => {
  return <DashboardDataContext.Provider value={value}>{children}</DashboardDataContext.Provider>;
};

export const useDashboardData = () => {
  const context = useContext(DashboardDataContext);
  if (!context) {
    throw new Error("useDashboardData must be used within DashboardPage");
  }
  return context;
};

export const DashboardPage = ({ initialData }: { initialData: DashboardInitialData }) => {
  const reset = useDashboardStore((state) => state.reset);
  const setDraft = useDashboardStore((state) => state.setDraft);
  const addMessage = useDashboardStore((state) => state.addMessage);

  useEffect(() => {
    reset();
    setDraft(createInitialDraft(initialData.brand?.brandName));
    addMessage({
      role: "assistant",
      content:
        "Welcome to MailPenguin. Tell me what type of campaign you want to launch, or pick one of the quick prompts to get started.",
    });
  }, [addMessage, initialData.brand?.brandName, reset, setDraft]);

  const providerValue = useMemo(() => initialData, [initialData]);

  const brandStyle = useMemo<CSSProperties | undefined>(() => {
    if (!initialData.brand) {
      return undefined;
    }
    return {
      "--brand-primary": initialData.brand.primaryColor || "#2563eb",
      "--brand-background": initialData.brand.backgroundColor || "#f8fafc",
    } as CSSProperties;
  }, [initialData.brand]);

  return (
    <DashboardDataProvider value={providerValue}>
      <div
        className="grid min-h-screen grid-cols-[260px_minmax(0,1fr)_420px] bg-background text-foreground"
        style={brandStyle}
      >
        <aside className="flex h-full flex-col border-r border-border/60 bg-surface/80 backdrop-blur">
          <div className="border-b border-border/60 px-6 pb-6 pt-8">
            <BrandSummary />
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <ProductRail />
          </div>
          <div className="border-t border-border/60 px-6 py-6">
            <UserMenu />
          </div>
        </aside>

        <section className="relative flex flex-col bg-background/40">
          <ShopifyConnectionBanner />
          <ChatPanel />
        </section>

        <section className="flex h-full flex-col border-l border-border/60 bg-surface">
          <EmailPreviewPanel />
        </section>
      </div>
    </DashboardDataProvider>
  );
};

const BrandSummary = () => {
  const { brand, connection } = useDashboardData();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-lg font-semibold text-accent">
          {brand?.brandName?.slice(0, 2).toUpperCase() || "MP"}
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">
            {brand?.brandName || "Set up your brand"}
          </p>
          <p className="text-xs text-foreground-subtle">
            {connection ? `Connected to ${connection.shopDomain}` : "Shopify connection pending"}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border/60 bg-background px-4 py-3 text-xs text-foreground-subtle">
        <p className="font-medium text-foreground">Brand tone</p>
        <p>{brand?.tones?.length ? brand.tones.join(", ") : "Add voice descriptors to tailor AI copy."}</p>
      </div>
    </div>
  );
};
