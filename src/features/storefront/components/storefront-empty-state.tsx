import Link from "next/link";
import { ArrowRight, Flame, FolderTree, Shirt, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export type EmptyStateIconType =
  | "categories"
  | "products"
  | "trending"
  | "collections";

interface EmptyStateAction {
  label: string;
  href: string;
  external?: boolean;
}

interface StorefrontEmptyStateProps {
  icon?: EmptyStateIconType;
  title: string;
  description: string;
  primaryAction?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
}

const ICON_MAP = {
  categories: FolderTree,
  products: Shirt,
  trending: Flame,
  collections: Sparkles,
};

export function StorefrontEmptyState({
  icon = "products",
  title,
  description,
  primaryAction,
  secondaryAction,
}: StorefrontEmptyStateProps) {
  const Icon = ICON_MAP[icon] || Shirt;

  return (
    <div className="rounded-3xl border border-dashed border-border/80 bg-card/60 px-6 py-10 sm:py-12 text-center">
      <div className="mx-auto max-w-md space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-violet/10 text-royal-violet">
          <Icon className="h-6 w-6" />
        </div>

        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
          {title}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        {(primaryAction || secondaryAction) && (
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            {primaryAction && (
              <Button
                asChild
                size="sm"
                className="rounded-full bg-royal-violet hover:bg-royal-violet/90 text-white font-semibold px-5"
              >
                {primaryAction.external ? (
                  <a href={primaryAction.href} target="_blank" rel="noopener noreferrer">
                    {primaryAction.label}
                  </a>
                ) : (
                  <Link href={primaryAction.href}>{primaryAction.label}</Link>
                )}
              </Button>
            )}

            {secondaryAction && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-full font-semibold px-5"
              >
                {secondaryAction.external ? (
                  <a href={secondaryAction.href} target="_blank" rel="noopener noreferrer">
                    {secondaryAction.label}
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                ) : (
                  <Link href={secondaryAction.href}>
                    {secondaryAction.label}
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                )}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
