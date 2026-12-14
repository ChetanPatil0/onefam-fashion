"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  SlidersHorizontal,
  RotateCcw,
  MessageCircle,
  ArrowRight,
  Shirt,
  Home,
} from "lucide-react";
import Link from "next/link";

interface CatalogueEmptyStateProps {
  whatsappNumber?: string;
  sectionTitle?: string;
}

export function CatalogueEmptyState({
  whatsappNumber = "919876543210",
  sectionTitle = "This Collection",
}: CatalogueEmptyStateProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeParams: { key: string; label: string; value: string }[] = [];

  const categorySlug = searchParams.get("categorySlug");
  if (categorySlug) activeParams.push({ key: "categorySlug", label: "Category", value: categorySlug });

  const collectionSlug = searchParams.get("collectionSlug");
  if (collectionSlug) activeParams.push({ key: "collectionSlug", label: "Collection", value: collectionSlug });

  const size = searchParams.get("size");
  if (size) activeParams.push({ key: "size", label: "Size", value: size });

  const color = searchParams.get("color");
  if (color) activeParams.push({ key: "color", label: "Color", value: color });

  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  if (minPrice || maxPrice) {
    activeParams.push({
      key: "price",
      label: "Price Range",
      value: `₹${minPrice || 0} - ₹${maxPrice || "Any"}`,
    });
  }

  const inStockOnly = searchParams.get("inStockOnly") === "true";
  if (inStockOnly) activeParams.push({ key: "inStockOnly", label: "Availability", value: "In-Stock Only" });

  const search = searchParams.get("q") || searchParams.get("search");
  if (search) activeParams.push({ key: "q", label: "Keyword", value: `"${search}"` });

  const hasActiveFilters = activeParams.length > 0;

  const handleReset = () => {
    router.push(pathname);
  };

  const cleanWhatsappNumber = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(
    `Hello OneFam Fashion! I was browsing ${pathname} and wanted to check if there are upcoming styles or custom options available.`
  )}`;

  return (
    <div className="rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 sm:p-12 text-center">
      <div className="mx-auto max-w-md space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-violet/10 text-royal-violet">
          {hasActiveFilters ? (
            <SlidersHorizontal className="h-7 w-7" />
          ) : (
            <Shirt className="h-7 w-7" />
          )}
        </div>

        {hasActiveFilters ? (
          <>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
              No Matching Styles Found
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
              We couldn&apos;t find pieces matching your current filters. Try clearing or adjusting your selections.
            </p>

            <div className="p-3.5 rounded-xl bg-muted/50 border border-border/60 text-left">
              <div className="flex flex-wrap gap-2 justify-center">
                {activeParams.map((param) => (
                  <span
                    key={param.key}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-background text-foreground border border-border"
                  >
                    <span className="text-muted-foreground">{param.label}:</span>
                    <span className="font-bold">{param.value}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                onClick={handleReset}
                size="lg"
                className="w-full sm:w-auto font-bold rounded-full bg-royal-violet text-white hover:bg-royal-violet/90 gap-2 h-10 px-6"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Filters
              </Button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-6 rounded-full font-semibold text-sm bg-card border border-border hover:bg-muted text-foreground transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-500" />
                Ask on WhatsApp
              </a>
            </div>
          </>
        ) : (
          <>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
              No Styles in {sectionTitle} Yet
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
              We&apos;re curating new pieces for this section. Please check back soon or chat with us on WhatsApp if you&apos;re looking for something specific.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto font-bold rounded-full bg-royal-violet text-white hover:bg-royal-violet/90 gap-2 h-10 px-6"
              >
                <Link href="/">
                  <Home className="w-4 h-4" />
                  Back to Home
                </Link>
              </Button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-6 rounded-full font-semibold text-sm bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </>
        )}

        <div className="pt-5 border-t border-border/60 flex flex-wrap items-center justify-center gap-5 text-xs text-muted-foreground">
          <Link href="/men" className="hover:text-royal-violet hover:underline inline-flex items-center gap-1">
            Men <ArrowRight className="w-3 h-3" />
          </Link>
          <Link href="/women" className="hover:text-royal-violet hover:underline inline-flex items-center gap-1">
            Women <ArrowRight className="w-3 h-3" />
          </Link>
          <Link href="/kids" className="hover:text-royal-violet hover:underline inline-flex items-center gap-1">
            Kids <ArrowRight className="w-3 h-3" />
          </Link>
          <Link href="/collections" className="hover:text-royal-violet hover:underline inline-flex items-center gap-1">
            Collections <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
