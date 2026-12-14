import Link from "next/link";
import { Button } from "@/components/ui/button";

interface NotFoundViewProps {
  /** Kept optional so existing pages that still pass it don't break the build. */
  whatsappNumber?: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function NotFoundView(_props: NotFoundViewProps) {
  return (
    <section className="px-4 py-16 text-center">
      <span className="block text-8xl sm:text-9xl font-black tracking-tighter leading-none bg-gradient-to-br from-foreground via-royal-violet to-electric-lime bg-clip-text text-transparent select-none">
        404
      </span>

      <h1 className="mt-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
        Page Not Found
      </h1>

      <p className="mt-3 max-w-md mx-auto text-sm sm:text-base text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>

      <Button
        asChild
        size="lg"
        className="mt-8 h-11 px-7 rounded-full bg-royal-violet hover:bg-royal-violet/90 text-white font-bold"
      >
        <Link href="/">Back to Home</Link>
      </Button>

      <p className="mt-8 text-sm text-muted-foreground">
        Need help?{" "}
        <Link
          href="/contact"
          className="font-semibold text-royal-violet hover:underline underline-offset-4"
        >
          Contact us
        </Link>
      </p>
    </section>
  );
}