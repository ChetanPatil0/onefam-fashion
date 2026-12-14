import { prisma } from "@/lib/prisma";
import { NotFoundView } from "@/components/shared/not-found-view";
import { siteConfig } from "@/config/site";

export default async function StorefrontNotFound() {
  const settings = await prisma.storeSettings.findFirst().catch(() => null);

  return (
    <NotFoundView
      whatsappNumber={settings?.whatsappNumber || siteConfig.contact.whatsappNumber}
    />
  );
}
