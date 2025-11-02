"use client";

import { useMemo, useState } from "react";

import { useDashboardData } from "@/components/dashboard/dashboard-page";
import { useDashboardStore } from "@/stores/dashboard-store";

export const ProductRail = () => {
  const { products } = useDashboardData();
  const selectedProductIds = useDashboardStore((state) => state.selectedProductIds);
  const toggleProduct = useDashboardStore((state) => state.toggleProduct);

  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return products;
    }
    return products.filter((product) =>
      [product.title, product.description, product.productHandle]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(trimmed)),
    );
  }, [products, query]);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground-subtle">
          Products
        </p>
        <p className="mt-1 text-xs text-foreground-subtle">
          Select products to highlight in this campaign.
        </p>
      </div>

      <div className="relative">
        <input
          type="search"
          placeholder="Search products"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
      </div>

      <div className="space-y-3">
        {filteredProducts.length === 0 && (
          <p className="text-xs text-foreground-subtle">
            No products found. Sync from Shopify to populate your catalog.
          </p>
        )}

        {filteredProducts.map((product) => {
          const isSelected = selectedProductIds.includes(product.id);
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => toggleProduct(product.id)}
              className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                isSelected
                  ? "border-accent/70 bg-accent/10"
                  : "border-border/50 bg-background hover:border-border"
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border/60 text-xs font-semibold text-foreground">
                {isSelected ? "?" : product.title.slice(0, 2).toUpperCase()}
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">{product.title}</p>
                {product.price && (
                  <p className="text-xs text-foreground-subtle">
                    {product.price}
                    {product.currency ? ` ${product.currency}` : ""}
                  </p>
                )}
                {product.tags.length > 0 && (
                  <p className="text-[10px] uppercase text-foreground-subtle/70">
                    {product.tags.slice(0, 3).join(" ? ")}
                    {product.tags.length > 3 ? " ? ..." : ""}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
