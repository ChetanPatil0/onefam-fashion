import type { Metadata } from "next";
import { NotFoundView } from "@/components/shared/not-found-view";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The requested page could not be found on OneFam Fashion.",
};

export default function GlobalNotFoundPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <NotFoundView />
    </main>
  );
}